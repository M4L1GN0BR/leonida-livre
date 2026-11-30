using System;
using System.Diagnostics;
using System.IO;
using System.IO.Compression;
using System.Reflection;
using System.Security.Cryptography;
using System.Windows.Forms;

[assembly: AssemblyTitle("Leonida Livre")]
[assembly: AssemblyProduct("Leonida Livre")]
[assembly: AssemblyVersion("1.0.0.0")]

internal static class Launcher
{
    [STAThread]
    private static void Main()
    {
        try
        {
            string root = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "LeonidaLivre");
            using (Stream contents = Assembly.GetExecutingAssembly().GetManifestResourceStream("LeonidaLivre.zip"))
            using (SHA256 sha = SHA256.Create())
            {
                string revision = BitConverter.ToString(sha.ComputeHash(contents), 0, 8).Replace("-", "");
                string directory = Path.Combine(root, "Aplicativo-" + revision);
                string desktop = Path.Combine(directory, "Leonida.Desktop.exe");
                if (!File.Exists(desktop))
                {
                    contents.Position = 0;
                    Install(root, directory, contents);
                }

                Process.Start(new ProcessStartInfo(desktop) { WorkingDirectory = directory, UseShellExecute = false });
            }
        }
        catch (Exception error)
        {
            MessageBox.Show("Falha ao iniciar o aplicativo.\n\n" + error.Message, "Leonida Livre", MessageBoxButtons.OK, MessageBoxIcon.Error);
        }
    }

    private static void Install(string root, string directory, Stream contents)
    {
        Directory.CreateDirectory(root);
        string staging = Path.Combine(root, "Preparando-" + Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(staging);
        try
        {
            using (var archive = new ZipArchive(contents, ZipArchiveMode.Read))
            {
                archive.ExtractToDirectory(staging);
            }

            try
            {
                Directory.Move(staging, directory);
            }
            catch (IOException)
            {
                if (!File.Exists(Path.Combine(directory, "Leonida.Desktop.exe"))) throw;
            }
        }
        finally
        {
            if (Directory.Exists(staging)) Directory.Delete(staging, true);
        }
    }
}
