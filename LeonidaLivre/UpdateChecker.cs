using System;
using System.IO;
using System.Net.Http;
using System.Net.Http.Headers;
using System.Reflection;
using System.Runtime.Serialization;
using System.Runtime.Serialization.Json;
using System.Text;
using System.Text.RegularExpressions;
using System.Threading.Tasks;

internal static class UpdateChecker
{
    private const string LatestRelease = "https://api.github.com/repos/M4L1GN0BR/leonida-livre/releases/latest";
    private const string Downloads = "https://github.com/M4L1GN0BR/leonida-livre/releases/download/";
    private const string AssetName = "Leonida-Livre-Windows-x64.exe";
    private static readonly Regex ReleaseTag = new Regex(@"\Av[0-9]{1,4}(?:\.[0-9]{1,4}){2,3}\z", RegexOptions.CultureInvariant);

    static UpdateChecker()
    {
        // The command-line compiler uses legacy .NET Framework compatibility defaults.
        AppContext.SetSwitch("Switch.System.Net.DontEnableSchUseStrongCrypto", false);
        AppContext.SetSwitch("Switch.System.Net.DontEnableSystemDefaultTlsVersions", false);
    }

    internal sealed class Update
    {
        internal string Version { get; private set; }
        internal Uri Download { get; private set; }

        internal Update(string version, Uri download)
        {
            Version = version;
            Download = download;
        }
    }

    [DataContract]
    private sealed class Release
    {
        [DataMember(Name = "tag_name")] public string Tag { get; set; }
        [DataMember(Name = "draft")] public bool Draft { get; set; }
        [DataMember(Name = "prerelease")] public bool Prerelease { get; set; }
        [DataMember(Name = "assets")] public Asset[] Assets { get; set; }
    }

    [DataContract]
    private sealed class Asset
    {
        [DataMember(Name = "name")] public string Name { get; set; }
        [DataMember(Name = "state")] public string State { get; set; }
    }

    internal static Task<Update> CheckAsync()
    {
        var installed = InstalledVersion;
        return installed.Major == 0 ? Task.FromResult<Update>(null) : CheckAsync(installed);
    }

    internal static Version InstalledVersion
    {
        get
        {
            var version = (AssemblyFileVersionAttribute)Attribute.GetCustomAttribute(
                Assembly.GetExecutingAssembly(), typeof(AssemblyFileVersionAttribute));
            Version installed;
            return version != null && Version.TryParse(version.Version, out installed)
                ? WithRevision(installed) : new Version(0, 0, 0, 0);
        }
    }

    internal static HttpClient CreateClient(Version installed, int seconds)
    {
        var client = new HttpClient(new HttpClientHandler { AllowAutoRedirect = false, UseCookies = false });
        client.Timeout = TimeSpan.FromSeconds(seconds);
        client.MaxResponseContentBufferSize = 2 * 1024 * 1024;
        client.DefaultRequestHeaders.UserAgent.Add(new ProductInfoHeaderValue("LeonidaLivre", installed.ToString()));
        return client;
    }

    internal static async Task<Update> CheckAsync(Version installed)
    {
        try
        {
            using (var client = CreateClient(installed, 8))
            {
                client.DefaultRequestHeaders.Accept.Add(new MediaTypeWithQualityHeaderValue("application/vnd.github+json"));
                string json = await client.GetStringAsync(LatestRelease).ConfigureAwait(false);
                return FindUpdate(json, installed);
            }
        }
        catch (HttpRequestException) { return null; }
        catch (TaskCanceledException) { return null; }
        catch (SerializationException) { return null; }
    }

    internal static Update FindUpdate(string json, Version installed)
    {
        var release = ReadJson<Release>(json);

        if (release == null || release.Draft || release.Prerelease || release.Assets == null ||
            release.Tag == null || !ReleaseTag.IsMatch(release.Tag)) return null;

        string version = release.Tag.Substring(1);
        Version offered = Version.Parse(version);
        if (WithRevision(offered) <= WithRevision(installed)) return null;

        if (!Array.Exists(release.Assets, asset => asset != null && asset.Name == AssetName && asset.State == "uploaded"))
            return null;

        return new Update(version, new Uri(Downloads + release.Tag + "/" + AssetName));
    }

    internal static T ReadJson<T>(string json)
    {
        var serializer = new DataContractJsonSerializer(typeof(T));
        using (var content = new MemoryStream(Encoding.UTF8.GetBytes(json)))
            return (T)serializer.ReadObject(content);
    }

    internal static Version WithRevision(Version version)
    {
        return new Version(version.Major, version.Minor, Math.Max(0, version.Build), Math.Max(0, version.Revision));
    }
}
