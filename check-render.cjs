'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { pathToFileURL } = require('node:url');
const { buildSkillCatalog } = require('./skill-catalog.cjs');

const chrome = process.argv[2];
assert(chrome && fs.existsSync(chrome), 'Pass a Chromium executable path');
const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'antigravity-zh-render-'));
const source = fs.readFileSync(path.join(__dirname, 'localize.cjs'), 'utf8');
const catalog = buildSkillCatalog(fs.readFileSync(path.join(__dirname, 'app.original-2.38.0.asar')), os.homedir());
const summary = require('./skill-summaries.zh-CN.json')['agy-customizations'];
const pluginSummaries = require('./plugin-summaries.zh-CN.json');
assert.deepEqual(catalog.missingPlugins, []);
assert.deepEqual(catalog.plugins, Object.keys(pluginSummaries).sort());
const entry = catalog.entries.find(([english, chinese]) => english.startsWith('Comprehensive guide and reference') && chinese === summary);
assert(entry, 'Local Antigravity customization skill not found');
const escape = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pluginCards = catalog.plugins.map(id => {
  const description = catalog.entries.find(([, zh]) => zh === pluginSummaries[id]);
  assert(description, 'Missing plugin summary: ' + id);
  return '<section><h3>' + id + '</h3><p>' + escape(description[0]) +
    '</p><button role="switch" aria-checked="true" data-plugin="' + id + '"></button></section>';
}).join('');
const fixture = path.join(temp, 'index.html');
const market = path.join(temp, 'market.html');
const scriptFor = route => '<script>const localWindow = {location:{href:"https://127.0.0.1:53123/' + route + '"},requestAnimationFrame:cb=>setTimeout(cb,0)};' +
  'localWindow.top=localWindow; (function(window, isRemoteWindow){\nconst agZhSkillCatalog = ' +
  JSON.stringify(catalog.entries).replace(/</g, '\\u003c') + ';\n' + source + '\n})(localWindow,false);</script>';
fs.writeFileSync(market, '<!doctype html><meta charset="utf-8"><body>' +
  '<main id="market"><h1>Customizations</h1><button role="tab" aria-selected="true">Marketplace</button><input placeholder="Search customizations..." value="draft query"><div role="alert">Another plugin is already installed in the folder "chrome-devtools-plugin". Uninstall it first, then install "Chrome DevTools" again.</div><article><p>Featured</p><h2>Notion</h2><p>Connect Antigravity to your Notion workspace with the Notion MCP server, plus skills for research, documentation, meeting prep, specs, trackers,...</p><button data-action="install">Add</button><button>Details</button></article><h2>Google Workspace</h2><p>Connect to Google Workspace, including Docs, Sheets, Slides, Drive, Calendar, and Gmail.</p><p>Search, upload, download, and share files.</p><h2>Build with Google</h2></main>' +
  '<article data-message-id="example"><p>Featured</p></article>' + scriptFor('customizations'));
fs.writeFileSync(fixture, '<!doctype html><meta charset="utf-8"><body>' +
  '<div role="dialog" aria-label="Settings"><input placeholder="Search settings">' +
  '<h2>Models &amp; Usage</h2><p id="description">Add <a href="https://aistudio.google.com/apikey">your Google AI Studio key</a> to use Gemini models at API pricing for chats on this computer.</p>' +
  '<p>Available AI credits: 0</p><p>Plugin: cloudflare</p><h3>agents-sdk</h3>' +
  '<input type="password" placeholder="Enter API key" value="fixture-only" aria-label="Gemini API key">' +
  '<p>Weekly Limit Remaining</p><p>You have used some of your weekly limit, it will fully refresh in 2 days, 13 hours.</p>' +
  '<p>Five Hour Limit Remaining</p><p>You have used some of your 5-hour limit, it will fully refresh in 2 hours, 47 minutes.</p>' +
  '<h3>agy-customizations</h3><p>' + escape(entry[0]) + '</p><p>Manage project folders and settings.</p>' +
  pluginCards +
  '<p><span>17,911 / 20,000</span><span> tokens (89.6%)</span></p>' +
  '<h3>Danger Zone</h3><p>Permanently delete CLI Project.</p><button data-action="delete">Delete project</button>' +
  '<h2><span>CLI Project</span><button aria-label="Rename project"></button></h2>' +
  '<p>Permanently delete <strong>CLI Project</strong>.</p>' +
  '<p>Automatic check for updates</p><p>Automatically prompt you to restart the app when a new update is available. When disabled, you can check for updates manually from the app menu.</p>' +
  '<button role="switch" aria-checked="true" data-setting="updates"></button><button>Code Preview</button>' +
  '<h3>AGENTS.md</h3><p># Science Visualization Priority Rules For any science visualization task, **prefer the interactive sidecar viewers** (...</p>' +
  '<p><span>Plugin: </span><span>mass-spectrometry</span></p>' +
  '<form action="/feedback"><fieldset><legend>Feedback Type</legend><label><input type="radio" name="type" value="bug" checked>Bug Report</label></fieldset>' +
  '<label for="feedback-body">Description</label><textarea id="feedback-body" name="body" placeholder="Describe the bug you encountered...">Fixture draft</textarea>' +
  '<label><input type="checkbox" name="logs" checked>Attach Antigravity server logs</label><button type="submit" disabled>Submit</button>' +
  '<p>Visit <a href="https://example.invalid/legal">Legal Help</a> to ask for content changes for legal reasons.</p></form>' +
  '<p>99%</p><section><h2>Layout Controls</h2><p>Toggle Side Panel</p><kbd>Ctrl + Shift + B</kbd></section></div>' +
  '<article data-message-id="example"><p>Models &amp; Usage</p><h2>CLI Project</h2><p>' + escape(entry[0]) + '</p></article>' +
  '<main><h1>Welcome back, <span>Example User</span>. Where should we pick up?</h1>' +
  '<button>This Computer</button><button>No Project</button>' +
  '<button aria-label="Agent permissions preset selector, current: Turbo"><span>Turbo</span></button>' +
  '<button aria-label="Start Voice mode" aria-pressed="false" title="Start Voice mode"><svg></svg></button>' +
  '<button aria-labelledby="voice-label" aria-pressed="false"><svg></svg></button><span id="voice-label" hidden>Start Voice mode</span>' +
  '<div contenteditable="true" data-placeholder="Ask anything, @ to mention, / for actions">Existing draft</div>' +
  '<div aria-hidden="true">Ask anything, @ to mention, / for actions</div>' +
  '<textarea aria-placeholder="Ask anything, @ to mention, / for actions"></textarea>' +
  '<div contenteditable="true"><p data-placeholder="Ask anything, @ to mention, / for actions">Ask anything, @ to mention, / for actions</p></div></main>' +
  '<article data-message-id="home-example"><p>Welcome back, Example User. Where should we pick up?</p><button>No Project</button></article>' +
  scriptFor('') + '<script>' +
  'setTimeout(()=>{ const menu=document.createElement("section");menu.setAttribute("role","menu");' +
  'menu.innerHTML=\'<div role="menuitem"><span>New Conversation</span><kbd>Ctrl+N</kbd></div><div role="menuitem">Create Project</div><div role="menuitem"><span>Command Palette</span><kbd>Ctrl+Shift+P</kbd></div>\';' +
  'document.body.appendChild(menu); const popup=document.createElement("section");popup.setAttribute("role","listbox");' +
  'popup.innerHTML=\'<div role="option" aria-selected="true"><div>Turbo</div><div>Run all commands without restrictions.</div></div><div role="option" aria-selected="false"><div>Request Review</div><div>Every command requires approval.</div></div>\';' +
  'document.body.appendChild(popup); const homeMenu=document.createElement("section");homeMenu.setAttribute("data-state","open");' +
  'homeMenu.innerHTML=\'<p>Local Permissions</p><button aria-pressed="false"><span>Request Review</span><span>Every command requires approval.</span></button><button aria-pressed="true"><span>Turbo</span><span>From settings</span><span>Run all commands without restrictions.</span></button><p>Auto needs the terminal sandbox, which isn&#39;t available on this host.</p>\';' +
  'document.body.appendChild(homeMenu); const tooltip=document.createElement("section");tooltip.setAttribute("role","tooltip");' +
  'tooltip.innerHTML=\'<span>Select Model</span><kbd>Ctrl+/</kbd>\';document.body.appendChild(tooltip);' +
  'const voice=document.createElement("section"); voice.setAttribute("role","tooltip"); voice.textContent="Start Voice mode"; document.body.appendChild(voice);}, 10);</script>');

function render(file, profile) {
const result = spawnSync(chrome, ['--headless', '--disable-gpu', '--no-first-run',
  '--disable-background-networking', '--user-data-dir=' + path.join(temp, profile),
  '--virtual-time-budget=2000', '--dump-dom', pathToFileURL(file).href], {
  encoding: 'utf8', windowsHide: true, timeout: 22000,
});
assert.equal(result.status, 0, String(result.error || result.stderr).slice(-2000));
return result.stdout.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
}
const body = render(fixture, 'profile') + render(market, 'market-profile');
for (const fragment of [
  '<span>新建对话</span><kbd>Ctrl+N</kbd>',
  '>创建项目</div>',
  '<span>命令面板</span><kbd>Ctrl+Shift+P</kbd>',
  '<h2>模型与用量</h2>',
  '<a href="https://aistudio.google.com/apikey">你的 Google AI Studio 密钥</a>',
  '即可在本机对话中按 API 价格使用 Gemini 模型。',
  '<p>可用 AI 点数：0</p>', '<p>插件：cloudflare</p>', '<h3>agents-sdk</h3>',
  '<input type="password" placeholder="输入 API 密钥" value="fixture-only" aria-label="Gemini API 密钥">',
  '<p>每周剩余额度</p><p>已使用部分每周额度，将在 2 天 13 小时后全部恢复。</p>',
  '<p>每 5 小时剩余额度</p><p>已使用部分 5 小时额度，将在 2 小时 47 分钟后全部恢复。</p>',
  '<p>99%</p><section><h2>布局控制</h2><p>切换侧面板</p><kbd>Ctrl + Shift + B</kbd></section>',
  '<h3>agy-customizations</h3><p>' + summary + '</p>',
  '<p>管理项目文件夹和设置。</p>',
  '<p><span>17,911 / 20,000</span><span> 个词元（89.6%）</span></p>',
  '<h3>危险操作</h3><p>永久删除「CLI Project」。</p><button data-action="delete">删除项目</button>',
  '<h2><span>CLI 项目</span><button aria-label="重命名项目"></button></h2>',
  '<p>永久删除 <strong>CLI Project</strong>.</p>',
  '<p>自动检查更新</p><p>有新版本时自动提示重启应用。关闭后，仍可在应用菜单中手动检查更新。</p>',
  '<button role="switch" aria-checked="true" data-setting="updates"></button><button>代码预览</button>',
  '<div role="option" aria-selected="true"><div>极速</div><div>不受限制地运行所有命令。</div></div>',
  '<div role="option" aria-selected="false"><div>请求审核</div><div>每条命令都需要批准后才能运行。</div></div>',
  '<h3>AGENTS.md</h3><p>科研可视化优先规则：处理科研可视化任务时，优先使用交互式侧栏查看器。</p>',
  ...catalog.plugins.map(id => '<h3>' + id + '</h3><p>' + escape(pluginSummaries[id]) +
    '</p><button role="switch" aria-checked="true" data-plugin="' + id + '"></button>'),
  '<p><span>插件： </span><span>mass-spectrometry</span></p>',
  '<form action="/feedback"><fieldset><legend>反馈类型</legend><label><input type="radio" name="type" value="bug" checked="">问题报告</label></fieldset>',
  '<textarea id="feedback-body" name="body" placeholder="请描述你遇到的问题…">Fixture draft</textarea>',
  '<label><input type="checkbox" name="logs" checked="">附加 Antigravity 服务日志</label><button type="submit" disabled="">提交</button>',
  '<a href="https://example.invalid/legal">法律帮助</a>',
  '<article data-message-id="example"><p>Models &amp; Usage</p><h2>CLI Project</h2><p>' + escape(entry[0]) + '</p></article>',
  '<h1>欢迎回来，<span>Example User</span>。我们从哪里继续？</h1>',
  '<button>本机</button><button>未选择项目</button>',
  '<button aria-label="智能体权限预设，当前：极速"><span>极速</span></button>',
  '<button aria-label="启动语音模式" aria-pressed="false" title="启动语音模式"><svg></svg></button>',
  '<button aria-labelledby="voice-label" aria-pressed="false"><svg></svg></button><span id="voice-label" hidden="">启动语音模式</span>',
  '<div contenteditable="true" data-placeholder="输入问题，@ 引用内容，/ 查看操作">Existing draft</div>',
  '<div aria-hidden="true">输入问题，@ 引用内容，/ 查看操作</div>',
  '<textarea aria-placeholder="输入问题，@ 引用内容，/ 查看操作"></textarea>',
  '<div contenteditable="true"><p data-placeholder="输入问题，@ 引用内容，/ 查看操作">Ask anything, @ to mention, / for actions</p></div>',
  '<section role="tooltip"><span>选择模型</span><kbd>Ctrl+/</kbd></section>',
  '<section role="tooltip">启动语音模式</section>',
  '<main id="market"><h1>自定义</h1><button role="tab" aria-selected="true">插件市场</button><input placeholder="搜索自定义项…" value="draft query">',
  '文件夹「chrome-devtools-plugin」中已安装另一个插件。请先卸载该插件，再安装「Chrome DevTools」。',
  '<article><p>精选</p><h2>Notion</h2><p>将 Antigravity 连接到 Notion 工作区，可使用 Notion MCP 服务及研究、文档、会议准备、编写规格和跟踪进度等技能。</p><button data-action="install">添加</button><button>详情</button></article>',
  '<h2>Google Workspace</h2><p>连接 Google Workspace，包括文档、表格、幻灯片、云端硬盘、日历和 Gmail。</p><p>搜索、上传、下载和分享文件。</p><h2>使用 Google 工具开发</h2>',
  '<article data-message-id="example"><p>Featured</p></article>',
  '<article data-message-id="home-example"><p>Welcome back, Example User. Where should we pick up?</p><button>No Project</button></article>',
  '<section data-state="open"><p>本机权限</p><button aria-pressed="false"><span>请求审核</span><span>每条命令都需要批准后才能运行。</span></button><button aria-pressed="true"><span>极速</span><span>来自设置</span><span>不受限制地运行所有命令。</span></button><p>自动模式需要终端沙箱，本机目前不支持。</p></section>',
]) assert(body.includes(fragment), 'Missing rendered fragment: ' + fragment);
console.log('PASS: menus, shortcuts, quota, project settings, rule preview, ' + catalog.plugins.length +
  ' plugin summaries with unchanged switches, skill summaries and unchanged message text');
