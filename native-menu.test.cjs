'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const { patchContextMenu, patchTrayMenu, patchMainMenu } = require('./native-menu.cjs');

test('right-click labels change without changing shortcuts, submenu or actions', () => {
  const source = "function buildContextMenuTemplate(items, onSelect) {\n" +
    "return items.map(item => item.submenu ? {\n" +
    "                label: item.label ?? '',\n" +
    "submenu: buildContextMenuTemplate(item.submenu, onSelect)\n" +
    "} : {\n" +
    "            label: item.label ?? '',\n" +
    "type: item.type, checked: item.checked, enabled: !item.disabled, " +
    "accelerator: item.accelerator, click: () => onSelect(item.id)\n" +
    "});\n}";
  const build = vm.runInNewContext(patchContextMenu(source) + '\nbuildContextMenuTemplate');
  let action;
  const menu = build([
    {label:'Rename', id:'rename', accelerator:'F2'},
    {label:'Mark Unread', id:'mark', type:'checkbox', checked:true, disabled:true},
    {label:'Copy', submenu:[{label:'Copy Link', id:'link'}, {label:'Custom destination', id:'custom'}]},
    {label:'Fork'}, {label:'Split'}, {label:'Archive'}, {label:'Delete'},
  ], id => { action = id; });
  assert.equal(Array.from(menu, item => item.label).join(','), '重命名,标为未读,复制,派生对话,拆分,归档,删除');
  assert.equal(menu[0].accelerator, 'F2');
  assert.equal(menu[1].type, 'checkbox');
  assert.equal(menu[1].checked, true);
  assert.equal(menu[1].enabled, false);
  assert.equal(menu[2].submenu[1].label, 'Custom destination');
  assert.equal(menu[2].submenu[0].label, '复制链接');
  menu[2].submenu[0].click();
  assert.equal(action, 'link');
});

test('tray labels and dynamic counts retain the original refresh behavior', () => {
  const source = "function update(count, countItem, tray, contextMenu) {\n" +
    "            countItem.label =\n" +
    "                (count > 0 ? \`\${count}\` : 'No') +\n" +
    "                    ' agent' +\n" +
    "                    (count === 1 ? '' : 's') +\n" +
    "                    ' running';\n" +
    "            tray.setContextMenu(contextMenu);\n}";
  const update = vm.runInNewContext(patchTrayMenu(source) + '\nupdate');
  const item = {}, tray = { setContextMenu: value => assert.equal(value, item) };
  update(0, item, tray, item);
  assert.equal(item.label, '没有正在运行的智能体');
  update(3, item, tray, item);
  assert.equal(item.label, '3 个智能体正在运行');
  assert.match(patchMainMenu("label: 'No agents running',\nlabel: \`Open \${electron_1.app.getName()}\`,\nlabel: 'Quit',"),
    /没有正在运行的智能体[\s\S]+打开 \$\{electron_1\.app\.getName\(\)\}[\s\S]+退出/);
});

test('2.39 tray formatter handles zero, one and several running agents', () => {
  const source = [
    'function formatRunningAgentsLabel(count) {',
    "    return ((count > 0 ? " + String.fromCharCode(96) + '$' + '{count}' + String.fromCharCode(96) + " : 'No') +",
    "        ' agent' +",
    "        (count === 1 ? '' : 's') +",
    "        ' running');",
    '}',
  ].join('\n');
  const format = vm.runInNewContext(patchTrayMenu(source) + '\nformatRunningAgentsLabel');
  assert.equal(format(0), '没有正在运行的智能体');
  assert.equal(format(1), '1 个智能体正在运行');
  assert.equal(format(3), '3 个智能体正在运行');
  assert.throws(() => patchTrayMenu('function formatRunningAgentsLabel(count) { return String(count); }'));
});
