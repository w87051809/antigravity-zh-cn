using System;
using System.IO;
using System.Linq;

internal static class InstallerTests
{
    private static void Check(bool success, string message)
    {
        if (!success) throw new Exception(message);
    }

    public static void Main(string[] args)
    {
        var data = Path.GetFullPath(args[0]);
        var scratch = Path.Combine(Path.GetTempPath(), "antigravity-zh-test-" + Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(scratch);
        foreach (var version in new[] { "2.38.0", "2.39.0" })
        {
            var package = Installer.Find(data, version + ".0");
            var original = Path.Combine(data, "app.original-" + version + ".asar");
            var chinese = Path.Combine(data, package.PatchFile);
            var test = Path.Combine(scratch, version + ".asar");
            File.Copy(original, test, false);
            Check(Installer.Apply(test, chinese, package.Chinese, package.Original), "Install did not replace");
            Check(Installer.Hash(test) == package.Chinese, "Installed checksum differs");
            Check(!Installer.Apply(test, chinese, package.Chinese, package.Original), "Reinstall was not idempotent");
            Check(Installer.Apply(test, original, package.Original, package.Chinese), "Restore did not replace");
            Check(Installer.Hash(test) == package.Original, "Restored checksum differs");
            var backups = Directory.GetFiles(scratch, version + ".asar.zh-backup-*").Select(Installer.Hash).ToArray();
            Check(backups.Length == 2 && backups.Contains(package.Original) && backups.Contains(package.Chinese), "Backups missing");
            try
            {
                Installer.Apply(test, original, package.Chinese, package.Original);
                throw new Exception("Wrong payload was allowed");
            }
            catch (InvalidOperationException) { }
            Check(Installer.Hash(test) == package.Original, "Package changed after failed validation");
            var previous = Path.Combine(data, "app.zh-CN-" + version + "-r17.asar");
            var upgrade = Path.Combine(scratch, version + "-upgrade.asar");
            File.Copy(previous, upgrade, false);
            Check(Installer.Hash(upgrade) == package.PreviousChinese, "Previous checksum differs");
            Check(Installer.Apply(upgrade, chinese, package.Chinese, package.Original, package.PreviousChinese), "Upgrade did not replace");
            Check(Installer.Hash(upgrade) == package.Chinese, "Upgraded checksum differs");
            Console.WriteLine("PASS: " + version + " install, upgrade, no-op, restore, backup and bad-payload rejection");
        }
        try
        {
            Installer.Find(data, "99.0.0.0");
            throw new Exception("Unknown version was allowed");
        }
        catch (InvalidOperationException) { }
        Console.WriteLine("PASS: unknown versions are rejected");
    }
}
