const fs = require('fs');
const fsp = require('fs').promises;
const path = require('path');

let _settingsPath = null;
let _defaultHistoryPath = null;

function setSettingsPath(filePath) {
  _settingsPath = filePath;
}

function setDefaultHistoryPath(dir) {
  _defaultHistoryPath = dir;
}

function _read() {
  if (!_settingsPath) return {};
  try {
    return JSON.parse(fs.readFileSync(_settingsPath, 'utf8'));
  } catch {
    return {};
  }
}

async function _write(data) {
  await fsp.mkdir(path.dirname(_settingsPath), { recursive: true });
  await fsp.writeFile(_settingsPath, JSON.stringify(data, null, 2), 'utf8');
}

function getSetting(key, defaultValue) {
  const data = _read();
  return key in data ? data[key] : defaultValue;
}

async function setSetting(key, value) {
  const data = _read();
  data[key] = value;
  await _write(data);
}

function getHistoryPath() {
  return getSetting('historyPath', _defaultHistoryPath);
}

function getIgnoredExtensions() {
  return getSetting('ignoredExtensions', []);
}

async function addIgnoredExtension(ext) {
  let normalized = ext.toLowerCase();
  if (!normalized.startsWith('.')) normalized = '.' + normalized;
  const list = getIgnoredExtensions();
  if (list.includes(normalized)) return list;
  const updated = [...list, normalized];
  await setSetting('ignoredExtensions', updated);
  return updated;
}

async function removeIgnoredExtension(ext) {
  let normalized = ext.toLowerCase();
  if (!normalized.startsWith('.')) normalized = '.' + normalized;
  const updated = getIgnoredExtensions().filter((e) => e !== normalized);
  await setSetting('ignoredExtensions', updated);
  return updated;
}

function getIgnoredFiles() {
  return getSetting('ignoredFiles', []);
}

async function addIgnoredFile(filePath) {
  const normalized = filePath.toLowerCase();
  const list = getIgnoredFiles();
  if (list.includes(normalized)) return list;
  const updated = [...list, normalized];
  await setSetting('ignoredFiles', updated);
  return updated;
}

async function removeIgnoredFile(filePath) {
  const normalized = filePath.toLowerCase();
  const updated = getIgnoredFiles().filter((f) => f !== normalized);
  await setSetting('ignoredFiles', updated);
  return updated;
}

function getIgnoredFolders() {
  return getSetting('ignoredFolders', []);
}

async function addIgnoredFolder(dirPath) {
  const normalized = dirPath.toLowerCase().replace(/[\\/]+$/, '');
  const list = getIgnoredFolders();
  if (list.includes(normalized)) return list;
  const updated = [...list, normalized];
  await setSetting('ignoredFolders', updated);
  return updated;
}

async function removeIgnoredFolder(dirPath) {
  const normalized = dirPath.toLowerCase().replace(/[\\/]+$/, '');
  const updated = getIgnoredFolders().filter((f) => f !== normalized);
  await setSetting('ignoredFolders', updated);
  return updated;
}

module.exports = {
  setSettingsPath,
  setDefaultHistoryPath,
  getSetting,
  setSetting,
  getHistoryPath,
  getIgnoredExtensions,
  addIgnoredExtension,
  removeIgnoredExtension,
  getIgnoredFiles,
  addIgnoredFile,
  removeIgnoredFile,
  getIgnoredFolders,
  addIgnoredFolder,
  removeIgnoredFolder,
};
