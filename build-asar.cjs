'use strict';
const fs = require('node:fs');
const crypto = require('node:crypto');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const { buildSkillCatalog } = require('./skill-catalog.cjs');
const { patchContextMenu, patchTrayMenu, patchMainMenu } = require('./native-menu.cjs');

const supported = new Map([
  ['2c503f76478789fdb3eb6d50fbcaa679ce3ad953fe7ac2c08a93d368981ef192', '2.38.0'],
  ['5648860bfb7c4ed5fca02c94a1f5bc3b373efd906c9b91f11eeab5b605610677', '2.39.0'],
]);
const target = 'dist/preload.js';
const marker = '/* Antigravity local display translation zh-CN r14 */';
const sha256 = value => crypto.createHash('sha256').update(value).digest('hex');
const nativePatches = new Map([
  ['dist/ipcHandlers.js', patchContextMenu],
  ['dist/main.js', patchMainMenu],
  ['dist/tray.js', patchTrayMenu],
]);

function readArchive(buffer) {
  const jsonLength = buffer.readUInt32LE(12);
  const base = buffer.readUInt32LE(4) + 8;
  assert.equal(buffer.readUInt32LE(0), 4);
  assert.equal(buffer.readUInt32LE(8), base - 12);
  assert(base >= 16 + jsonLength && base <= buffer.length);
  const tree = JSON.parse(buffer.toString('utf8', 16, 16 + jsonLength));
  const files = new Map();
  function walk(dir, prefix) {
    for (const [name, entry] of Object.entries(dir.files)) {
      const path = prefix + name;
      if (entry.files) walk(entry, path + '/');
      else if (!entry.link && !entry.unpacked) files.set(path, entry);
    }
  }
  walk(tree, '');
  function data(entry) {
    const start = Number(entry.offset);
    assert(Number.isSafeInteger(start) && start >= 0);
    assert(start + entry.size <= buffer.length - base);
    return buffer.subarray(base + start, base + start + entry.size);
  }
  return { tree, files, data, base };
}

function build(original, localization) {
  const version = supported.get(sha256(original));
  assert(version, 'Unexpected Antigravity version; original left unchanged');
  const archive = readArchive(original);
  const entry = archive.files.get(target);
  assert(entry && entry.integrity?.algorithm === 'SHA256');
  const pkg = JSON.parse(archive.data(archive.files.get('package.json')));
  assert.equal(pkg.version, version);
  const source = archive.data(entry).toString('utf8');
  assert(!source.includes(marker));
  assert(source.includes('const isRemoteWindow ='));
  const appended = Buffer.from('\n' + marker + '\n' + localization + '\n');
  const payload = original.subarray(archive.base);
  const changes = new Map([[target, Buffer.concat([archive.data(entry), appended])]]);
  for (const [path, patch] of nativePatches) {
    const file = archive.files.get(path);
    assert(file && file.integrity?.algorithm === 'SHA256', 'Missing native menu script: ' + path);
    changes.set(path, Buffer.from(patch(archive.data(file).toString('utf8'))));
  }
  const parts = [];
  let cursor = 0, shift = 0;
  for (const [path, file] of [...archive.files].sort((a, b) => Number(a[1].offset) - Number(b[1].offset) ||
    a[1].size - b[1].size)) {
    const start = Number(file.offset), end = start + file.size;
    assert(start >= cursor, 'Overlapping ASAR entry: ' + path);
    file.offset = String(start + shift);
    const replacement = changes.get(path);
    if (!replacement) continue;
    new vm.Script(replacement.toString('utf8'), { filename: path });
    parts.push(payload.subarray(cursor, start), replacement);
    cursor = end;
    shift += replacement.length - file.size;
    file.size = replacement.length;
    file.integrity.hash = sha256(replacement);
    file.integrity.blocks = [];
    for (let i = 0; i < replacement.length; i += file.integrity.blockSize)
      file.integrity.blocks.push(sha256(replacement.subarray(i, i + file.integrity.blockSize)));
  }
  parts.push(payload.subarray(cursor));
  const json = Buffer.from(JSON.stringify(archive.tree));
  const header = Buffer.alloc(16 + Math.ceil(json.length / 4) * 4);
  header.writeUInt32LE(4, 0);
  header.writeUInt32LE(header.length - 8, 4);
  header.writeUInt32LE(header.length - 12, 8);
  header.writeUInt32LE(json.length, 12);
  json.copy(header, 16);
  return Buffer.concat([header, ...parts]);
}

function verify(original, modified) {
  const before = readArchive(original), after = readArchive(modified);
  assert.deepEqual([...before.files.keys()], [...after.files.keys()]);
  const changed = [];
  for (const [path, entry] of before.files) {
    const other = after.files.get(path);
    if (!after.data(other).equals(before.data(entry))) changed.push(path);
  }
  assert.deepEqual(changed.sort(), [target, ...nativePatches.keys()].sort());
  for (const [path, patch] of nativePatches) {
    const file = after.files.get(path);
    assert.equal(after.data(file).toString('utf8'), patch(before.data(before.files.get(path)).toString('utf8')));
    assert.equal(sha256(after.data(file)), file.integrity.hash);
  }
  const eye = after.files.get(target);
  assert.equal(sha256(after.data(eye)), eye.integrity.hash);
  assert(after.data(eye).subarray(0, before.files.get(target).size).equals(before.data(before.files.get(target))));
  assert(after.data(eye).includes(Buffer.from(marker)));
  return { version: supported.get(sha256(original)), unchangedPackedFiles: before.files.size - changed.length, changed, sha256: sha256(modified) };
}

const [originalPath, outputPath] = process.argv.slice(2);
assert(originalPath && outputPath, 'Usage: node build-asar.cjs ORIGINAL OUTPUT');
const original = fs.readFileSync(originalPath);
assert(supported.has(sha256(original)), 'Unexpected source archive');
const home = require('node:os').homedir();
const catalog = buildSkillCatalog(original, home);
const localization = fs.readFileSync(require('node:path').join(__dirname, 'localize.cjs'), 'utf8');
const modified = build(original, 'const agZhSkillCatalog = ' + JSON.stringify(catalog.entries) + ';\n' + localization);
const details = verify(original, modified);
fs.writeFileSync(outputPath, modified, { flag: 'wx' });
console.log(JSON.stringify({ ...details, skills: catalog.names.length, plugins: catalog.plugins.length,
  descriptions: catalog.entries.length, missing: catalog.missing, missingPlugins: catalog.missingPlugins }));
