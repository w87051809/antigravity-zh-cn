'use strict';

(() => {
  const chrome = new Map(Object.entries({
    'Workspace': '工作区', 'View': '视图', 'Window': '窗口',
    'File': '文件', 'Edit': '编辑', 'Help': '帮助',
    'New Conversation': '新建对话', 'New conversation': '新建对话',
    'New Window': '新建窗口', 'Close Window': '关闭窗口',
    'Search Conversations': '搜索对话', 'Search conversations': '搜索对话',
    'Automations': '自动化', 'Plugins': '插件', 'Customizations': '自定义',
    'Settings': '设置', 'Settings...': '设置…', 'Preferences': '偏好设置',
    'Unread': '未读', 'Idle': '空闲', 'Running': '运行中',
    'Sidebar': '侧栏', 'Create New Project': '新建项目',
    'Customize Sidebar': '自定义侧栏', 'Archive conversation': '归档对话',
    'New Project': '新建项目', 'Open Folder': '打开文件夹',
    'More options': '更多选项', 'More actions': '更多操作', 'Application Menu': '应用菜单',
    'Restart to Update': '重启以更新',
    'Restart to Update →': '重启以更新 →', 'Check for Updates': '检查更新',
    'About Antigravity': '关于 Antigravity', 'Quit': '退出',
    'Toggle Sidebar': '切换侧栏', 'Show Sidebar': '显示侧栏', 'Hide Sidebar': '隐藏侧栏',
    'Close': '关闭', 'Minimize': '最小化', 'Maximize': '最大化',
    'Restore': '还原窗口', 'Back': '返回', 'Forward': '前进',
    'Zoom': '缩放', 'Zoom In': '放大', 'Zoom Out': '缩小', 'Actual Size': '实际大小',
    'Rename': '重命名', 'Archive': '归档', 'Pin': '置顶', 'Unpin': '取消置顶',
    'Copy link': '复制链接', 'Conversation actions': '对话操作',
    'Outside of Project': '未归入项目', 'Not in Project': '未归入项目',
    'Ask anything, @ to mention, / for actions': '输入问题，@ 引用内容，/ 查看操作',
    'Select Model': '选择模型',
    'Start Voice mode': '启动语音模式', 'Start Voice Mode': '启动语音模式',
    'Record Audio': '录制音频', 'Stop Recording': '停止录音',
    'Record voice memo': '录制语音备忘录', 'Add context': '添加上下文',
    'Message input': '消息输入框', 'Typeahead menu': '输入建议菜单',
    'Announcements and tips': '公告和提示',
    'Hide Seasonal Touches': '隐藏节日装饰', 'Show Seasonal Touches': '显示节日装饰',
    'Exit Voice mode': '退出语音模式', 'Exit Voice Mode': '退出语音模式',
    'Stop Voice mode': '退出语音模式', 'End Voice mode': '退出语音模式',
    'Mute microphone': '将麦克风静音', 'Unmute microphone': '取消麦克风静音',
    'Mute speaker': '将扬声器静音', 'Unmute speaker': '取消扬声器静音',
    'Start dictation': '开始语音输入', 'Stop dictation': '停止语音输入',
    'This Computer': '本机', 'No Project': '未选择项目',
    'Select Project': '选择项目', 'Select a project': '选择项目',
    'Select Environment': '选择运行环境', 'Select an environment': '选择运行环境',
    'Send message': '发送消息', 'Stop generating': '停止生成',
    'New Project...': '新建项目…', 'Create Project': '创建项目', 'Open Project': '打开项目',
    'Command Palette': '命令面板', 'Open Command Palette': '打开命令面板', 'Close Tab': '关闭标签页',
    'Go Back': '后退', 'Go Forward': '前进', 'New Tab': '新建标签页',
    'Reopen Closed Tab': '重新打开已关闭的标签页',
    'Open Recent': '打开最近使用的项目', 'Close Project': '关闭项目',
    'Add Folder to Project': '添加文件夹到项目', 'Project Settings': '项目设置',
    'Collapse Sidebar': '收起侧栏', 'Expand Sidebar': '展开侧栏',
    'Search': '搜索', 'Search conversations...': '搜索对话…',
    'No conversations found': '未找到对话', 'No conversations yet': '暂无对话',
    'Archived': '已归档', 'Show Less': '收起', 'Unarchive conversation': '取消归档对话',
    'Rename conversation': '重命名对话', 'Delete conversation': '删除对话',
    'Copy link to conversation': '复制对话链接', 'Move to Project': '移至项目',
    'Refresh': '刷新', 'Reload': '重新加载', 'Show All': '显示全部',
    'Docs': '文档', 'Documentation': '文档', 'Release Notes': '发行说明',
    'Give Feedback': '提供反馈', 'Report an Issue': '报告问题', 'Get Help': '获取帮助',
    'Full Screen': '全屏', 'Toggle Full Screen': '切换全屏', 'Enter Full Screen': '进入全屏',
    'Exit Full Screen': '退出全屏', 'Reset Zoom': '重置缩放', 'Developer Tools': '开发者工具',
    'Toggle Developer Tools': '切换开发者工具', 'Open Logs Folder': '打开日志文件夹',
    'Undo': '撤销', 'Redo': '重做', 'Cut': '剪切', 'Copy': '复制',
    'Paste': '粘贴', 'Select All': '全选', 'Find': '查找',
    'Upload attachment': '上传附件', 'Add attachment': '添加附件',
    'Attach files': '添加文件', 'Remove attachment': '移除附件',
    'Agent said': '智能体回复', 'You said': '你的消息', 'Thinking': '思考中',
    'Stop response': '停止回复', 'Regenerate': '重新生成',
    'Retry': '重试', 'Copy message': '复制消息', 'Send': '发送',
    'Create Automation': '创建自动化', 'New Automation': '新建自动化',
    'Manage Automations': '管理自动化', 'No automations yet': '暂无自动化',
    'Discover': '发现', 'Installed': '已安装', 'Install': '安装',
    'Uninstall': '卸载', 'Update': '更新', 'Checking for updates': '正在检查更新',
    'Restart to update': '重启以更新', 'Update Available': '有可用更新',
    'No agents running': '没有正在运行的智能体', 'Connect to WSL': '连接到 WSL',
    'Reopen Locally': '在本机重新打开', 'Open Antigravity': '打开 Antigravity'
  }));
  const settings = new Map(Object.entries({
    'General': '常规', 'Application': '应用', 'Appearance': '外观',
    'Shortcuts': '快捷键', 'Notifications': '通知', 'Models': '模型',
    'Environment': '环境', 'Browser': '浏览器', 'Projects': '项目',
    'Conversations': '对话', 'Give Feedback': '提供反馈', 'Account': '账号',
    'Manage your plan, credentials, and general preferences.': '管理你的套餐、登录凭据和常用设置。',
    'Enable telemetry': '发送使用数据',
    'When toggled on, Antigravity collects usage data to help Google enhance performance and features.': '开启后，Antigravity 会收集使用数据，帮助 Google 改进性能和功能。',
    'Marketing emails': '营销邮件',
    'Receive product updates, tips, and promotions from Google Antigravity via email.': '通过电子邮件接收 Google Antigravity 的产品更新、使用技巧和促销信息。',
    'Hide name and email': '隐藏姓名和邮箱',
    'Hide your name, email, and profile photo from the greeting, settings, and feedback screens.': '在首页问候、设置和反馈页面隐藏你的姓名、邮箱和头像。',
    'Email': '邮箱', 'Terms of Service': '服务条款',
    'By using this app, you agree to its': '使用本应用即表示你同意其',
    'Feedback Type': '反馈类型', 'Bug Report': '问题报告',
    'Feature Request': '功能建议', 'Auth and Billing': '登录与账单',
    'Remote Control Issue': '远程控制问题', 'General Feedback': '其他反馈',
    'Please describe the issue in detail. The more actionable your feedback, the quicker our team can address your request. Some helpful information includes:': '请详细描述问题。信息越具体，团队就越能快速处理。建议提供以下信息：',
    'Steps to reproduce the issue': '复现问题的步骤', 'Expected behavior': '预期结果',
    'Actual behavior': '实际结果', 'Any error messages': '出现的错误信息',
    'Any relevant information': '其他相关信息',
    'Describe the bug you encountered...': '请描述你遇到的问题…',
    'Describe the feature you would like to see...': '请描述你希望增加的功能…',
    'Describe your issue...': '请描述你遇到的问题…',
    'Share your feedback...': '请输入你的反馈…',
    'Steps to Reproduce': '复现步骤',
    'Please list the steps to reproduce the issue': '请列出复现问题的步骤',
    'Attach a screenshot (optional)': '附加截图（可选）',
    'Attach Antigravity server logs': '附加 Antigravity 服务日志',
    'Remove screenshot': '移除截图', 'Submit': '提交', 'Submitting...': '正在提交…',
    'Thank you for your feedback!': '感谢你的反馈！',
    'Legal Help': '法律帮助',
    'Visit Legal Help to ask for content changes for legal reasons.': '如需出于法律原因申请修改内容，请访问法律帮助。',
    'Visit': '访问', 'to ask for content changes for legal reasons.': '，可出于法律原因申请修改内容。',
    'Search settings': '搜索设置', 'Interface Layout': '界面布局',
    'Settings for this project': '此项目的设置',
    'Configure agent execution, queued message delivery, and permissions.': '设置智能体的执行方式、消息发送时机和权限。',
    'Knowledge Work': '日常工作', 'Software Engineering': '软件开发',
    'Simplified interface for research, writing, and everyday tasks.': '适合研究、写作和日常任务的简洁界面。',
    'Full interface for coding, developer tools, and managing agents.': '提供编程、开发工具和智能体管理功能的完整界面。',
    'Permissions': '权限', 'Global Permissions': '全局权限',
    'Configure global allowed and denied resource permissions.': '设置全局允许或拒绝访问的资源。',
    'Configure what the agent can do in local and remote conversations.': '设置智能体在本机和远程对话中可执行的操作。',
    'Configure what the agent can do in local and remote conversations. Learn more.': '设置智能体在本机和远程对话中可执行的操作。了解更多。',
    'Learn more': '了解更多', 'Learn more.': '了解更多。',
    'Open': '打开', 'Remote': '远程', 'This computer': '本机',
    'Permission preset': '权限预设', 'Permission Preset': '权限预设',
    'Controls the actions the agent can take.': '控制智能体可以执行的操作。',
    'Controls permissions for remote conversations.': '控制远程对话的权限。',
    "Default and Auto need the terminal sandbox, which isn't available on this host.": '默认和自动模式需要终端沙箱，本机目前不支持。',
    "Auto needs the terminal sandbox, which isn't available on this host.": '自动模式需要终端沙箱，本机目前不支持。',
    'Tool permissions': '工具权限', 'Network access rules': '网络访问规则',
    'Modify permissions for file, terminal, and MCP tools.': '修改文件、终端和 MCP 工具的权限。',
    'Configure allowed and denied URLs for reading.': '设置允许和禁止读取的网址。',
    'Input Box': '输入框', 'Queued messages': '排队消息',
    'Configure when follow-up messages are sent.': '设置后续消息的发送时机。',
    'Queue': '排队', 'Send Immediately': '立即发送',
    'Queue until after the current turn.': '等本轮结束后发送。',
    'Send after the current tool call.': '等当前工具调用结束后发送。',
    'Keyboard shortcuts': '键盘快捷键', 'Keyboard Shortcuts': '键盘快捷键',
    'Choose which key sends a message in the chat composer.': '选择聊天输入框使用哪个按键发送消息。',
    'Press Enter to send, Shift+Enter for a new line.': '按 Enter 发送，按 Shift+Enter 换行。',
    'Press Ctrl+Enter to send, Enter for a new line.': '按 Ctrl+Enter 发送，按 Enter 换行。',
    'Voice mode': '语音模式', 'Voice Mode': '语音模式', 'Voice': '声音',
    'The voice used in Voice mode. Powered by Gemini Live.': '语音模式使用的声音，由 Gemini Live 提供。',
    'Change': '更改', 'Microphone': '麦克风', 'Volume': '音量',
    'Input device for voice mode and dictation.': '语音模式和听写使用的输入设备。',
    'System default': '系统默认', 'System Default': '系统默认',
    "How loud Antigravity's voice is.": 'Antigravity 的语音音量。',
    'Voice volume': '语音音量', 'Advanced': '高级', 'Advanced Settings': '高级设置',
    'Theme': '主题', 'System': '跟随系统', 'Light': '浅色', 'Dark': '深色',
    'Default': '默认', 'Auto': '自动', 'Turbo': '极速',
    'Request Review': '请求审核', 'Use Global Settings': '使用全局设置',
    'Every command requires approval.': '每条命令都需要批准后才能运行。',
    'Run all commands without restrictions.': '不受限制地运行所有命令。',
    'Code Preview': '代码预览',
    'Font Size': '字号', 'Font size': '字号', 'Chat Layout': '聊天布局',
    'Panel Layout': '面板布局', 'Show context and quota indicator': '显示上下文和额度指示器',
    'Run in background': '后台运行', 'Run in Background': '后台运行',
    'Keep computer awake': '防止电脑休眠', 'Keep Computer Awake': '防止电脑休眠',
    'Check for updates automatically': '自动检查更新',
    'Automatically check for updates': '自动检查更新',
    'Automatic check for updates': '自动检查更新',
    'Automatically prompt you to restart the app when a new update is available. When disabled, you can check for updates manually from the app menu.': '有新版本时自动提示重启应用。关闭后，仍可在应用菜单中手动检查更新。',
    'Auto Check for Updates': '自动检查更新',
    'Downloads': '下载', 'Download Location': '下载位置',
    'Open Links In': '打开链接的方式', 'Browsing History': '浏览历史',
    'Browser Actuation Rules': '浏览器操作规则', 'Clear History': '清除历史记录',
    'Model Quota': '模型额度', 'Model quota': '模型额度',
    'API Keys': 'API 密钥', 'Orchestrator Settings': '协调模型设置',
    'Executor Model': '执行模型', 'Orchestrator Model': '协调模型',
    'Sign out': '退出登录', 'Sign Out': '退出登录', 'Sign in': '登录',
    'Save': '保存', 'Cancel': '取消', 'Reset': '重置', 'Done': '完成',
    'Enable': '启用', 'Disable': '停用', 'Add': '添加', 'Remove': '移除',
    'Edit': '编辑', 'Browse': '浏览', 'None': '无', 'Enabled': '已启用',
    'Disabled': '已停用', 'Always': '始终', 'Never': '从不',
    'Manage Antigravity app settings.': '管理 Antigravity 应用设置。',
    'Prevent sleep': '防止休眠',
    'Prevent the computer from sleeping while the app is running.': '应用运行时防止电脑休眠。',
    'Keep in menu bar': '在菜单栏保留入口',
    'Keep the app accessible from the menu bar and running in the background when all windows are closed.': '关闭所有窗口后，应用仍在后台运行，可以从菜单栏打开。',
    'Remote Control': '远程控制', 'Enable Remote Control': '启用远程控制',
    'Work with local agents from another device.': '从另一台设备操作本机的智能体。',
    'Notification settings': '通知设置',
    "To modify notification settings, open your operating system's system preferences.": '在操作系统的设置中修改通知选项。',
    'Open System Preferences': '打开系统设置',
    'Version': '版本', 'App version': '应用版本', 'Application version': '应用版本',
    'Updates': '更新', 'Check for updates': '检查更新',
    'Startup': '启动', 'Launch at startup': '开机时启动',
    "Configure the agent's visual theme and display preferences.": '设置智能体的界面主题和显示选项。',
    'Chat': '聊天', 'Conversation steps': '对话步骤',
    'Choose how much detail is shown during a conversation.': '选择对话中显示的步骤详细程度。',
    'Verbose': '详细', 'Contrast': '对比度', 'Strong': '高',
    'Font': '字体', 'System UI': '系统界面字体', 'Seasonal touches': '节日装饰',
    'Background color picker': '选择背景色', 'Foreground color picker': '选择前景色',
    'Accent color picker': '选择强调色',
    'Small holiday details through Jan 1': '显示节日装饰至 1 月 1 日',
    'Dark Theme': '深色主题', 'Light Theme': '浅色主题',
    'Preset': '预设', 'Default Dark': '默认深色', 'Default Light': '默认浅色',
    'Background': '背景色', 'Foreground': '前景色', 'Accent': '强调色',
    'Custom': '自定义', 'Reset to default': '恢复默认',
    'Reset to Defaults': '恢复默认设置', 'Custom CSS': '自定义 CSS',
    'Manage your notification preferences.': '管理通知偏好。',
    'Enable notifications for agent': '启用智能体通知',
    'Show system notifications when your action is needed or the agent finishes.': '需要你操作或智能体完成任务时，显示系统通知。',
    'Sound': '声音', 'Enable sounds for agent': '启用智能体提示音',
    'Play a sound when your action is needed or the agent finishes.': '需要你操作或智能体完成任务时，播放提示音。',
    'Set the volume of agent sounds.': '调节智能体提示音的音量。',
    'Chime volume': '提示音音量',
    'Settings for conversations outside of projects.': '管理未归入项目的对话设置。',
    'The breakdown below shows token usage from customizations like rules, skills, and MCP. If a budget is exceeded, large rules are demoted to path pointers and large customizations are excluded automatically.': '下方列出规则、技能和 MCP 等自定义项的词元用量。超过上限时，较大的规则会改为仅引用文件路径，较大的自定义项会自动排除。',
    'Rules': '规则', 'Other Customizations': '其他自定义项',
    'Skills': '技能', 'Mcp Tools': 'MCP 工具', 'MCP Tools': 'MCP 工具',
    'Global': '全局', 'Project': '项目',
    'Show breakdown': '查看明细', 'Hide breakdown': '收起明细',
    'Manage your keyboard shortcuts.': '管理键盘快捷键。',
    'Customize keyboard shortcuts.': '自定义键盘快捷键。',
    'Keyboard shortcuts for quick navigation and control.': '使用快捷键快速导航和操作。',
    'Search shortcuts': '搜索快捷键', 'Search shortcuts...': '搜索快捷键…',
    'Navigation': '导航', 'Open Conversation Picker': '打开对话选择器',
    'Open File Search': '打开文件搜索',
    'Move Conversation Up': '上移对话', 'Move Conversation Down': '下移对话',
    'Pin / Unpin Conversation': '置顶／取消置顶对话', 'Archive This Conversation': '归档当前对话',
    'Previous Side Panel Tab': '上一个侧面板标签页', 'Next Side Panel Tab': '下一个侧面板标签页',
    'Open Keyboard Shortcuts': '打开键盘快捷键', 'Conversation': '对话',
    'Submit Prompt (Alternate to Enter)': '发送提示词（备用快捷键）',
    'Enter always submits. This adds a second shortcut.': 'Enter 始终用于发送，此处可添加一个备用快捷键。',
    'Jump to Previous Prompt': '跳到上一条提示词', 'Jump to Next Prompt': '跳到下一条提示词',
    'Cancel Generation': '取消生成', 'Toggle Model Selector': '切换模型选择器',
    'Toggle Project Selector': '切换项目选择器', 'Toggle Environment Selector': '切换环境选择器',
    'Toggle Voice Recording': '切换语音录制', 'Mute Voice Mic': '将语音麦克风静音',
    'Mute Voice Speaker': '将语音扬声器静音', 'Find in Conversation': '在对话中查找',
    'Find in Pane': '在窗格中查找', 'Add to Chat/Quote': '添加到聊天／引用',
    'Comment on Selection': '评论所选内容', 'Side Question Selection': '针对所选内容提问',
    'Split Conversation Horizontally': '水平拆分对话', 'Split Conversation Vertically': '垂直拆分对话',
    'Layout Controls': '布局控制', 'Toggle Side Panel': '切换侧面板',
    'Toggle Maximize Side Panel': '切换侧面板最大化', 'Toggle Overview Panel': '切换概览面板',
    'Split Terminal': '拆分终端', 'New Terminal Tab': '新建终端标签页',
    'Terminal: Add to Chat': '终端：添加到聊天', 'Terminal: Select All': '终端：全选',
    'Select Previous Conversation': '选择上一个对话', 'Select Next Conversation': '选择下一个对话',
    'Select Previous Tab': '选择上一个标签页', 'Select Next Tab': '选择下一个标签页',
    'Toggle Left Sidebar': '切换左侧栏', 'Toggle Right Sidebar': '切换右侧栏',
    'Open New Conversation': '打开新对话', 'Open Conversation Search': '打开对话搜索',
    'Toggle Fullscreen': '切换全屏', 'Add shortcut': '添加快捷键',
    'Remove shortcut': '移除快捷键', 'Edit shortcut': '编辑快捷键',
    'Action': '操作', 'Shortcut': '快捷键', 'Command': '命令',
    'Reset all shortcuts': '重置所有快捷键', 'Record shortcut': '录制快捷键',
    'Press a key combination': '按下组合键', 'Clear shortcut': '清除快捷键',
    'Open Settings': '打开设置', 'Toggle Settings': '切换设置',
    'Focus Input': '聚焦输入框', 'Focus Chat Input': '聚焦聊天输入框',
    'Show Command Palette': '显示命令面板', 'Command Palette': '命令面板',
    'Previous Conversation': '上一个对话', 'Next Conversation': '下一个对话',
    'Toggle Browser': '切换浏览器', 'Toggle Terminal': '切换终端',
    'Configure model preferences and usage.': '设置模型偏好和用量。',
    'Manage your models and API keys.': '管理模型和 API 密钥。',
    'Model Settings': '模型设置', 'Default Model': '默认模型',
    'Models & Usage': '模型与用量',
    'Refresh quota and credits data': '刷新额度和点数',
    'Your plan:': '当前套餐：',
    'Gemini API Key': 'Gemini API 密钥', 'Gemini API key': 'Gemini API 密钥',
    'Enter API key': '输入 API 密钥', 'Enter API Key': '输入 API 密钥',
    'Gemini Models': 'Gemini 模型', 'Claude and GPT models': 'Claude 和 GPT 模型',
    'Weekly Limit Remaining': '每周剩余额度', 'Five Hour Limit Remaining': '每 5 小时剩余额度',
    '5-Hour Limit Remaining': '每 5 小时剩余额度', 'Daily Limit Remaining': '每日剩余额度',
    'Manage your model quota and credits.': '管理模型额度和 AI 点数。',
    'Plan': '套餐', 'Upgrade to AI Ultra': '升级到 AI Ultra',
    'You can upgrade to a Google AI Ultra plan to receive higher rate limits.': '升级到 Google AI Ultra 套餐可获得更高的调用上限。',
    'Model Credits': '模型点数', 'Enable AI credit overages': '允许额度用完后使用 AI 点数',
    "When toggled on, Antigravity will use your AI credits to fulfill model requests once you're out of model quota. Antigravity will always use your model quota first before using AI credits.": '开启后，模型额度用完时，Antigravity 会用 AI 点数继续处理请求。系统始终优先使用模型额度。',
    'See Activity': '查看活动', 'Get More AI Credits': '获取更多 AI 点数',
    'Choose the models Orchestrator uses. A larger, smarter orchestrator model with a faster, cheaper executor gives high quality for fewer tokens.': '选择协调和执行任务的模型。用更强的模型规划，再用更快、更省的模型执行，有助于在减少词元消耗的同时保持质量。',
    'Plans the work, makes design decisions, and reviews the result. Pick a top-tier model. You can also pick one per conversation from the Orchestrator row in the model menu.': '负责规划任务、做设计决策和审查结果。建议选能力较强的模型。也可以在模型菜单的「协调模型」一栏为单个对话另选模型。',
    'Carries out the plan: searches, edits, builds, and tests. Pick a faster, cheaper model.': '按计划执行搜索、编辑、构建和测试。建议选速度更快、费用更低的模型。',
    'your Google AI Studio key': '你的 Google AI Studio 密钥',
    'to use Gemini models at API pricing for chats on this computer.': '即可在本机对话中按 API 价格使用 Gemini 模型。',
    'Thinking Level': '思考程度', 'Thinking level': '思考程度',
    'Low': '低', 'Medium': '中', 'High': '高',
    'Credits': '点数', 'AI Credits': 'AI 点数',
    'AI credit overages': '超额使用 AI 点数', 'Remaining quota': '剩余额度',
    'Reset time': '重置时间', 'Usage': '使用量', 'Refresh quota': '刷新额度',
    'Add API Key': '添加 API 密钥', 'Bring your own API key': '使用自己的 API 密钥',
    'Manage browser settings.': '管理浏览器设置。',
    'Configure built-in browser, link opening, and browser subagent preferences.': '设置内置浏览器、链接打开方式和浏览器子智能体。',
    'Choose where links open by default when clicked.': '选择点击链接时默认在哪打开。',
    'Folder where files downloaded in the built-in browser are saved.': '内置浏览器下载文件的保存位置。',
    'Clear visited URLs and autocomplete suggestions from the built-in browser.': '清除内置浏览器访问过的网址和自动补全建议。',
    'Browser Subagent': '浏览器子智能体',
    'Configure allowed and denied URLs for the browser subagent. It runs in the built-in browser, so no separate browser install is needed.': '设置浏览器子智能体可以访问或禁止访问的网址。它在内置浏览器中运行，无需另装浏览器。',
    'External Browser': '外部浏览器', 'Change...': '更改…', 'Clear': '清除',
    'Configure the built-in browser.': '设置内置浏览器。',
    'Open links in': '打开链接的方式', 'Download location': '下载位置',
    'Browsing history': '浏览历史', 'Clear browsing history': '清除浏览历史',
    'Browser actuation rules': '浏览器操作规则',
    'Use system default': '使用系统默认', 'System browser': '系统浏览器',
    'Default browser': '默认浏览器', 'External browser': '外部浏览器',
    'Built-in Browser': '内置浏览器', 'Built-in browser': '内置浏览器',
    'Browser history': '浏览历史', 'Browser Settings': '浏览器设置',
    'Environment Variables': '环境变量', 'Environment variables': '环境变量',
    'Configure global network secrets and environment variables for your remote environments.': '配置远程环境共用的网络密钥和环境变量。',
    'Network secrets': '网络密钥',
    'Never exposed inside your environment. Injected by the proxy only on requests to allowed hosts.': '密钥不会暴露给运行环境。只有向允许的主机发出请求时，代理才会附加这些密钥。',
    'No global network secrets saved yet.': '尚未保存全局网络密钥。',
    'Available directly inside your environment. Code running in the environment can read these values.': '这些变量在运行环境中直接可用，其中运行的代码可以读取变量值。',
    'No global environment variables saved yet.': '尚未保存全局环境变量。',
    'Add network secret': '添加网络密钥', 'Add environment variable': '添加环境变量',
    'Add variable': '添加变量', 'Variable name': '变量名',
    'Name': '名称', 'Value': '值', 'Description': '说明', 'Path': '路径',
    'Project settings': '项目设置', 'Folders': '文件夹',
    'Manage project folders and settings.': '管理项目文件夹和设置。',
    'No folders added yet.': '尚未添加文件夹。', 'Rename project': '重命名项目',
    'Danger Zone': '危险操作', 'Delete project': '删除项目', 'Delete Project': '删除项目',
    'Permanently delete': '永久删除',
    'This action cannot be undone.': '此操作无法撤销。',
    'Guidance for writing, reviewing, or configuring Cloudflare Workers and applications deployed to Workers.': '用于编写、审查或配置 Cloudflare Workers 及部署在 Workers 上的应用。',
    'Plugin:': '插件：',
    'Add Folder': '添加文件夹', 'Remove Folder': '移除文件夹',
    'Local': '本机', 'Remote host': '远程主机', 'Auto-detect': '自动检测',
    'Workspace folders': '工作区文件夹', 'Project permissions': '项目权限',
    'Apply': '应用', 'Delete': '删除', 'Manage': '管理', 'Configure': '配置',
    'Allow': '允许', 'Ask': '询问', 'Deny': '拒绝',
    'On': '开启', 'Off': '关闭', 'Open folder': '打开文件夹',
    'Privacy': '隐私', 'Telemetry': '遥测', 'Security': '安全',
    'Build, debug, or review Cloudflare Agents SDK applications using the agents package.': '使用 agents 软件包构建、调试或审查 Cloudflare Agents SDK 应用。',
    'Comprehensive guide and reference for the Antigravity Customization System.': 'Antigravity 自定义系统的完整指南和参考资料。'
  }));

  const skillDescriptions = new Map(typeof agZhSkillCatalog === 'undefined' ? [] : agZhSkillCatalog);
  function skillSummary(key) {
    if (skillDescriptions.has(key)) return skillDescriptions.get(key);
    if (!/(?:\.\.\.|…)$/.test(key) || key.length < 100) return;
    const prefix = key.replace(/(?:\.\.\.|…)$/, '').trimEnd();
    let result;
    for (const [source, translated] of skillDescriptions) {
      if (!source.startsWith(prefix)) continue;
      if (result && result !== translated) return;
      result = translated;
    }
    return result;
  }

  const durationUnits = new Map([
    ['week', '周'], ['day', '天'], ['hour', '小时'], ['minute', '分钟'], ['second', '秒'],
  ]);
  function quotaDescription(key) {
    const info = /^You have used (some|all) of your (weekly|daily|5-hour) limit[,.;] it will fully refresh in (.+)\.$/i.exec(key);
    if (!info) return;
    const parts = info[3].replace(/,\s+and\s+/i, ', ').split(/,\s*|\s+and\s+/i);
    const duration = parts.map(part => {
      const unit = /^(\d+)\s+(weeks?|days?|hours?|minutes?|seconds?)$/i.exec(part);
      return unit ? unit[1] + ' ' + durationUnits.get(unit[2].toLowerCase().replace(/s$/, '')) : null;
    });
    if (duration.some(part => part === null)) return;
    const limit = { weekly: '每周', daily: '每日', '5-hour': ' 5 小时' }[info[2].toLowerCase()];
    return '已使用' + (info[1].toLowerCase() === 'all' ? '全部' : '部分') + limit +
      '额度，将在 ' + duration.join(' ') + '后全部恢复。';
  }

  const marketplace = new Map(Object.entries({
    'Customizations': '自定义', 'Marketplace': '插件市场', 'Installed': '已安装',
    'Search customizations...': '搜索自定义项…', 'Search customizations…': '搜索自定义项…',
    'Search customizations': '搜索自定义项', 'Featured': '精选',
    'Add': '添加', 'Details': '详情', 'Filter': '筛选', 'Filters': '筛选条件',
    'Clear filters': '清除筛选', 'All categories': '全部分类',
    'No results found': '没有找到结果', 'No customizations found': '没有找到自定义项',
    'Build with Google': '使用 Google 工具开发',
    "Build on Google's developer platforms, including Android, Chrome, Gemini, and Google Cloud.": '使用 Android、Chrome、Gemini 和 Google Cloud 等 Google 开发平台构建应用。',
    'Connect to Google Workspace, including Docs, Sheets, Slides, Drive, Calendar, and Gmail.': '连接 Google Workspace，包括文档、表格、幻灯片、云端硬盘、日历和 Gmail。',
    'Search, upload, download, and share files.': '搜索、上传、下载和分享文件。',
    'Read, draft, and edit docs.': '阅读、起草和编辑文档。',
    'Read, write, and format spreadsheets.': '读取、编辑和设置电子表格的格式。',
    'Read, edit, and export presentations.': '阅读、编辑和导出演示文稿。',
    'Check availability, schedule events, and RSVP.': '查看空闲时间、安排活动和回复邀请。',
  }));
  function marketplaceText(key) {
    const conflict = /^Another plugin is already installed in the folder ["“]([^"”]+)["”]\. Uninstall it first, then install ["“]([^"”]+)["”] again\.$/.exec(key);
    if (conflict) return '文件夹「' + conflict[1] + '」中已安装另一个插件。请先卸载该插件，再安装「' + conflict[2] + '」。';
    if (key.startsWith('Connect Antigravity to your Notion workspace with the Notion MCP server, plus skills for research, documentation, meeting prep, specs, trackers'))
      return '将 Antigravity 连接到 Notion 工作区，可使用 Notion MCP 服务及研究、文档、会议准备、编写规格和跟踪进度等技能。';
    if (key.startsWith("Accept payments and grow your business. Stripe's official MCP server enables AI agents to manage"))
      return '通过 Stripe 收款。Stripe 官方 MCP 服务可让 AI 智能体管理客户、商品、价格和付款链接等。';
    return marketplace.get(key) || skillSummary(key);
  }

  const permissions = new Map(Object.entries({
    'Local Permissions': '本机权限', 'Remote Permissions': '远程权限',
    'Request Review': '请求审核', 'Turbo': '极速', 'Auto': '自动',
    'From settings': '来自设置',
    'Every command requires approval.': '每条命令都需要批准后才能运行。',
    'Run all commands without restrictions.': '不受限制地运行所有命令。',
    "Auto needs the terminal sandbox, which isn't available on this host.": '自动模式需要终端沙箱，本机目前不支持。',
  }));
  const permissionControl = '[aria-label="智能体权限预设"],[aria-label^="智能体权限预设，当前："],[aria-label="Agent permissions preset selector"],[aria-label^="Agent permissions preset selector, current:"]';
  const popup = '[role="dialog"],[role="listbox"],[role="menu"],[data-popup-open], [data-state="open"]';
  const userContent = 'article,[data-message-id],[data-testid*="message"]';
  const greetings = [
    { start: 'Welcome back', join: ', ', tail: '. Where should we pick up?', zh: '欢迎回来', next: '我们从哪里继续？' },
    { start: 'Good to see you', join: ', ', tail: ". What's next?", zh: '很高兴见到你', next: '接下来做什么？' },
    { start: 'Hey', join: ' ', tail: ', what should we build today?', zh: '你好', next: '今天想做什么？' },
  ];
  const contextualControls = new Map([
    ['Where the agent runs', ['智能体运行位置', 'This Computer']],
    ['Select project', ['选择项目', 'No Project']],
    ['Select model', ['选择模型']],
  ]);
  function greetingSpec(text) {
    const key = text.trim();
    return greetings.find(({ start, join, tail, zh }) =>
      (key.startsWith(start + join) || key === start + tail || key.startsWith(zh + '，')) &&
      key.endsWith(tail));
  }
  function displayText(source, inSettings, inPermissions, greeting, inMarketplace) {
    const raw = source.trim();
    const key = raw.replace(/\s+/g, ' ');
    if (greeting) {
      const { start, join, tail, zh, next } = greeting;
      const prefix = start + join;
      let value = source;
      if (raw === start + tail) value = source.replace(raw, () => zh + '。' + next);
      else if (raw === prefix.trimEnd()) return zh + '，';
      else if (raw.startsWith(prefix)) value = source.replace(prefix, () => zh + '，');
      const trimmed = value.trimEnd();
      if (trimmed.endsWith(tail))
        return trimmed.slice(0, -tail.length) + '。' + next + value.slice(trimmed.length);
      if (value !== source) return value;
    }
    if (inPermissions) {
      const preset = /^Agent permissions preset selector(?:, current: (.+))?$/.exec(key);
      if (preset) return '智能体权限预设' + (preset[1] ? '，当前：' + (permissions.get(preset[1]) || preset[1]) : '');
      if (permissions.has(key)) return source.replace(raw, () => permissions.get(key));
    }
    const market = inMarketplace && marketplaceText(key);
    return market ? source.replace(raw, () => market) : translate(source, inSettings);
  }

  function translate(source, inSettings = false) {
    const raw = source.trim();
    const key = raw.replace(/\s+/g, ' ');
    let value = (inSettings && settings.get(key)) || chrome.get(key);
    if (!value) {
      const match = /^(.+?), current: (.+)$/.exec(raw);
      const selector = match && contextualControls.get(match[1]);
      if (selector) value = selector[0] + '，当前：' + (match[2] === selector[1] ? chrome.get(match[2]) : match[2]);
    }
    if (!value) {
      const count = /^Show ([\d,]+) More$/i.exec(key);
      if (count) value = '再显示 ' + count[1] + ' 项';
      const version = /^Version (\d+\.\d+\.\d+(?:[.-][\w.-]+)?)$/.exec(key);
      if (version) value = '版本 ' + version[1];
      const shortcut = /^(.+?)(\s*)((?:(?:Ctrl|Alt|Shift|Cmd|Win)\s*\+\s*)+[\w\[\]↑↓←→/,.;='-]+)$/.exec(raw);
      if (shortcut) {
        const label = (inSettings && settings.get(shortcut[1])) || chrome.get(shortcut[1]);
        if (label) value = label + shortcut[2] + shortcut[3];
      }
    }
    if (!value && inSettings) {
      const shortcutControl = /^(Shortcut|Remove shortcut) (\S+) for (.+)$/.exec(key);
      if (shortcutControl) {
        const [, action, chord, name] = shortcutControl;
        const label = settings.get(name) || chrome.get(name);
        if (label) value = action === 'Shortcut' ? label + '的快捷键：' + chord :
          '移除「' + label + '」的快捷键 ' + chord;
      }
      const addShortcut = /^Add shortcut for (.+)$/.exec(key);
      if (addShortcut) {
        const label = settings.get(addShortcut[1]) || chrome.get(addShortcut[1]);
        if (label) value = '为「' + label + '」添加快捷键';
      }
    }
    if (!value && inSettings) {
      const details = /^(Show|Hide) ([\d,]+) breakdowns?$/i.exec(key);
      const share = /^\(([\d,]+) tokens?\) (\d+(?:\.\d+)?%)$/.exec(key);
      const budget = /^([\d,]+)\s*\/\s*([\d,]+) tokens? \((\d+(?:\.\d+)?%)\)$/.exec(key);
      const plan = /^Your plan:\s*(.+)$/.exec(key);
      const credits = /^Available AI credits:\s*([\d,.]+)$/.exec(key);
      const plugin = /^Plugin:\s*([\w.-]+)$/.exec(key);
      const deleteProject = /^Permanently delete (.+)\.$/.exec(key);
      const feedbackAccount = /^Send feedback as ([^\s@]+@[^\s@]+)$/.exec(key);
      if (details) value = (details[1].toLowerCase() === 'show' ? '查看 ' : '收起 ') + details[2] + ' 项明细';
      else if (share) value = '（' + share[1] + ' 个词元）' + share[2];
      else if (budget) value = budget[1] + ' / ' + budget[2] + ' 个词元（' + budget[3] + '）';
      else if (plan) value = '当前套餐：' + plan[1];
      else if (credits) value = '可用 AI 点数：' + credits[1];
      else if (plugin) value = '插件：' + plugin[1];
      else if (deleteProject) value = '永久删除「' + deleteProject[1] + '」。';
      else if (feedbackAccount) value = '以 ' + feedbackAccount[1] + ' 的身份发送反馈';
      else if (key === 'Send feedback as') value = '发送反馈所用账号：';
      else if (/^Please describe the issue in detail\..+Some helpful information includes:$/.test(key))
        value = '请详细描述问题。信息越具体，团队就越能快速处理。建议提供以下信息：';
      else if (key.length <= 280 && key.startsWith('# Science Visualization Priority Rules For any science visualization task, **prefer the interactive sidecar viewers**'))
        value = '科研可视化优先规则：处理科研可视化任务时，优先使用交互式侧栏查看器。';
      else if (/^\([\d,]+ tokens?\)$/.test(key)) value = key.replace('(', '（').replace(/ tokens?\)$/, ' 个词元）');
      else if (/^tokens? \(\d+(?:\.\d+)?%\)$/.test(key)) value = key.replace(/^tokens? \(/, '个词元（').replace(/\)$/, '）');
      else if (/^tokens?\s*\($/.test(key)) value = '个词元（';
      else if (/^tokens?\)$/.test(key)) value = '个词元）';
      else if (/^tokens?$/.test(key)) value = '个词元';
      else if (/^\d[\d,]* tokens?$/.test(key)) value = key.replace(/ tokens?$/, ' 个词元');
      else value = quotaDescription(key) || skillSummary(key);
    }
    return value ? source.replace(raw, () => value) : source;
  }

  function isLocalHub(href, isTop) {
    if (!isTop) return false;
    try {
      const { protocol, hostname, port } = new URL(href);
      return protocol === 'https:' && ['127.0.0.1', 'localhost'].includes(hostname) && Number(port) > 1024;
    } catch { return false; }
  }

  if (typeof window === 'undefined' || typeof document === 'undefined') {
    if (typeof module !== 'undefined') module.exports = { translate, isLocalHub };
    return;
  }
  if (typeof isRemoteWindow === 'undefined' || isRemoteWindow ||
      !isLocalHub(window.location.href, window.top === window)) return;

  const controls = 'button,[role="button"],[role="menuitem"],[role="menuitemcheckbox"],[role="menuitemradio"],[role="option"],[role="tab"],[role="radio"],[role="switch"],[role="slider"],[role="checkbox"],[role="combobox"]';
  const labels = 'a,label,legend,[role="heading"],h1,h2,h3,h4,p,span,div,li,dt,dd,small,strong,summary,em,b';
  const menu = '[role="menubar"],[role="menu"]';
  const excluded = 'script,style,pre,code,input,textarea,select,iframe,webview,[contenteditable="true"],[role="log"]';
  const dialog = '[role="dialog"],[role="alertdialog"],dialog,[aria-modal="true"]';
  const attrs = ['aria-label', 'aria-description', 'aria-placeholder', 'title', 'placeholder', 'data-placeholder'];
  const projectTitle = 'h1,h2,h3,[role="heading"],button,[role="button"],[role="tab"]';
  const observed = new Set();
  function settingsRoot() {
    const search = document.querySelector('[placeholder="Search settings"],[placeholder="搜索设置"],[aria-label="Search settings"],[aria-label="搜索设置"]');
    if (search?.closest(dialog)) return search.closest(dialog);
    return [...document.querySelectorAll(dialog)].find(el =>
      ['Settings', '设置'].includes(el.getAttribute('aria-label')) ||
      (new URLSearchParams(location.search).get('settingsOpen') === 'true' &&
        [...el.querySelectorAll('button,[role="button"]')].some(b =>
          ['General', '常规', 'Appearance', '外观'].includes(b.textContent.trim()))));
  }
  function chromeControl(el) {
    const control = el.closest(controls + ',a');
    if (el.closest(menu) && (control || el.matches(labels))) return true;
    if (!control) return Boolean(el.closest('nav,[role="navigation"]')) &&
      el.matches('h1,h2,h3,h4,[role="heading"]') && chrome.has(el.textContent.trim());
    if (el.closest('nav,[role="navigation"],header,aside')) return true;
    if (control.matches('a') && control.getAttribute('href') !== '/') return false;
    return !control.closest(userContent) && (translate(control.textContent) !== control.textContent ||
      ['aria-label', 'aria-description', 'title'].some(attr => {
        const label = control.getAttribute(attr);
        return label !== null && translate(label) !== label;
      }));
  }
  const composerPrompt = 'Ask anything, @ to mention, / for actions';
  const overlay = '[aria-hidden="true"],[data-placeholder],[class*="placeholder"],[class*="Placeholder"]';
  const promptText = 'div,span,p,[contenteditable="false"]';
  const tip = '[role="tooltip"]';
  const referencedLabels = '[aria-labelledby],[aria-describedby]';
  function localizeControlReferences(control) {
    if (!control.matches(controls + ',a') || control.closest(userContent + ',' + excluded + ',a[href^="/c/"]')) return;
    for (const attr of ['aria-labelledby', 'aria-describedby']) {
      for (const id of (control.getAttribute(attr) || '').split(/\s+/).filter(Boolean)) {
        const label = document.getElementById(id);
        if (!label || label.childNodes.length !== 1 || label.firstChild.nodeType !== Node.TEXT_NODE ||
          label.closest(userContent + ',' + excluded + ',a[href^="/c/"]')) continue;
        const original = label.firstChild.nodeValue;
        const translated = translate(original);
        if (translated !== original) label.firstChild.nodeValue = translated;
      }
    }
  }
  function update(el, root, permissionPopups, onHome, marketRoot) {
    const outsideUserContent = !el.closest(userContent + ',a[href^="/c/"]');
    const mainHeading = onHome && outsideUserContent && el.closest('main h1,main h2,main [role="heading"],h1,h2,[role="heading"]');
    const greeting = mainHeading && greetingSpec(mainHeading.textContent);
    const permissionPopup = outsideUserContent && permissionPopups.some(item => item.contains(el));
    const inPermissions = Boolean(outsideUserContent && (permissionPopup || el.closest(permissionControl)));
    const safePlaceholder = outsideUserContent && !el.closest('iframe,webview') &&
      el.matches('[contenteditable="true"],[contenteditable="true"] [data-placeholder],textarea,input');
    const inSettings = Boolean(root?.contains(el));
    const inMarketplace = Boolean(marketRoot?.contains(el) && !inSettings &&
      !el.closest('[data-message-id],[data-testid*="message"],nav,aside'));
    const isTooltip = outsideUserContent && Boolean(el.closest(tip));
    const editable = el.closest('[contenteditable]');
    const isComposerOverlay = outsideUserContent &&
      (!editable || editable.getAttribute('contenteditable') === 'false') &&
      (el.matches(overlay) || (onHome && el.matches(promptText))) &&
      el.childNodes.length === 1 && el.firstChild.nodeType === Node.TEXT_NODE &&
      el.textContent.trim().replace(/\s+/g, ' ') === composerPrompt;
    const settingsPopup = Boolean(root && !inSettings && el.closest('[role="listbox"],[role="menu"],[role="tooltip"]'));
    if (el.closest(excluded) && !safePlaceholder && !isComposerOverlay && !(inSettings && el.matches('input,textarea'))) return;
    if (outsideUserContent && el.matches(referencedLabels)) localizeControlReferences(el);
    const chromeRegion = outsideUserContent && el.matches('[aria-label="Announcements and tips"],[role="listbox"][aria-label="Typeahead menu"]');
    if (inSettings || settingsPopup || inPermissions || inMarketplace || isTooltip ||
      outsideUserContent && chromeControl(el) || chromeRegion) {
      for (const attr of attrs) {
        const before = el.getAttribute(attr);
        if (before === null) continue;
        const after = displayText(before, inSettings || settingsPopup, inPermissions, false, inMarketplace);
        if (before !== after) el.setAttribute(attr, after);
      }
    } else if (safePlaceholder) {
      for (const attr of ['data-placeholder', 'aria-placeholder', 'placeholder', 'aria-label']) {
        const before = el.getAttribute(attr);
        if (before != null && (attr === 'aria-label' ? before === 'Message input' : chrome.has(before.trim())))
          el.setAttribute(attr, translate(before));
      }
    }
    if ((!outsideUserContent && !inMarketplace) || (!isComposerOverlay && el.closest(excluded)) ||
      !(greeting || isComposerOverlay || ((inSettings || settingsPopup || inPermissions || inMarketplace || isTooltip) &&
        el.matches(labels + ',' + controls + ',' + tip + ',[role="alert"]')) || chromeControl(el))) return;
    if (el.closest('a[href^="/c/"]')) return;
    for (const child of el.childNodes) {
      if (child.nodeType !== Node.TEXT_NODE) continue;
      const before = child.nodeValue;
      const after = inSettings && before.trim() === 'CLI Project' &&
        el.closest(projectTitle)?.textContent.trim() === 'CLI Project'
        ? before.replace('CLI Project', 'CLI 项目')
        : displayText(before, inSettings || settingsPopup, inPermissions, greeting, inMarketplace);
      if (before !== after) child.nodeValue = after;
    }
  }
  let queued = false;
  let knownRoot = null;
  function render() {
    queued = false;
    if (!isLocalHub(window.location.href, window.top === window)) return;
    const root = settingsRoot();
    const pathname = new URL(window.location.href).pathname;
    const onHome = pathname === '/';
    const marketRoot = /^\/customizations(?:\/|$)/.test(pathname) ?
      document.querySelector('main,[role="main"]') || document.body : null;
    const permissionPopups = [...document.querySelectorAll(popup)].filter(el => {
      const content = el.textContent;
      return content.length < 2000 &&
        /Local Permissions|Remote Permissions|本机权限|远程权限/.test(content) &&
        /Every command requires approval|Run all commands without restrictions|每条命令都需要批准|不受限制地运行所有命令/.test(content);
    });
    if (root && root !== knownRoot) observed.add(root);
    knownRoot = root || null;
    for (const el of observed) {
      if (!el.isConnected) continue;
      update(el, root, permissionPopups, onHome, marketRoot);
      for (const child of el.querySelectorAll(root?.contains(el) || el.closest(menu) || permissionPopups.some(item => item.contains(el))
        || marketRoot?.contains(el) || el.closest(tip)
        ? labels + ',' + controls + ',input,textarea,[aria-label],[role="alert"]' :
        controls + ',a,[aria-label],[role="tooltip"],[data-placeholder],[aria-placeholder],textarea,[contenteditable="true"],[role="menu"],[role="menubar"],h1,h2,[role="heading"],' + overlay)) {
        update(child, root, permissionPopups, onHome, marketRoot);
        if (!root?.contains(el) && (chromeControl(child) || child.matches(permissionControl) ||
          child.matches('h1,h2,[role="heading"]') && onHome || child.closest('[role="listbox"],[role="menu"],[role="tooltip"]')))
          for (const label of child.querySelectorAll('span,div')) update(label, root, permissionPopups, onHome, marketRoot);
      }
      if (onHome && !root?.contains(el) && !el.closest(userContent)) {
        const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
        while (walker.nextNode()) {
          const text = walker.currentNode;
          if (text.nodeValue.trim() === composerPrompt && text.parentElement) {
            update(text.parentElement, root, permissionPopups, onHome, marketRoot);
          }
        }
      }
    }
    for (const item of permissionPopups) {
      update(item, root, permissionPopups, onHome, marketRoot);
      for (const child of item.querySelectorAll(labels + ',' + controls)) update(child, root, permissionPopups, onHome, marketRoot);
    }
    if (marketRoot && observed.has(document.body) && marketRoot !== document.body)
      for (const child of marketRoot.querySelectorAll(labels + ',' + controls + ',input,[role="alert"]'))
        update(child, root, permissionPopups, onHome, marketRoot);
    observed.clear();
  }
  function queue(node) {
    if (node?.nodeType === Node.ELEMENT_NODE) observed.add(node);
    if (node?.id && !node.closest(userContent + ',' + excluded) && chrome.has(node.textContent.trim())) {
      for (const control of document.querySelectorAll(referencedLabels)) {
        if (['aria-labelledby', 'aria-describedby'].some(attr =>
          (control.getAttribute(attr) || '').split(/\s+/).includes(node.id))) observed.add(control);
      }
    }
    if (!queued) { queued = true; window.requestAnimationFrame(render); }
  }
  function install() {
    if (!document.body) return;
    queue(document.body);
    new MutationObserver(records => {
      for (const r of records) {
        if (r.type === 'childList') for (const node of r.addedNodes) queue(node);
        queue(r.target.nodeType === Node.TEXT_NODE ? r.target.parentElement : r.target);
        const search = document.activeElement;
        if (search?.matches('[placeholder="Search settings"],[placeholder="搜索设置"]')) queue(search.closest(dialog));
      }
    }).observe(document.body, { childList: true, subtree: true, characterData: true,
      attributes: true, attributeFilter: [...attrs, 'aria-labelledby', 'aria-describedby'] });
    document.addEventListener('focusin', e => queue(e.target.closest?.(dialog)), true);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', install, { once: true });
  else install();
})();
