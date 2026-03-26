const fs = require('fs');
const fsp = require('fs').promises;
const path = require('path');
const readline = require('readline');
const crypto = require('crypto');
const settingsStore = require('./settingsStore');

function getStorageDir() {
  const dir = settingsStore.getHistoryPath();
  if (!dir) throw new Error('History storage directory not configured');
  return dir;
}

async function ensureDir() {
  await fsp.mkdir(getStorageDir(), { recursive: true });
}

async function readIndex() {
  const indexPath = path.join(getStorageDir(), 'index.json');
  try {
    const data = await fsp.readFile(indexPath, 'utf8');
    return JSON.parse(data);
  } catch {
    return [];
  }
}

async function writeIndex(entries) {
  const indexPath = path.join(getStorageDir(), 'index.json');
  await fsp.writeFile(indexPath, JSON.stringify(entries, null, 2), 'utf8');
}

// records: [{ path, hash, size }]
async function saveScan(scanRoot, records) {
  await ensureDir();
  const id = crypto.randomUUID();
  const timestamp = new Date().toISOString();

  const ndjsonPath = path.join(getStorageDir(), `${id}.ndjson`);
  const lines = records.map((r) => JSON.stringify(r)).join('\n');
  await fsp.writeFile(ndjsonPath, lines, 'utf8');

  const stat = await fsp.stat(ndjsonPath);

  const index = await readIndex();
  index.push({ id, root: scanRoot, timestamp, fileCount: records.length, diskBytes: stat.size });
  await writeIndex(index);

  return id;
}

async function listScans() {
  return readIndex();
}

async function deleteScan(id) {
  const ndjsonPath = path.join(getStorageDir(), `${id}.ndjson`);
  try { await fsp.unlink(ndjsonPath); } catch { /* already gone */ }

  const index = await readIndex();
  await writeIndex(index.filter((e) => e.id !== id));
}

// Returns Map<hash, [path, ...]>
async function loadScanHashes(id) {
  const ndjsonPath = path.join(getStorageDir(), `${id}.ndjson`);
  const hashMap = new Map();

  const rl = readline.createInterface({
    input: fs.createReadStream(ndjsonPath),
    crlfDelay: Infinity,
  });

  for await (const line of rl) {
    if (!line.trim()) continue;
    const { path: filePath, hash, size } = JSON.parse(line);
    const entry = hashMap.get(hash) || { paths: [], size };
    entry.paths.push(filePath);
    hashMap.set(hash, entry);
  }

  return hashMap;
}

module.exports = { saveScan, listScans, deleteScan, loadScanHashes };
