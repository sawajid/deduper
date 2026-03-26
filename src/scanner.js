const fs = require('fs');
const fsp = require('fs').promises;
const path = require('path');
const crypto = require('crypto');
const ignore = require('ignore');

// --- OS / system file blocklist ---
const BLOCKED_DIRS = new Set([
  'system volume information',
  '$recycle.bin',
  'windows',
  'program files',
  'program files (x86)',
  // Java
  'target',
  'build',
  'out',
  '.gradle',
  '.mvn',
  // Python
  '__pycache__',
  'dist',
  // SVN
  '.svn',
]);

const BLOCKED_EXTENSIONS = new Set([
  '.class',       // Java bytecode
  '.pyc', '.pyo', '.pyd', // Python bytecode
]);

const FILE_ATTRIBUTE_HIDDEN  = 0x2;
const FILE_ATTRIBUTE_SYSTEM  = 0x4;

let _cancelled = false;
let _ignoreStack = []; // { dir, ig, hasPatterns }

function cancel() {
  _cancelled = true;
}

// --- Ignore context stack ---
async function _pushIgnoreCtx(dir, entries) {
  const ig = ignore();
  let hasPatterns = false;

  for (const entry of entries) {
    if (entry.isFile() && /^\.[^.]+ignore$/.test(entry.name)) {
      try {
        const content = await fsp.readFile(path.join(dir, entry.name), 'utf8');
        ig.add(content);
        hasPatterns = true;
      } catch { /* unreadable — skip */ }
    }
  }

  _ignoreStack.push({ dir, ig, hasPatterns });
}

function _popIgnoreCtx() {
  _ignoreStack.pop();
}

function _isIgnored(fullPath) {
  let ignored = false;
  for (const ctx of _ignoreStack) {
    if (!ctx.hasPatterns) continue;
    const rel = path.relative(ctx.dir, fullPath).replace(/\\/g, '/');
    if (!rel || rel.startsWith('..')) continue;
    const result = ctx.ig.test(rel);
    if (result.unignored) return false; // child explicitly un-ignores
    if (result.ignored) ignored = true;
  }
  return ignored;
}

// Returns true if a Win32 dirent/stat should be excluded due to hidden+system attrs.
// Falls back gracefully on non-Windows or when attrs are unavailable.
function isHiddenSystem(dirent) {
  try {
    const attrs = dirent.attributes; // available in Node 20+ on Windows
    if (attrs === undefined) return false;
    return (attrs & FILE_ATTRIBUTE_HIDDEN) !== 0 && (attrs & FILE_ATTRIBUTE_SYSTEM) !== 0;
  } catch {
    return false;
  }
}

function isBlockedDir(name) {
  const lower = name.toLowerCase();
  return BLOCKED_DIRS.has(lower) || lower.endsWith('.egg-info');
}

function isIgnoredFolder(dirPath, ignoredFolders) {
  if (!ignoredFolders || ignoredFolders.length === 0) return false;
  const lower = dirPath.toLowerCase();
  return ignoredFolders.some((f) => lower === f || lower.startsWith(f + path.sep));
}

function isDotEntry(name) {
  return name.startsWith('.');
}

// --- Traversal ---
async function traverse(dir, onFile, progressCb, count, ignoredExts, ignoredFiles, ignoredFolders) {
  if (_cancelled) return count;

  let entries;
  try {
    entries = await fsp.readdir(dir, { withFileTypes: true });
  } catch {
    return count; // permission denied — skip silently
  }

  await _pushIgnoreCtx(dir, entries);

  for (const entry of entries) {
    if (_cancelled) break;

    if (isDotEntry(entry.name)) continue;
    if (isHiddenSystem(entry)) continue;

    const fullPath = path.join(dir, entry.name);

    if (_isIgnored(fullPath)) continue;

    if (entry.isDirectory()) {
      if (isBlockedDir(entry.name)) continue;
      if (isIgnoredFolder(fullPath, ignoredFolders)) continue;
      count = await traverse(fullPath, onFile, progressCb, count, ignoredExts, ignoredFiles, ignoredFolders);
    } else if (entry.isFile()) {
      const ext = path.extname(entry.name).toLowerCase();
      if (BLOCKED_EXTENSIONS.has(ext)) continue;
      if (ignoredExts && ignoredExts.size > 0 && ignoredExts.has(ext)) continue;
      if (ignoredFiles && ignoredFiles.has(fullPath.toLowerCase())) continue;
      let stat;
      try {
        stat = await fsp.stat(fullPath);
      } catch {
        continue;
      }
      onFile({ path: fullPath, size: stat.size });
      count++;
      if (count % 100 === 0) progressCb(count);
    }
  }

  _popIgnoreCtx();
  return count;
}

// --- Size filter ---
function parseBytes(str) {
  if (!str || str.trim() === '') return null;
  const m = str.trim().match(/^(\d+(?:\.\d+)?)\s*(b|kb|mb|gb)?$/i);
  if (!m) return NaN;
  const n = parseFloat(m[1]);
  const unit = (m[2] || 'b').toLowerCase();
  const mult = { b: 1, kb: 1024, mb: 1024 ** 2, gb: 1024 ** 3 };
  return Math.floor(n * mult[unit]);
}

function validateSizeFilter(minBytes, maxBytes) {
  if (minBytes !== null && (isNaN(minBytes) || minBytes < 0)) {
    return 'Minimum size is invalid.';
  }
  if (maxBytes !== null && (isNaN(maxBytes) || maxBytes < 0)) {
    return 'Maximum size is invalid.';
  }
  if (minBytes !== null && maxBytes !== null && minBytes > maxBytes) {
    return 'Minimum size cannot be greater than maximum size.';
  }
  return null;
}

// --- SHA-256 streaming hash ---
function hashFile(filePath) {
  return new Promise((resolve, reject) => {
    const hash = crypto.createHash('sha256');
    const stream = fs.createReadStream(filePath);
    stream.on('data', (chunk) => hash.update(chunk));
    stream.on('end', () => resolve(hash.digest('hex')));
    stream.on('error', reject);
  });
}

// --- Name duplicate pass ---
function buildNameGroups(files) {
  const byName = new Map();
  for (const f of files) {
    const key = path.basename(f.path).toLowerCase();
    const bucket = byName.get(key);
    if (bucket) bucket.push(f);
    else byName.set(key, [f]);
  }
  const groups = [];
  for (const [name, entries] of byName) {
    if (entries.length < 2) continue;
    groups.push({ name, files: entries.map((e) => ({ path: e.path, size: e.size })) });
  }
  return groups;
}

// --- Main scan entry point ---
async function scan(folder, { minBytes, maxBytes, ignoredExts, ignoredFiles, ignoredFolders, findNameDuplicates }, progressCb) {
  _cancelled = false;
  _ignoreStack = [];

  const files = [];
  await traverse(folder, (f) => files.push(f), progressCb, 0, ignoredExts, ignoredFiles, ignoredFolders);
  progressCb(files.length);

  if (_cancelled) return { contentDuplicates: [], nameDuplicates: [], cancelled: true };

  // Apply size filter
  const filtered = files.filter((f) => {
    if (minBytes !== null && f.size < minBytes) return false;
    if (maxBytes !== null && f.size > maxBytes) return false;
    return true;
  });

  // Size-bucketing pass
  const bySize = new Map();
  for (const f of filtered) {
    const bucket = bySize.get(f.size);
    if (bucket) bucket.push(f);
    else bySize.set(f.size, [f]);
  }

  // Hash only multi-file buckets
  const byHash = new Map();
  for (const [, bucket] of bySize) {
    if (bucket.length < 2) continue;
    for (const f of bucket) {
      if (_cancelled) return { contentDuplicates: [], nameDuplicates: [], cancelled: true };
      let h;
      try {
        h = await hashFile(f.path);
      } catch {
        continue;
      }
      const group = byHash.get(h);
      if (group) group.push(f.path);
      else byHash.set(h, [f.path]);
    }
  }

  // Build content duplicate groups — discard singletons
  const contentDuplicates = [];
  for (const [hash, paths] of byHash) {
    if (paths.length < 2) continue;
    const size = files.find((f) => f.path === paths[0])?.size ?? 0;
    contentDuplicates.push({ hash, size, files: paths });
  }

  const nameDuplicates = findNameDuplicates ? buildNameGroups(files) : [];

  return { contentDuplicates, nameDuplicates };
}

module.exports = { scan, cancel, parseBytes, validateSizeFilter };
