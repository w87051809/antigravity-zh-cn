'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const summaries = require('./skill-summaries.zh-CN.json');
const pluginSummaries = require('./plugin-summaries.zh-CN.json');

function buildSkillCatalog(archive, home) {
  const tree = JSON.parse(archive.toString('utf8', 16, 16 + archive.readUInt32LE(12)));
  const entry = tree.files.node_modules.files['js-yaml'].files.dist.files['js-yaml.js'];
  const offset = archive.readUInt32LE(4) + 8 + Number(entry.offset);
  const context = {};
  vm.runInNewContext(archive.toString('utf8', offset, offset + entry.size), context, { timeout: 2000 });
  const yaml = context.jsyaml;
  const descriptions = new Map(), names = new Set(), missing = new Set();
  const plugins = new Set(), missingPlugins = new Set();
  for (const relative of ['.gemini/config/plugins', '.gemini/antigravity/builtin',
    '.gemini/config/skills', '.gemini/antigravity/skills', '.gemini/skills']) {
    const root = path.join(home, relative);
    if (!fs.existsSync(root)) continue;
    for (const file of fs.readdirSync(root, { recursive: true, withFileTypes: true })) {
      if (!file.isFile()) continue;
      if (file.name === 'plugin.json' && ['.gemini/config/plugins', '.gemini/antigravity/builtin'].includes(relative)) {
        const plugin = JSON.parse(fs.readFileSync(path.join(file.parentPath, file.name), 'utf8').replace(/^\uFEFF/, ''));
        if (typeof plugin.description !== 'string' || /[\u3400-\u9fff]/.test(plugin.description)) continue;
        const key = plugin.description.trim().replace(/\s+/g, ' ');
        if (!key || typeof plugin.name !== 'string') continue;
        if (!Object.hasOwn(pluginSummaries, plugin.name)) { missingPlugins.add(plugin.name); continue; }
        const translated = pluginSummaries[plugin.name];
        assert(!descriptions.has(key) || descriptions.get(key) === translated, 'Conflicting plugin summary: ' + plugin.name);
        descriptions.set(key, translated);
        plugins.add(plugin.name);
        continue;
      }
      if (file.name !== 'SKILL.md') continue;
      const source = fs.readFileSync(path.join(file.parentPath, file.name), 'utf8');
      const frontmatter = /^\uFEFF?---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(source);
      if (!frontmatter) continue;
      const meta = yaml.load(frontmatter[1], { schema: yaml.JSON_SCHEMA });
      if (typeof meta?.name !== 'string' || typeof meta.description !== 'string') continue;
      if (!Object.hasOwn(summaries, meta.name)) { missing.add(meta.name); continue; }
      const key = meta.description.trim().replace(/\s+/g, ' ');
      if (!key || !/[a-z]{3}/i.test(key) || /[\u3400-\u9fff]/.test(key.slice(0, 40))) continue;
      const translated = summaries[meta.name];
      assert(!descriptions.has(key) || descriptions.get(key) === translated, 'Conflicting summary: ' + meta.name);
      descriptions.set(key, translated);
      names.add(meta.name);
    }
  }
  return { entries: [...descriptions].sort(([a], [b]) => a.localeCompare(b)), names: [...names].sort(),
    missing: [...missing].sort(), plugins: [...plugins].sort(), missingPlugins: [...missingPlugins].sort() };
}

module.exports = { buildSkillCatalog };
