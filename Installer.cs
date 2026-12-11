using System;
using System.Diagnostics;
using System.IO;
using System.Security.Cryptography;
using System.Web.Script.Serialization;
using System.Windows.Forms;

internal sealed class Package
{
    public string Original { get; set; }
    public string Chinese { get; set; }
    public string PreviousChinese { get; set; }
    public string PatchFile { get; set; }
}

internal static class Installer
{
    internal static string Hash(string file)
    {
        using (var stream = File.OpenRead(file))
        using (var sha = SHA256.Create())
            return BitConverter.ToString(sha.ComputeHash(stream)).Replace("-", "");
    }

    internal static Package Find(string dataDirectory, string fileVersion)
    {
        var catalog = new JavaScriptSerializer().Deserialize<System.Collections.Generic.Dictionary<string, Package>>(
            File.ReadAllText(Path.Combine(dataDirectory, "packages.json")));
        Package package;
        if (!catalog.TryGetValue(fileVersion, out package))
            throw new InvalidOperationException("当前版本 " + fileVersion + " 未适配，本次未修改任何文件。请等待对应版本的汉化包。");
        return package;
    }

    internal static bool Matches(string current, string wanted)
    {
        return !String.IsNullOrEmpty(wanted) && String.Equals(current, wanted, StringComparison.OrdinalIgnoreCase);
    }

    internal static bool Apply(string app, string source, string wanted, params string[] allowed)
    {
        var current = Hash(app);
        if (Matches(current, wanted)) return false;
        if (!Array.Exists(allowed, hash => Matches(current, hash)))
            throw new InvalidOperationException("当前程序包与已验证的版本不符。本次未修改任何文件。");
        if (!String.Equals(Hash(source), wanted, StringComparison.OrdinalIgnoreCase))
            throw new InvalidOperationException("安装工具中的程序包校验失败。本次未修改任何文件。");

        var suffix = Guid.NewGuid().ToString("N");
        var stage = app + ".zh-stage-" + suffix;
        var backup = app + ".zh-backup-" + suffix;
        try
        {
            File.Copy(source, stage, false);
            if (!String.Equals(Hash(stage), wanted, StringComparison.OrdinalIgnoreCase) || Hash(app) != current)
                throw new IOException("准备替换时校验失败，本次未修改程序。");
            File.Replace(stage, app, backup);
            if (Hash(backup) != current || !String.Equals(Hash(app), wanted, StringComparison.OrdinalIgnoreCase))
            {
                if (Hash(backup) == current) File.Replace(backup, app, stage);
                throw new IOException("替换后的校验失败。请勿启动应用，先检查备份。");
            }
        }
        finally
        {
            if (File.Exists(stage)) File.Delete(stage);
        }
        return true;
    }

    [STAThread]
    private static int Main(string[] args)
    {
        bool console = Array.IndexOf(args, "--console") >= 0;
        bool restore = Array.IndexOf(args, "--restore") >= 0;
        bool check = Array.IndexOf(args, "--check") >= 0;
        try
        {
            var data = AppDomain.CurrentDomain.BaseDirectory;
            var root = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "Programs", "antigravity");
            var exe = Path.Combine(root, "Antigravity.exe");
            if (!File.Exists(exe))
                throw new FileNotFoundException("没有找到当前用户的 Antigravity 安装目录。");
            var version = FileVersionInfo.GetVersionInfo(exe).ProductVersion;
            var package = Find(data, version);
            var app = Path.Combine(root, "resources", "app.asar");
            var normalized = new Version(version).ToString(3);
            var original = Path.Combine(data, "app.original-" + normalized + ".asar");
            var chinese = Path.Combine(data, package.PatchFile);
            var wanted = restore ? package.Original : package.Chinese;
            var allowed = new[] { restore ? package.Chinese : package.Original, package.PreviousChinese };
            if (!String.Equals(Hash(original), package.Original, StringComparison.OrdinalIgnoreCase) ||
                !String.Equals(Hash(chinese), package.Chinese, StringComparison.OrdinalIgnoreCase))
                throw new InvalidOperationException("原版备份或汉化包校验失败。本次未修改程序。");
            var current = Hash(app);
            var same = String.Equals(current, wanted, StringComparison.OrdinalIgnoreCase);
            if (!same && !Array.Exists(allowed, hash => Matches(current, hash)))
                throw new InvalidOperationException("当前程序包不在支持清单中，本次未修改程序。");
            if (check)
            {
                Report("可用版本：" + normalized + (same ? "，已是目标状态。" : "，校验通过。"), console, false);
                return 0;
            }
            if (same)
            {
                Report(restore ? "当前已经是原版。" : "当前已经安装汉化，无需重复安装。", console, false);
                return 0;
            }
            foreach (var process in Process.GetProcessesByName("Antigravity"))
            {
                using (process)
                {
                    if (!process.HasExited)
                        throw new InvalidOperationException("请先在 Antigravity 菜单或托盘里选择「退出」，然后再双击本工具。");
                }
            }
            using (File.Open(app, FileMode.Open, FileAccess.ReadWrite, FileShare.None)) { }
            var changed = Apply(app, restore ? original : chinese, wanted, allowed);
            if (changed && Array.IndexOf(args, "--no-launch") < 0)
            {
                try { Process.Start(new ProcessStartInfo(exe) { WorkingDirectory = root, UseShellExecute = true }); }
                catch (Exception ex)
                {
                    Report("文件替换成功，但应用未能自动打开：" + ex.Message, console, true);
                    return 2;
                }
            }
            Report(restore ? "已恢复 Antigravity 原版。" : "Antigravity " + normalized + " 汉化已安装。", console, false);
            return 0;
        }
        catch (Exception ex)
        {
            Report(ex.Message, console, true);
            return 1;
        }
    }

    private static void Report(string message, bool console, bool error)
    {
        if (console) { (error ? Console.Error : Console.Out).WriteLine(message); return; }
        MessageBox.Show(message, "Antigravity 汉化工具", MessageBoxButtons.OK,
            error ? MessageBoxIcon.Warning : MessageBoxIcon.Information);
    }
}
