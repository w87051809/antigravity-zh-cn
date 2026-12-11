'use strict';
const assert = require('node:assert/strict');

const labels = {
  'Rename': '重命名', 'Pin': '置顶', 'Unpin': '取消置顶',
  'Mark Unread': '标为未读', 'Mark as Unread': '标为未读',
  'Mark Read': '标为已读', 'Mark as Read': '标为已读',
  'Copy': '复制', 'Copy Link': '复制链接', 'Copy link': '复制链接',
  'Copy Conversation Link': '复制对话链接', 'Copy Conversation ID': '复制对话 ID',
  'Copy ID': '复制 ID', 'Copy Title': '复制标题', 'Copy Path': '复制路径',
  'Copy as Markdown': '复制为 Markdown', 'Copy Transcript': '复制对话记录',
  'Fork': '派生对话', 'Fork Conversation': '派生对话',
  'Fork in New Tab': '在新标签页中派生', 'Fork in New Window': '在新窗口中派生',
  'Split': '拆分', 'Split Horizontally': '水平拆分', 'Split Vertically': '垂直拆分',
  'Split Left': '向左拆分', 'Split Right': '向右拆分', 'Split Up': '向上拆分', 'Split Down': '向下拆分',
  'Horizontally': '水平', 'Vertically': '垂直',
  'Archive': '归档', 'Unarchive': '取消归档', 'Delete': '删除',
  'Move to Project': '移至项目', 'New Conversation': '新建对话',
  'Create Project': '创建项目', 'Command Palette': '命令面板',
  'Open in New Tab': '在新标签页中打开', 'Open in New Window': '在新窗口中打开',
  'Close Tab': '关闭标签页', 'Reopen Closed Tab': '重新打开已关闭的标签页',
  'Cut': '剪切', 'Paste': '粘贴', 'Select All': '全选', 'Undo': '撤销', 'Redo': '重做',
};

function replaceExpected(source, before, after, count = 1) {
  assert.equal(source.split(before).length - 1, count, 'Unexpected menu source: ' + before.slice(0, 60));
  return source.replaceAll(before, () => after);
}

function patchContextMenu(source) {
  const anchor = 'function buildContextMenuTemplate(items, onSelect) {';
  source = replaceExpected(source, "label: item.label ?? '',",
    "label: agZhNativeMenuLabels.get(item.label) ?? item.label ?? '',", 2);
  return replaceExpected(source, anchor,
    'const agZhNativeMenuLabels = new Map(' + JSON.stringify(Object.entries(labels)) + ');\n' + anchor);
}

function patchTrayMenu(source) {
  const before = [
    'countItem.label =',
    "(count > 0 ? `${count}` : 'No') +",
    "' agent' +",
    "(count === 1 ? '' : 's') +",
    "' running';",
  ].join('\n');
  const pattern = new RegExp(before.split('\n').map(line =>
    line.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('\\s+'), 'g');
  const matches = [...source.matchAll(pattern)];
  if (matches.length === 0) {
    const body = before.split('\n').slice(1).join('\n').replace(/;$/, '');
    const escaped = body.split('\n').map(line => line.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('\\s+');
    const formatter = new RegExp('(function formatRunningAgentsLabel\\(count\\) \\{\\s*)return \\(' + escaped + '\\);(?=\\s*\\})', 'g');
    const result = [...source.matchAll(formatter)];
    assert.equal(result.length, 1, 'Unexpected tray counter implementation');
    return replaceExpected(source, result[0][0], result[0][1] +
      "return count > 0 ? `${count} 个智能体正在运行` : '没有正在运行的智能体';");
  }
  assert.equal(matches.length, 1, 'Unexpected tray counter implementation');
  return replaceExpected(source, matches[0][0],
    "countItem.label = count > 0 ? `${count} 个智能体正在运行` : '没有正在运行的智能体';");
}

function patchMainMenu(source) {
  const replacements = [
    ["label: 'No agents running',", "label: '没有正在运行的智能体',"],
    ['label: `Open ${electron_1.app.getName()}`,', 'label: `打开 ${electron_1.app.getName()}`,'],
    ["label: 'Quit',", "label: '退出',"],
  ];
  for (const [before, after] of replacements) source = replaceExpected(source, before, after);
  return source;
}

module.exports = { patchContextMenu, patchTrayMenu, patchMainMenu };
