using System;
using System.Diagnostics;
using System.Drawing;
using System.IO;
using System.Reflection;
using System.Threading;
using System.Threading.Tasks;
using System.Windows.Forms;
using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;

[assembly: AssemblyTitle("Leonida Livre")]
[assembly: AssemblyProduct("Leonida Livre")]
[assembly: AssemblyVersion("1.0.0.0")]

internal static class Desktop
{
    [STAThread]
    private static void Main()
    {
        Application.EnableVisualStyles();
        Application.SetCompatibleTextRenderingDefault(false);
        Application.Run(new GuideWindow());
    }
}

internal sealed class GuideWindow : Form
{
    private const string LocalHost = "leonida-livre.example";
    private readonly WebView2 view;
    private readonly StatusStrip updates;
    private readonly ToolStripStatusLabel updateMessage;
    private readonly ToolStripStatusLabel updateLink;
    private readonly ToolStripStatusLabel guideStatus;
    private readonly CancellationTokenSource guideCancellation = new CancellationTokenSource();

    public GuideWindow()
    {
        Text = "Leonida Livre — Guia de GTA VI";
        Size = new Size(1310, 870);
        MinimumSize = new Size(530, 520);
        StartPosition = FormStartPosition.CenterScreen;
        BackColor = Color.FromArgb(22, 15, 36);
        Icon = Icon.ExtractAssociatedIcon(Application.ExecutablePath);
        view = new WebView2 { Dock = DockStyle.Fill, DefaultBackgroundColor = BackColor };
        Controls.Add(view);
        updateMessage = new ToolStripStatusLabel { ForeColor = Color.White };
        updateLink = new ToolStripStatusLabel("Baixar atualização")
        {
            IsLink = true,
            LinkColor = Color.FromArgb(121, 241, 229),
            ActiveLinkColor = Color.White,
            VisitedLinkColor = Color.FromArgb(121, 241, 229)
        };
        updates = new StatusStrip { Visible = false, BackColor = BackColor, SizingGrip = false };
        updateMessage.Visible = false;
        updateLink.Visible = false;
        guideStatus = new ToolStripStatusLabel { ForeColor = Color.White, Visible = false };
        updates.Items.AddRange(new ToolStripItem[] { updateMessage, updateLink, guideStatus });
        Controls.Add(updates);
    }

    protected override async void OnShown(EventArgs e)
    {
        base.OnShown(e);
        try
        {
            string root = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "LeonidaLivre");
            string profile = Path.Combine(root, "Perfil");
            string guideCache = Path.Combine(root, "Guias-v1");
            Version bundled = UpdateChecker.InstalledVersion;
            Version cached = null;
            try { cached = GuideUpdater.CachedVersion(guideCache, bundled); }
            catch (IOException) { }
            catch (UnauthorizedAccessException) { }
            var environment = await CoreWebView2Environment.CreateAsync(null, profile);
            if (IsDisposed) return;
            await view.EnsureCoreWebView2Async(environment);
            if (IsDisposed) return;

            var browser = view.CoreWebView2;
            browser.Settings.AreHostObjectsAllowed = false;
            browser.Settings.IsWebMessageEnabled = false;
            string webRoot = cached == null ? Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "interface") : guideCache;
            string guidePath = cached == null ? "/index.html" : "/" + cached + "/index.html";
            browser.SetVirtualHostNameToFolderMapping(LocalHost, webRoot, CoreWebView2HostResourceAccessKind.Deny);
            browser.NewWindowRequested += (sender, args) =>
            {
                args.Handled = true;
                OpenExternal(args.Uri);
            };
            browser.NavigationStarting += (sender, args) =>
            {
                Uri destination;
                if (Uri.TryCreate(args.Uri, UriKind.Absolute, out destination) && destination.Host == LocalHost) return;
                args.Cancel = true;
                OpenExternal(args.Uri);
            };
            browser.Navigate("https://" + LocalHost + guidePath);
            await Task.WhenAll(ShowAvailableUpdateAsync(), RefreshGuideAsync(guideCache, cached ?? bundled));
        }
        catch (WebView2RuntimeNotFoundException)
        {
            if (IsDisposed) return;
            var answer = MessageBox.Show(this, "O aplicativo precisa do Microsoft Edge WebView2. Abrir a página oficial de download?", "Leonida Livre", MessageBoxButtons.YesNo, MessageBoxIcon.Information);
            if (answer == DialogResult.Yes) OpenExternal("https://developer.microsoft.com/microsoft-edge/webview2/");
            Close();
        }
        catch (Exception error)
        {
            if (IsDisposed) return;
            MessageBox.Show(this, "Falha ao abrir o aplicativo.\n\n" + error.Message, "Leonida Livre", MessageBoxButtons.OK, MessageBoxIcon.Error);
            Close();
        }
    }

    protected override void OnFormClosed(FormClosedEventArgs e)
    {
        guideCancellation.Cancel();
        base.OnFormClosed(e);
    }

    private async Task RefreshGuideAsync(string guideCache, Version current)
    {
        if (current.Major == 0) return;
        try
        {
            var package = await GuideUpdater.CheckAsync(current, guideCancellation.Token);
            if (package == null || IsDisposed) return;

            ShowGuideStatus("Baixando atualização do guia…");
            await GuideUpdater.InstallAsync(package, guideCache, guideCancellation.Token);
            if (!IsDisposed) ShowGuideStatus("Guia atualizado. Reabra o app.");
        }
        catch (Exception error)
        {
            Debug.WriteLine(error);
            if (!IsDisposed && guideStatus.Available) ShowGuideStatus("A atualização do guia será tentada ao reabrir.");
        }
    }

    private void ShowGuideStatus(string message)
    {
        guideStatus.Text = message;
        guideStatus.Visible = true;
        updates.Visible = true;
    }

    private async Task ShowAvailableUpdateAsync()
    {
        var release = await UpdateChecker.CheckAsync();
        if (release == null || IsDisposed) return;

        updateMessage.Text = "Versão " + release.Version + " disponível";
        updateMessage.Visible = true;
        updateLink.Visible = true;
        updateLink.Click += (sender, args) => OpenExternal(release.Download.AbsoluteUri);
        updates.Visible = true;
    }

    private void OpenExternal(string address)
    {
        Uri destination;
        if (!Uri.TryCreate(address, UriKind.Absolute, out destination) || destination.Scheme != Uri.UriSchemeHttps) return;
        switch (destination.Host)
        {
            case "fbritoferreira.github.io":
            case "github.com":
            case "gta6pocket.com":
            case "www.theclick.gg":
            case "www.gta6tracker.org":
            case "gta6wiki.eu":
            case "gtaculture.com":
            case "askgtavi.com":
            case "www.gta6zoom.com":
            case "www.dexerto.com":
            case "gta6zero.com":
            case "www.gtabites.com":
            case "www.gtabase.com":
            case "gtamap.gg":
            case "gta6.house":
            case "www.pcgamer.com":
            case "www.rockstargames.com":
            case "www.vice.com":
            case "gtadb.org":
            case "creativecommons.org":
            case "developer.microsoft.com":
                break;
            default:
                return;
        }

        try
        {
            Process.Start(new ProcessStartInfo(destination.AbsoluteUri) { UseShellExecute = true });
        }
        catch (System.ComponentModel.Win32Exception error)
        {
            MessageBox.Show(this, "Falha ao abrir o link no navegador.\n\n" + error.Message, "Leonida Livre", MessageBoxButtons.OK, MessageBoxIcon.Error);
        }
    }
}
