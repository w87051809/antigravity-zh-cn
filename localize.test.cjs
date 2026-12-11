'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { translate, isLocalHub } = require('./localize.cjs');

test('menu, sidebar, and settings labels use Simplified Chinese', () => {
  for (const [source, expected] of Object.entries({
    Workspace: '工作区', 'New Conversation': '新建对话', Settings: '设置',
    General: '常规', Application: '应用', Appearance: '外观',
    'Interface Layout': '界面布局', 'Search settings': '搜索设置',
    'Global Permissions': '全局权限', 'Input Box': '输入框',
  })) assert.equal(translate(source, true), expected);
});
test('settings-only terminology is not translated outside settings', () => {
  assert.equal(translate('General', false), 'General');
  assert.equal(translate('Application', false), 'Application');
  assert.equal(translate('Workspace', false), '工作区');
});
test('unlisted strings, messages and technical names are untouched', () => {
  for (const s of ['Antigravity', 'Gemini 4 Neon High', 'General notes', 'Hello Settings', 'my-project', 'toString', '__proto__'])
    assert.equal(translate(s, true), s);
  assert.equal(translate('  Settings\n', true), '  设置\n');
});
test('only the top-level local hub may be localized', () => {
  assert.equal(isLocalHub('https://127.0.0.1:55335/?settingsOpen=true', true), true);
  assert.equal(isLocalHub('https://localhost:55335/', true), true);
  for (const url of ['https://google.com/', 'https://127.0.0.1.evil.invalid:55335/', 'http://localhost:55335/', 'https://localhost/', 'data:text/html,test'])
    assert.equal(isLocalHub(url, true), false);
  assert.equal(isLocalHub('https://127.0.0.1:55335/', false), false);
});

test('regression: settings descriptions, switches, options and counters', () => {
  for (const [source, expected] of Object.entries({
    'Manage Antigravity app settings.': '管理 Antigravity 应用设置。',
    'Prevent sleep': '防止休眠',
    'Enable Remote Control': '启用远程控制',
    'Open System Preferences': '打开系统设置',
    'Conversation steps': '对话步骤',
    'Default Dark': '默认深色',
    'Small holiday details through Jan 1': '显示节日装饰至 1 月 1 日',
    'Settings for conversations outside of projects.': '管理未归入项目的对话设置。',
    'Other Customizations': '其他自定义项',
    'Show 117 breakdowns': '查看 117 项明细',
    '(17,824 tokens) 89.1%': '（17,824 个词元）89.1%',
  })) assert.equal(translate(source, true), expected, source);
});

test('regression: app chrome only changes known labels and count formats', () => {
  assert.equal(translate('Show 5 More'), '再显示 5 项');
  assert.equal(translate('Restart to Update  →'), '重启以更新 →');
  assert.equal(translate('Prevent sleep'), 'Prevent sleep');
  assert.equal(translate('Show 117 breakdowns'), 'Show 117 breakdowns');
  assert.equal(translate('Project 17'), 'Project 17');
});

test('regression: menu items keep their separate keyboard shortcuts', () => {
  for (const [source, expected] of Object.entries({
    'Create Project': '创建项目', 'Command Palette': '命令面板',
    'New ConversationCtrl+N': '新建对话Ctrl+N',
    'Command Palette Ctrl+Shift+P': '命令面板 Ctrl+Shift+P',
  })) assert.equal(translate(source), expected, source);
  assert.equal(translate('Ctrl+Shift+P'), 'Ctrl+Shift+P');
  assert.equal(translate('Command Palette notes'), 'Command Palette notes');
});

test('regression: shortcuts, model usage and browser show localized labels', () => {
  for (const [source, expected] of Object.entries({
    'Open Conversation Picker': '打开对话选择器',
    'Open File Search': '打开文件搜索',
    'Open Command Palette': '打开命令面板',
    'Models & Usage': '模型与用量',
    'Your plan: Google AI Pro': '当前套餐：Google AI Pro',
    'Available AI credits: 0': '可用 AI 点数：0',
    'External Browser': '外部浏览器',
    'Browser Subagent': '浏览器子智能体',
    'Plugin: cloudflare': '插件：cloudflare',
    'your Google AI Studio key': '你的 Google AI Studio 密钥',
    'to use Gemini models at API pricing for chats on this computer.': '即可在本机对话中按 API 价格使用 Gemini 模型。',
  })) assert.equal(translate(source, true), expected, source);
  assert.equal(translate('Plugin: cloudflare'), 'Plugin: cloudflare');
  assert.equal(translate('alphagenome-single-variant-analysis', true), 'alphagenome-single-variant-analysis');
  assert.equal(translate('Google AI Pro', true), 'Google AI Pro');
});

test('regression: navigation, conversation, panel and terminal shortcut names', () => {
  for (const [source, expected] of Object.entries({
    'Move Conversation Up': '上移对话',
    'Previous Side Panel Tab': '上一个侧面板标签页',
    'Open Keyboard Shortcuts': '打开键盘快捷键',
    'Submit Prompt (Alternate to Enter)': '发送提示词（备用快捷键）',
    'Toggle Model Selector': '切换模型选择器',
    'Split Conversation Vertically': '垂直拆分对话',
    'Toggle Overview Panel': '切换概览面板',
    'Terminal: Add to Chat': '终端：添加到聊天',
  })) assert.equal(translate(source, true), expected, source);
  assert.equal(translate('Ctrl + Shift + /', true), 'Ctrl + Shift + /');
});

test('regression: model limits retain actual intervals, values and product names', () => {
  assert.equal(translate('Weekly Limit Remaining', true), '每周剩余额度');
  assert.equal(translate('Five Hour Limit Remaining', true), '每 5 小时剩余额度');
  assert.equal(translate('Your plan:', true), '当前套餐：');
  assert.equal(translate('You have used some of your weekly limit, it will fully refresh in 2 days, 13 hours.', true), '已使用部分每周额度，将在 2 天 13 小时后全部恢复。');
  assert.equal(translate('You have used some of your 5-hour limit, it will fully refresh in 2 hours, 47 minutes.', true), '已使用部分 5 小时额度，将在 2 小时 47 分钟后全部恢复。');
  assert.equal(translate('You have used some of your weekly limit, it will fully refresh in 1 day, 1 hour, and 5 minutes.', true), '已使用部分每周额度，将在 1 天 1 小时 5 分钟后全部恢复。');
  assert.equal(translate('You have used some of your weekly limit, it will fully refresh in 1 day.', false), 'You have used some of your weekly limit, it will fully refresh in 1 day.');
  assert.equal(translate('99%', true), '99%');
  assert.equal(translate('Claude 4.5 Sonnet', true), 'Claude 4.5 Sonnet');
});

test('regression: project settings and plugin badges preserve identifiers', () => {
  assert.equal(translate('Manage project folders and settings.', true), '管理项目文件夹和设置。');
  assert.equal(translate('No folders added yet.', true), '尚未添加文件夹。');
  assert.equal(translate('Plugin: ', true), '插件： ');
  assert.equal(translate('CLI Project', true), 'CLI Project');
});

test('regression: customization usage, rule previews and delete copy', () => {
  for (const [source, expected] of Object.entries({
    'Danger Zone': '危险操作',
    'Delete project': '删除项目',
    'Permanently delete CLI Project.': '永久删除「CLI Project」。',
    'Permanently delete 我的测试项目.': '永久删除「我的测试项目」。',
    '17,911 / 20,000 tokens (89.6%)': '17,911 / 20,000 个词元（89.6%）',
    ' tokens (89.6%)': ' 个词元（89.6%）',
    ' tokens) ': ' 个词元） ',
    '(274 tokens)': '（274 个词元）',
    'Guidance for writing, reviewing, or configuring Cloudflare Workers and applications deployed to Workers.': '用于编写、审查或配置 Cloudflare Workers 及部署在 Workers 上的应用。',
    '# Science Visualization Priority Rules For any science visualization task, **prefer the interactive sidecar viewers** (...': '科研可视化优先规则：处理科研可视化任务时，优先使用交互式侧栏查看器。',
  })) assert.equal(translate(source, true), expected, source);
  assert.equal(translate('Permanently delete CLI Project.'), 'Permanently delete CLI Project.');
  assert.equal(translate('AGENTS.md', true), 'AGENTS.md');
  assert.equal(translate('Cloudflare', true), 'Cloudflare');
});

test('regression: shortcuts, advanced settings, and permission menu descriptions', () => {
  for (const [source, expected] of Object.entries({
    'Pin / Unpin Conversation': '置顶／取消置顶对话',
    'Archive This Conversation': '归档当前对话',
    'Code Preview': '代码预览',
    'Automatic check for updates': '自动检查更新',
    'Automatically prompt you to restart the app when a new update is available. When disabled, you can check for updates manually from the app menu.': '有新版本时自动提示重启应用。关闭后，仍可在应用菜单中手动检查更新。',
    'Every command requires approval.': '每条命令都需要批准后才能运行。',
    'Run all commands without restrictions.': '不受限制地运行所有命令。',
    'Permanently delete ': '永久删除 ',
  })) assert.equal(translate(source, true), expected, source);
  assert.equal(translate('Alt + Shift + P', true), 'Alt + Shift + P');
  assert.equal(translate('Every command requires approval.'), 'Every command requires approval.');
});

test('regression: settings audit covers sandbox, fonts and labeled shortcut controls', () => {
  for (const [source, expected] of Object.entries({
    "Auto needs the terminal sandbox, which isn't available on this host.": '自动模式需要终端沙箱，本机目前不支持。',
    'System UI': '系统界面字体',
    'Background color picker': '选择背景色',
    'Foreground color picker': '选择前景色',
    'Accent color picker': '选择强调色',
    'Shortcut Ctrl+K for Open Conversation Picker': '打开对话选择器的快捷键：Ctrl+K',
    'Remove shortcut Ctrl+K for Open Conversation Picker': '移除「打开对话选择器」的快捷键 Ctrl+K',
    'Add shortcut for Open Conversation Picker': '为「打开对话选择器」添加快捷键',
    'Network secrets': '网络密钥',
    'No global environment variables saved yet.': '尚未保存全局环境变量。',
  })) assert.equal(translate(source, true), expected, source);
  for (const s of ['Inter', 'Google Sans', 'Enter', 'Ctrl+Enter', 'Add shortcut for User custom command'])
    assert.equal(translate(s, true), s);
});

test('regression: application menu localizes labels without changing version or shortcut', () => {
  assert.equal(translate('Zoom'), '缩放');
  assert.equal(translate('Version 2.39.0'), '版本 2.39.0');
  assert.equal(translate('Open Command Palette Ctrl+Shift+P'), '打开命令面板 Ctrl+Shift+P');
  assert.equal(translate('Version control'), 'Version control');
});

test('regression: voice tooltips preserve shortcuts', () => {
  assert.equal(translate('Record Audio'), '录制音频');
  assert.equal(translate('Record Audio Ctrl+M'), '录制音频 Ctrl+M');
  assert.equal(translate('Stop Recording'), '停止录音');
  assert.equal(translate('Start Voice mode'), '启动语音模式');
  assert.equal(translate('Start Voice mode Ctrl+M'), '启动语音模式 Ctrl+M');
  assert.equal(translate('Exit Voice mode'), '退出语音模式');
  assert.equal(translate('Unmute microphone'), '取消麦克风静音');
});

test('regression: feedback form labels and placeholders are translated only in settings', () => {
  for (const [source, expected] of Object.entries({
    'Feedback Type': '反馈类型',
    'Bug Report': '问题报告',
    'Feature Request': '功能建议',
    'Auth and Billing': '登录与账单',
    'Remote Control Issue': '远程控制问题',
    'General Feedback': '其他反馈',
    'Steps to Reproduce': '复现步骤',
    'Describe the bug you encountered...': '请描述你遇到的问题…',
    'Please list the steps to reproduce the issue': '请列出复现问题的步骤',
    'Attach a screenshot (optional)': '附加截图（可选）',
    'Attach Antigravity server logs': '附加 Antigravity 服务日志',
    'Send feedback as user@example.invalid': '以 user@example.invalid 的身份发送反馈',
    'Submit': '提交',
    'Legal Help': '法律帮助',
  })) {
    assert.equal(translate(source, true), expected, source);
    assert.equal(translate(source), source);
  }
});
