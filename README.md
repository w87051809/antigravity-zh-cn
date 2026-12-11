# Antigravity 简体中文补丁

这是 Google Antigravity App 的非官方 Windows 汉化补丁源码。当前为 r18，支持经过校验的 2.38.0 和 2.39.0 构建，不适用于 Antigravity IDE 或 Antigravity Tools。

覆盖首页、设置、反馈、对话右键菜单、系统托盘、插件市场，以及已收录的技能和插件简介。只替换界面文字，保留对话内容、快捷键、按钮动作和权限状态。新增或变更的英文文案可能尚未收录。

## 构建与测试

仓库不包含原版程序包、汉化后二进制、安装器可执行文件或本机数据。构建需要从合法安装的对应版本取得未修改的 `resources/app.asar`，脚本会校验版本及原包 SHA-256。

在仓库目录下使用 Node.js 24 或更高版本。以 2.39.0 为例：

```powershell
node build-asar.cjs app.original-2.39.0.asar app.zh-CN-2.39.0-r18.asar
node --test localize.test.cjs native-menu.test.cjs
```

`check-render.cjs` 接受 Chromium 可执行文件路径，使用隔离用户目录验证界面。它还需要 `app.original-2.38.0.asar` 和相应的本机技能、插件资料。

`Installer.cs` 使用 Windows .NET Framework C# 编译器构建，引用 `System.Windows.Forms.dll` 和 `System.Web.Extensions.dll`。`InstallerTests.cs` 使用相同引用，以及两版原包、汉化包和上一版补丁测试升级、回退及异常校验。

## 安装和恢复

一键安装器需要与 `packages.json`、对应版本的原版备份及汉化包放在同一目录。技能和插件词表按本机资料生成，不同电脑生成的包可能有不同校验值；`packages.json` 保存的是已经验证的构建校验值。

安装前先彻底退出 Antigravity，再运行安装器。`--check` 只检查，不替换文件；`--restore` 恢复对应版本的原包。官方更新可能覆盖补丁，更新到未知构建时需先重新适配，不要直接覆盖旧版文件。

[维护交接](HANDOFF.md)
