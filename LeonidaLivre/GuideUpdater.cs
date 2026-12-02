using System;
using System.Collections.Generic;
using System.IO;
using System.IO.Compression;
using System.Linq;
using System.Net.Http;
using System.Net.Http.Headers;
using System.Runtime.Serialization;
using System.Security.Cryptography;
using System.Text.RegularExpressions;
using System.Threading;
using System.Threading.Tasks;

internal static class GuideUpdater
{
    private const string Releases = "https://api.github.com/repos/M4L1GN0BR/leonida-livre/releases?per_page=30";
    private const string Downloads = "https://github.com/M4L1GN0BR/leonida-livre/releases/download/";
    private const string PackageName = "Leonida-Livre-Guia.zip";
    private const long MaxPackageBytes = 256L * 1024 * 1024;
    private static readonly Regex GuideTag = new Regex(@"\Aguia-v1-([0-9]{1,4}(?:\.[0-9]{1,4}){2,3})\z", RegexOptions.CultureInvariant);
    private static readonly Regex Digest = new Regex(@"\Asha256:[a-f0-9]{64}\z", RegexOptions.CultureInvariant | RegexOptions.IgnoreCase);
    private static readonly string[] RequiredFiles = { "index.html", "app.js", "style.css", "locais.js", "mapa.js", "mapa-pontos.js", "vendor/leaflet/leaflet.js" };
    private static readonly HashSet<string> GuideExtensions = new HashSet<string>(StringComparer.OrdinalIgnoreCase)
        { ".html", ".css", ".js", ".json", ".jpg", ".jpeg", ".png", ".webp", ".svg", ".ico" };

    internal sealed class Package
    {
        internal Version Version { get; private set; }
        internal Uri Download { get; private set; }
        internal string Digest { get; private set; }
        internal long Size { get; private set; }

        internal Package(Version version, Uri download, string digest, long size)
        {
            Version = version;
            Download = download;
            Digest = digest;
            Size = size;
        }
    }

    [DataContract]
    private sealed class Release
    {
        [DataMember(Name = "tag_name")] public string Tag { get; set; }
        [DataMember(Name = "draft")] public bool Draft { get; set; }
        [DataMember(Name = "assets")] public Asset[] Assets { get; set; }
    }

    [DataContract]
    private sealed class Asset
    {
        [DataMember(Name = "name")] public string Name { get; set; }
        [DataMember(Name = "state")] public string State { get; set; }
        [DataMember(Name = "digest")] public string Digest { get; set; }
        [DataMember(Name = "size")] public long Size { get; set; }
    }

    internal static Version CachedVersion(string directory, Version bundled)
    {
        if (bundled.Major == 0 || !Directory.Exists(directory)) return null;
        Version latest = null;
        foreach (var path in Directory.EnumerateDirectories(directory))
        {
            Version version;
            if (Version.TryParse(Path.GetFileName(path), out version) && Path.GetFileName(path) == version.ToString() &&
                version > (latest ?? bundled) && IsComplete(path)) latest = version;
        }
        return latest;
    }

    internal static async Task<Package> CheckAsync(Version current, CancellationToken cancellation)
    {
        using (var client = UpdateChecker.CreateClient(current, 8))
        {
            client.DefaultRequestHeaders.Accept.Add(new MediaTypeWithQualityHeaderValue("application/vnd.github+json"));
            using (var response = await client.GetAsync(Releases, cancellation).ConfigureAwait(false))
            {
                response.EnsureSuccessStatusCode();
                string json = await response.Content.ReadAsStringAsync().ConfigureAwait(false);
                return FindPackage(json, current);
            }
        }
    }

    internal static Package FindPackage(string json, Version current)
    {
        var releases = UpdateChecker.ReadJson<Release[]>(json);
        if (releases == null) return null;
        Package newest = null;
        foreach (var release in releases)
        {
            if (release == null || release.Draft || release.Assets == null) continue;
            var match = GuideTag.Match(release.Tag ?? "");
            if (!match.Success) continue;
            var version = UpdateChecker.WithRevision(Version.Parse(match.Groups[1].Value));
            if (version <= (newest == null ? current : newest.Version)) continue;

            var asset = Array.Find(release.Assets, item => item != null && item.Name == PackageName &&
                item.State == "uploaded" && item.Size > 0 && item.Size <= MaxPackageBytes && Digest.IsMatch(item.Digest ?? ""));
            if (asset != null)
                newest = new Package(version, new Uri(Downloads + release.Tag + "/" + PackageName), asset.Digest, asset.Size);
        }
        return newest;
    }

    internal static async Task InstallAsync(Package package, string directory, CancellationToken cancellation)
    {
        Directory.CreateDirectory(directory);
        string installed = Path.Combine(directory, package.Version.ToString());
        if (IsComplete(installed)) return;
        string staging = Path.Combine(directory, ".staging-" + Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(staging);
        try
        {
            string archive = Path.Combine(staging, PackageName);
            await DownloadAsync(package, archive, cancellation).ConfigureAwait(false);
            await Task.Run(() => InstallPackage(package, archive, staging, installed, cancellation), cancellation)
                .ConfigureAwait(false);
        }
        finally
        {
            try { Directory.Delete(staging, true); }
            catch (IOException) { }
            catch (UnauthorizedAccessException) { }
        }
    }

    private static async Task DownloadAsync(Package package, string archive, CancellationToken cancellation)
    {
        using (var timeout = CancellationTokenSource.CreateLinkedTokenSource(cancellation))
        using (var client = UpdateChecker.CreateClient(package.Version, 180))
        {
            timeout.CancelAfter(TimeSpan.FromMinutes(3));
            Uri uri = package.Download;
            for (int attempt = 0; attempt < 4; attempt++)
            {
                if (uri.Scheme != Uri.UriSchemeHttps ||
                    (uri.Host != "github.com" && uri.Host != "release-assets.githubusercontent.com" &&
                     uri.Host != "objects.githubusercontent.com"))
                    throw new InvalidDataException("Endereço do pacote de conteúdo inválido.");

                using (var response = await client.GetAsync(uri, HttpCompletionOption.ResponseHeadersRead, timeout.Token)
                    .ConfigureAwait(false))
                {
                    if ((int)response.StatusCode >= 300 && (int)response.StatusCode < 400 && response.Headers.Location != null)
                    {
                        uri = new Uri(uri, response.Headers.Location);
                        continue;
                    }

                    response.EnsureSuccessStatusCode();
                    using (var input = await response.Content.ReadAsStreamAsync().ConfigureAwait(false))
                    using (var output = new FileStream(archive, FileMode.CreateNew, FileAccess.Write, FileShare.None, 65536, true))
                    {
                        var buffer = new byte[65536];
                        int read;
                        while ((read = await input.ReadAsync(buffer, 0, buffer.Length, timeout.Token).ConfigureAwait(false)) > 0)
                        {
                            if (output.Length + read > package.Size) throw new InvalidDataException("O pacote está maior que o anunciado.");
                            await output.WriteAsync(buffer, 0, read, timeout.Token).ConfigureAwait(false);
                        }
                    }
                    return;
                }
            }
            throw new InvalidDataException("O download do guia teve redirecionamentos demais.");
        }
    }

    private static void InstallPackage(Package package, string archive, string staging, string installed, CancellationToken cancellation)
    {
        using (var stream = File.OpenRead(archive))
        using (var sha = SHA256.Create())
        {
            string hash = "sha256:" + BitConverter.ToString(sha.ComputeHash(stream)).Replace("-", "");
            if (stream.Length != package.Size || !String.Equals(hash, package.Digest, StringComparison.OrdinalIgnoreCase))
                throw new InvalidDataException("O pacote baixado está incompleto ou alterado.");
        }

        string content = Directory.CreateDirectory(Path.Combine(staging, "guia")).FullName;
        string prefix = content + Path.DirectorySeparatorChar;
        long expandedBytes = 0;
        using (var zip = ZipFile.OpenRead(archive))
        {
            if (zip.Entries.Count > 20000) throw new InvalidDataException("O pacote contém arquivos demais.");
            foreach (var entry in zip.Entries)
            {
                cancellation.ThrowIfCancellationRequested();
                if (entry.Name.Length == 0) continue;
                string relative = entry.FullName.Replace('/', Path.DirectorySeparatorChar);
                string extension = Path.GetExtension(relative);
                if ((!GuideExtensions.Contains(extension) && relative != Path.Combine("vendor", "leaflet", "LICENSE")) ||
                    Path.IsPathRooted(relative) || relative.Contains(":") || relative.Split(Path.DirectorySeparatorChar).Contains(".."))
                    throw new InvalidDataException("O pacote contém um arquivo inválido.");

                string path = Path.GetFullPath(Path.Combine(content, relative));
                expandedBytes += entry.Length;
                if (!path.StartsWith(prefix, StringComparison.OrdinalIgnoreCase) || expandedBytes > 2 * MaxPackageBytes)
                    throw new InvalidDataException("O pacote excede os limites do guia.");
                Directory.CreateDirectory(Path.GetDirectoryName(path));
                entry.ExtractToFile(path);
            }
        }
        cancellation.ThrowIfCancellationRequested();
        if (!IsComplete(content)) throw new InvalidDataException("Faltam arquivos do guia.");

        try { Directory.Move(content, installed); }
        catch (IOException) { if (!IsComplete(installed)) throw; }
    }

    private static bool IsComplete(string directory)
    {
        return RequiredFiles.All(file => File.Exists(Path.Combine(directory, file)));
    }
}
