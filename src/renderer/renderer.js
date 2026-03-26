'use strict';

// Helpers
function formatBytes(bytes) {
  if (bytes === 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(1024));
  return (bytes / 1024 ** i).toFixed(i === 0 ? 0 : 1) + ' ' + units[i];
}

function parseSize(str) {
  if (!str || !str.trim()) return null;
  const m = str.trim().match(/^(\d+(?:\.\d+)?)\s*(b|kb|mb|gb)?$/i);
  if (!m) return NaN;
  const n = parseFloat(m[1]);
  const unit = (m[2] || 'b').toLowerCase();
  const mult = { b: 1, kb: 1024, mb: 1024 ** 2, gb: 1024 ** 3 };
  return Math.floor(n * mult[unit]);
}

// Elements — Scan
const configPanel    = document.getElementById('config-panel');
const progressPanel  = document.getElementById('progress-panel');
const resultsPanel   = document.getElementById('results-panel');
const folderPathEl   = document.getElementById('folder-path');
const minSizeEl      = document.getElementById('min-size');
const maxSizeEl      = document.getElementById('max-size');
const sizeErrorEl    = document.getElementById('size-error');
const btnBrowse      = document.getElementById('btn-browse');
const btnScan        = document.getElementById('btn-scan');
const btnCancel      = document.getElementById('btn-cancel');
const btnNewScan     = document.getElementById('btn-new-scan');
const progressCount  = document.getElementById('progress-count');
const resultsSummary = document.getElementById('results-summary');
const resultsList    = document.getElementById('results-list');
const btnSaveHistory   = document.getElementById('btn-save-history');
const saveStatus       = document.getElementById('save-status');
const chkNameDupes     = document.getElementById('chk-name-dupes');
const nameDupesSection = document.getElementById('name-dupes-section');
const nameDupesHeading = document.getElementById('name-dupes-heading');
const nameDupesList    = document.getElementById('name-dupes-list');

// Elements — Sort bar
const sortBar   = document.getElementById('sort-bar');
const sortOrder = document.getElementById('sort-order');

// Elements — Settings
const ignoredTypesList    = document.getElementById('ignored-types-list');
const ignoredFilesList    = document.getElementById('ignored-files-list');
const ignoredFoldersList  = document.getElementById('ignored-folders-list');
const historyPathInput    = document.getElementById('history-path-input');
const btnBrowseHistory    = document.getElementById('btn-browse-history');
const historyPathError    = document.getElementById('history-path-error');
const historyPathSuccess  = document.getElementById('history-path-success');
const pathErrorBanner     = document.getElementById('path-error-banner');
const pathErrorMsg        = document.getElementById('path-error-msg');
const btnBannerSettings   = document.getElementById('btn-banner-settings');

// --- Settings: browse for history path ---
btnBrowseHistory.addEventListener('click', async () => {
  const chosen = await window.api.openFolder();
  if (!chosen) return;

  historyPathError.classList.add('hidden');
  historyPathSuccess.classList.add('hidden');

  const result = await window.api.settingsSet('historyPath', chosen);
  if (!result.ok) {
    historyPathError.textContent = result.error;
    historyPathError.classList.remove('hidden');
    return;
  }

  historyPathInput.value = chosen;
  historyPathSuccess.textContent = 'Location saved. Existing history at the previous location is not moved.';
  historyPathSuccess.classList.remove('hidden');
  pathErrorBanner.classList.add('hidden');
});

// --- Path error banner ---
btnBannerSettings.addEventListener('click', () => {
  document.querySelectorAll('.tab').forEach((t) => t.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach((c) => c.classList.add('hidden'));
  const settingsTab = document.querySelector('[data-panel="settings-panel"]');
  settingsTab.classList.add('active');
  document.getElementById('settings-panel').classList.remove('hidden');
  loadSettingsPanel();
});

window.api.onPathError((msg) => {
  pathErrorMsg.textContent = `History path is inaccessible: ${msg}`;
  pathErrorBanner.classList.remove('hidden');
});

sortOrder.addEventListener('change', () => {
  activeGroups = sortGroups(activeGroups, sortOrder.value);
  resultsList.innerHTML = '';
  for (const group of activeGroups) {
    const wasted = group.size * (group.files.length - 1);
    const div = document.createElement('div');
    div.className = 'group';
    const header = document.createElement('div');
    header.className = 'group-header';
    header.textContent =
      `${group.files.length} copies · ${formatBytes(group.size)} each · ` +
      `${formatBytes(wasted)} reclaimable · hash: ${group.hash.slice(0, 12)}…`;
    div.appendChild(header);
    const ul = document.createElement('ul');
    ul.className = 'group-files';
    for (const filePath of group.files) {
      ul.appendChild(buildFileEntry(filePath, group, div));
    }
    div.appendChild(ul);
    attachCollapse(div);
    resultsList.appendChild(div);
  }
});

// Elements — History
const historyListEl  = document.getElementById('history-list');

// Elements — Compare
const compareChecklist = document.getElementById('compare-checklist');
const btnCompare       = document.getElementById('btn-compare');
const compareResults   = document.getElementById('compare-results');

// Tab navigation
document.querySelectorAll('.tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach((t) => t.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach((c) => c.classList.add('hidden'));
    tab.classList.add('active');
    document.getElementById(tab.dataset.panel).classList.remove('hidden');

    if (tab.dataset.panel === 'history-panel') loadHistory();
    if (tab.dataset.panel === 'compare-panel') loadCompareChecklist();
    if (tab.dataset.panel === 'settings-panel') loadSettingsPanel();
  });
});

// Show/hide scan sub-panels
function showPanel(id) {
  [configPanel, progressPanel, resultsPanel].forEach((p) => {
    p.classList.toggle('hidden', p.id !== id);
  });
}

// --- Browse ---
btnBrowse.addEventListener('click', async () => {
  const folder = await window.api.openFolder();
  if (folder) {
    folderPathEl.value = folder;
    btnScan.disabled = false;
  }
});

// --- Validate size inputs ---
function validateSizes() {
  const min = parseSize(minSizeEl.value);
  const max = parseSize(maxSizeEl.value);
  if (minSizeEl.value.trim() && isNaN(min)) {
    return 'Minimum size is invalid.';
  }
  if (maxSizeEl.value.trim() && isNaN(max)) {
    return 'Maximum size is invalid.';
  }
  if (min !== null && max !== null && !isNaN(min) && !isNaN(max) && min > max) {
    return 'Minimum size cannot be greater than maximum size.';
  }
  return null;
}

// --- Scan ---
btnScan.addEventListener('click', async () => {
  const validationError = validateSizes();
  if (validationError) {
    sizeErrorEl.textContent = validationError;
    sizeErrorEl.classList.remove('hidden');
    return;
  }
  sizeErrorEl.classList.add('hidden');

  const folder = folderPathEl.value;
  const minBytes = parseSize(minSizeEl.value);
  const maxBytes = parseSize(maxSizeEl.value);

  progressCount.textContent = '0 files found';
  showPanel('progress-panel');

  window.api.removeProgressListener();
  window.api.onProgress((count) => {
    progressCount.textContent = `${count.toLocaleString()} files found`;
  });

  const findNameDuplicates = chkNameDupes.checked;
  const result = await window.api.startScan({ folder, minBytes, maxBytes, findNameDuplicates });

  window.api.removeProgressListener();

  if (!result.ok) {
    showPanel('config-panel');
    showError(result.error);
    return;
  }

  if (result.cancelled) return;

  currentScanRoot = folder;
  saveStatus.textContent = '';
  btnSaveHistory.disabled = false;
  renderResults(result.contentDuplicates, result.nameDuplicates, folder);
  showPanel('results-panel');
});

// --- Cancel ---
btnCancel.addEventListener('click', () => {
  window.api.cancelScan();
  window.api.removeProgressListener();
  showPanel('config-panel');
});

// --- New Scan ---
btnNewScan.addEventListener('click', () => {
  resultsList.innerHTML = '';
  resultsSummary.innerHTML = '';
  nameDupesSection.classList.add('hidden');
  nameDupesList.innerHTML = '';
  activeGroups = [];
  activeNameGroups = [];
  sortBar.style.display = 'none';
  chkNameDupes.checked = false;
  showPanel('config-panel');
});

// Live groups reference — mutated as files are deleted
let activeGroups = [];

let activeNameGroups = [];

// --- Summary renderer ---
function renderSummary() {
  const hasContent = activeGroups.length > 0;
  const hasNames = activeNameGroups.length > 0;

  if (!hasContent && !hasNames) {
    resultsSummary.innerHTML = '<strong>All duplicates resolved.</strong>';
    return;
  }

  const parts = [];
  if (hasContent) {
    const totalFiles = activeGroups.reduce((s, g) => s + g.files.length, 0);
    const totalWasted = activeGroups.reduce((s, g) => s + g.size * (g.files.length - 1), 0);
    parts.push(
      `<strong>${activeGroups.length}</strong> content group${activeGroups.length !== 1 ? 's' : ''}, ` +
      `<strong>${totalFiles}</strong> files, ` +
      `<strong>${formatBytes(totalWasted)}</strong> reclaimable`
    );
  }
  if (hasNames) {
    const nameFiles = activeNameGroups.reduce((s, g) => s + g.files.length, 0);
    parts.push(
      `<strong>${activeNameGroups.length}</strong> name group${activeNameGroups.length !== 1 ? 's' : ''}, ` +
      `<strong>${nameFiles}</strong> files`
    );
  }
  resultsSummary.innerHTML = `<strong>Scan complete</strong> — ${parts.join(' · ')}`;
}

// --- Remove all results matching an extension ---
function fileExt(filePath) {
  const lastDot = filePath.lastIndexOf('.');
  if (lastDot <= filePath.lastIndexOf('/') && lastDot <= filePath.lastIndexOf('\\')) return '';
  return filePath.slice(lastDot).toLowerCase();
}

function removeIgnoredFileFromResults(filePath) {
  const lower = filePath.toLowerCase();
  activeGroups = activeGroups
    .map((g) => ({ ...g, files: g.files.filter((f) => f.toLowerCase() !== lower) }))
    .filter((g) => g.files.length >= 2);
  activeNameGroups = activeNameGroups
    .map((g) => ({ ...g, files: g.files.filter((f) => f.toLowerCase() !== lower) }))
    .filter((g) => g.files.length >= 2);

  document.querySelectorAll(`[data-path]`).forEach((li) => {
    if (li.dataset.path.toLowerCase() === lower) {
      const groupDiv = li.closest('.group');
      li.remove();
      if (groupDiv && groupDiv.querySelectorAll('li[data-path]').length < 2) {
        groupDiv.remove();
      }
    }
  });
  renderSummary();
}

function removeIgnoredFolderFromResults(folderPath) {
  const lower = folderPath.toLowerCase();
  const prefix = lower + '\\';
  const matches = (p) => p.toLowerCase() === lower || p.toLowerCase().startsWith(prefix);

  activeGroups = activeGroups
    .map((g) => ({ ...g, files: g.files.filter((f) => !matches(f)) }))
    .filter((g) => g.files.length >= 2);
  activeNameGroups = activeNameGroups
    .map((g) => ({ ...g, files: g.files.filter((f) => !matches(f)) }))
    .filter((g) => g.files.length >= 2);

  document.querySelectorAll('li[data-path]').forEach((li) => {
    if (matches(li.dataset.path)) {
      const groupDiv = li.closest('.group');
      li.remove();
      if (groupDiv && groupDiv.querySelectorAll('li[data-path]').length < 2) {
        groupDiv.remove();
      }
    }
  });
  renderSummary();
}

function removeIgnoredExtFromResults(ext) {
  // Update in-memory groups
  activeGroups = activeGroups
    .map((g) => ({ ...g, files: g.files.filter((f) => fileExt(f) !== ext) }))
    .filter((g) => g.files.length >= 2);

  // Update DOM
  document.querySelectorAll('#results-list .group').forEach((groupDiv) => {
    groupDiv.querySelectorAll('li[data-path]').forEach((li) => {
      if (fileExt(li.dataset.path) === ext) li.remove();
    });
    if (groupDiv.querySelectorAll('li[data-path]').length < 2) {
      groupDiv.remove();
    } else {
      const remaining = activeGroups.find(
        (g) => g.files.some((f) => groupDiv.querySelector(`li[data-path="${CSS.escape(f)}"]`))
      );
      if (remaining) {
        const header = groupDiv.querySelector('.group-header');
        const wasted = remaining.size * (remaining.files.length - 1);
        header.textContent =
          `${remaining.files.length} copies · ${formatBytes(remaining.size)} each · ` +
          `${formatBytes(wasted)} reclaimable · hash: ${remaining.hash.slice(0, 12)}…`;
      }
    }
  });

  renderSummary();
}

// --- File entry builder ---
function buildFileEntry(filePath, group, groupDiv, sizeOverride) {
  const li = document.createElement('li');
  li.dataset.path = filePath;

  const pathSpan = document.createElement('span');
  pathSpan.className = 'file-path';
  pathSpan.textContent = filePath;

  const sizeSpan = document.createElement('span');
  sizeSpan.className = 'file-size';
  sizeSpan.textContent = formatBytes(sizeOverride ?? group.size);

  const actions = document.createElement('span');
  actions.className = 'file-actions';

  const btnShow = document.createElement('button');
  btnShow.className = 'btn-action';
  btnShow.textContent = 'Show in Folder';
  btnShow.addEventListener('click', () => {
    window.api.showInFolder(filePath);
  });

  const btnDel = document.createElement('button');
  btnDel.className = 'btn-action btn-delete';
  btnDel.textContent = 'Delete';
  btnDel.addEventListener('click', async () => {
    if (!confirm(`Move to Recycle Bin?\n\n${filePath}`)) return;

    btnDel.disabled = true;
    const result = await window.api.deleteFile(filePath);

    if (!result.ok) {
      // Show inline error without removing the entry
      let errEl = li.querySelector('.entry-error');
      if (!errEl) {
        errEl = document.createElement('span');
        errEl.className = 'entry-error';
        li.appendChild(errEl);
      }
      errEl.textContent = `Delete failed: ${result.error}`;
      btnDel.disabled = false;
      return;
    }

    // Remove path from in-memory group
    group.files = group.files.filter((p) => p !== filePath);

    // Remove the <li> from DOM
    li.remove();

    // If fewer than 2 files remain, remove the whole group
    if (group.files.length < 2) {
      if (group.hash === null) {
        activeNameGroups = activeNameGroups.filter((g) => g !== group);
      } else {
        activeGroups = activeGroups.filter((g) => g !== group);
      }
      groupDiv.remove();
    } else {
      // Update group header
      const header = groupDiv.querySelector('.group-header');
      if (group.hash === null) {
        header.textContent = `${group.files.length} files named "${group.name}"`;
      } else {
        const wasted = group.size * (group.files.length - 1);
        header.textContent =
          `${group.files.length} copies · ${formatBytes(group.size)} each · ` +
          `${formatBytes(wasted)} reclaimable · hash: ${group.hash.slice(0, 12)}…`;
      }
    }

    renderSummary();
  });

  const lastDot = filePath.lastIndexOf('.');
  const ext = lastDot > filePath.lastIndexOf('/') && lastDot > filePath.lastIndexOf('\\')
    ? filePath.slice(lastDot).toLowerCase()
    : '';
  const btnIgnore = document.createElement('button');
  btnIgnore.className = 'btn-action btn-ignore';
  btnIgnore.textContent = 'Ignore type';
  btnIgnore.disabled = !ext;
  btnIgnore.addEventListener('click', async () => {
    btnIgnore.disabled = true;
    const result = await window.api.ignoreAdd(ext);
    if (!result.ok) {
      btnIgnore.disabled = false;
      return;
    }
    removeIgnoredExtFromResults(ext);
  });

  const btnIgnoreFile = document.createElement('button');
  btnIgnoreFile.className = 'btn-action btn-ignore';
  btnIgnoreFile.textContent = 'Ignore file';
  btnIgnoreFile.addEventListener('click', async () => {
    btnIgnoreFile.disabled = true;
    const result = await window.api.ignoreFileAdd(filePath);
    if (!result.ok) { btnIgnoreFile.disabled = false; return; }
    removeIgnoredFileFromResults(filePath);
  });

  const btnIgnoreFolder = document.createElement('button');
  btnIgnoreFolder.className = 'btn-action btn-ignore';
  btnIgnoreFolder.textContent = 'Ignore folder';
  const folderPath = filePath.substring(0, Math.max(filePath.lastIndexOf('\\'), filePath.lastIndexOf('/')));
  btnIgnoreFolder.addEventListener('click', async () => {
    btnIgnoreFolder.disabled = true;
    const result = await window.api.ignoreFolderAdd(folderPath);
    if (!result.ok) { btnIgnoreFolder.disabled = false; return; }
    removeIgnoredFolderFromResults(folderPath);
  });

  actions.appendChild(btnShow);
  actions.appendChild(btnIgnore);
  actions.appendChild(btnIgnoreFile);
  actions.appendChild(btnIgnoreFolder);
  actions.appendChild(btnDel);

  li.appendChild(pathSpan);
  li.appendChild(sizeSpan);
  li.appendChild(actions);
  return li;
}

function attachCollapse(groupDiv) {
  groupDiv.querySelector('.group-header').addEventListener('click', () => {
    groupDiv.classList.toggle('collapsed');
  });
}

function sortGroups(groups, direction) {
  return [...groups].sort((a, b) => {
    const wa = a.size * (a.files.length - 1);
    const wb = b.size * (b.files.length - 1);
    return direction === 'asc' ? wa - wb : wb - wa;
  });
}

// --- Render results ---
function renderResults(contentDuplicates, nameDuplicates, folder) {
  resultsList.innerHTML = '';
  resultsSummary.innerHTML = '';
  nameDupesSection.classList.add('hidden');
  nameDupesList.innerHTML = '';
  sortBar.style.display = 'none';
  sortOrder.value = 'desc';

  activeGroups = [];
  activeNameGroups = [];

  const hasContent = contentDuplicates && contentDuplicates.length > 0;
  const hasNames = nameDuplicates && nameDuplicates.length > 0;

  if (!hasContent && !hasNames) {
    resultsList.innerHTML = '<div id="no-dupes">No duplicate files found.</div>';
    resultsSummary.innerHTML = `<strong>Scan complete</strong> — no duplicates found in <code>${folder}</code>`;
    return;
  }

  if (hasContent) {
    activeGroups = sortGroups(contentDuplicates, 'desc');
    sortBar.style.display = '';
    for (const group of activeGroups) {
      const wasted = group.size * (group.files.length - 1);
      const div = document.createElement('div');
      div.className = 'group';
      const header = document.createElement('div');
      header.className = 'group-header';
      header.textContent =
        `${group.files.length} copies · ${formatBytes(group.size)} each · ` +
        `${formatBytes(wasted)} reclaimable · hash: ${group.hash.slice(0, 12)}…`;
      div.appendChild(header);
      const ul = document.createElement('ul');
      ul.className = 'group-files';
      for (const filePath of group.files) {
        ul.appendChild(buildFileEntry(filePath, group, div));
      }
      div.appendChild(ul);
      attachCollapse(div);
      resultsList.appendChild(div);
    }
  } else {
    resultsList.innerHTML = '<div class="empty-state">No content duplicates found.</div>';
  }

  if (hasNames) {
    activeNameGroups = [];
    nameDupesHeading.textContent = `Name Duplicates (${nameDuplicates.length} group${nameDuplicates.length !== 1 ? 's' : ''})`;
    nameDupesSection.classList.remove('hidden');
    for (const group of nameDuplicates) {
      const proxy = {
        hash: null,
        name: group.name,
        size: 0,
        files: group.files.map((f) => f.path),
      };
      activeNameGroups.push(proxy);
      const div = document.createElement('div');
      div.className = 'group';
      const header = document.createElement('div');
      header.className = 'group-header';
      header.textContent = `${group.files.length} files named "${group.name}"`;
      div.appendChild(header);
      const ul = document.createElement('ul');
      ul.className = 'group-files';
      for (const f of group.files) {
        ul.appendChild(buildFileEntry(f.path, proxy, div, f.size));
      }
      div.appendChild(ul);
      attachCollapse(div);
      nameDupesList.appendChild(div);
    }
  }

  renderSummary();
}

// --- Error display ---
function showError(msg) {
  sizeErrorEl.textContent = `Error: ${msg}`;
  sizeErrorEl.classList.remove('hidden');
}

// --- Save to History ---
// currentScanRoot and currentGroups are set after a successful scan
let currentScanRoot = null;

btnSaveHistory.addEventListener('click', async () => {
  if (!currentScanRoot || !activeGroups || activeGroups.length === 0) return;

  // Derive flat records from groups (files that were hashed)
  const records = activeGroups.flatMap((g) =>
    g.files.map((p) => ({ path: p, hash: g.hash, size: g.size }))
  );

  btnSaveHistory.disabled = true;
  saveStatus.textContent = 'Saving…';

  const result = await window.api.historySave(currentScanRoot, records);

  btnSaveHistory.disabled = false;
  if (result.ok) {
    saveStatus.textContent = 'Saved to history.';
    btnSaveHistory.disabled = true; // prevent double-save
  } else {
    saveStatus.textContent = `Save failed: ${result.error}`;
  }
});

// ══════════════════════════════════════════════
// HISTORY PANEL
// ══════════════════════════════════════════════

function formatDate(iso) {
  return new Date(iso).toLocaleString();
}

async function loadHistory() {
  historyListEl.innerHTML = '<p class="loading">Loading…</p>';
  const result = await window.api.historyList();
  historyListEl.innerHTML = '';

  if (!result.ok) {
    historyListEl.innerHTML = `<p class="error">Failed to load history: ${result.error}</p>`;
    return;
  }

  const scans = result.scans;
  if (!scans || scans.length === 0) {
    historyListEl.innerHTML = '<p class="empty-state">No scan history saved yet. Run a scan and click "Save to History".</p>';
    return;
  }

  for (const scan of scans) {
    const row = document.createElement('div');
    row.className = 'history-row';
    row.innerHTML =
      `<div class="history-info">
        <span class="history-root" title="${scan.root}">${scan.root}</span>
        <span class="history-meta">${formatDate(scan.timestamp)} · ${scan.fileCount.toLocaleString()} files · ${formatBytes(scan.diskBytes)}</span>
      </div>
      <button class="btn-action btn-delete btn-history-del" data-id="${scan.id}">Delete</button>`;
    historyListEl.appendChild(row);
  }

  historyListEl.querySelectorAll('.btn-history-del').forEach((btn) => {
    btn.addEventListener('click', async () => {
      if (!confirm('Delete this scan from history? This cannot be undone.')) return;
      btn.disabled = true;
      const res = await window.api.historyDelete(btn.dataset.id);
      if (res.ok) {
        btn.closest('.history-row').remove();
        if (!historyListEl.querySelector('.history-row')) {
          historyListEl.innerHTML = '<p class="empty-state">No scan history saved yet.</p>';
        }
      } else {
        btn.disabled = false;
        alert(`Delete failed: ${res.error}`);
      }
    });
  });
}

// ══════════════════════════════════════════════
// COMPARE PANEL
// ══════════════════════════════════════════════

async function loadCompareChecklist() {
  compareChecklist.innerHTML = '<p class="loading">Loading…</p>';
  compareResults.innerHTML = '';
  btnCompare.disabled = true;

  const result = await window.api.historyList();
  compareChecklist.innerHTML = '';

  if (!result.ok || !result.scans || result.scans.length === 0) {
    compareChecklist.innerHTML = '<p class="empty-state">No saved scans available. Save at least two scans first.</p>';
    return;
  }

  for (const scan of result.scans) {
    const label = document.createElement('label');
    label.className = 'compare-check-row';
    label.innerHTML =
      `<input type="checkbox" value="${scan.id}" />
       <span>
         <strong>${scan.root}</strong>
         <small>${formatDate(scan.timestamp)} · ${scan.fileCount.toLocaleString()} files</small>
       </span>`;
    compareChecklist.appendChild(label);
  }

  compareChecklist.querySelectorAll('input[type=checkbox]').forEach((cb) => {
    cb.addEventListener('change', () => {
      const checked = compareChecklist.querySelectorAll('input:checked').length;
      btnCompare.disabled = checked < 2;
    });
  });
}

// ══════════════════════════════════════════════
// SETTINGS PANEL
// ══════════════════════════════════════════════

async function loadSettingsPanel() {
  // Load history path
  const currentPath = await window.api.settingsGet('historyPath');
  historyPathInput.value = currentPath || '(default)';
  historyPathError.classList.add('hidden');
  historyPathSuccess.classList.add('hidden');

  // Load ignored types
  const list = await window.api.ignoreList();
  renderIgnoredTypes(list);

  loadIgnoredFiles();
  loadIgnoredFolders();
}

async function loadIgnoredTypes() {
  const list = await window.api.ignoreList();
  renderIgnoredTypes(list);
}

function renderIgnoredTypes(list) {
  ignoredTypesList.innerHTML = '';

  if (!list || list.length === 0) {
    ignoredTypesList.innerHTML = '<p class="empty-state">No file types are ignored.</p>';
    return;
  }

  for (const ext of list) {
    const row = document.createElement('div');
    row.className = 'ignored-type-row';

    const chip = document.createElement('span');
    chip.className = 'ignored-type-chip';
    chip.textContent = ext;

    const btnRemove = document.createElement('button');
    btnRemove.className = 'btn-action btn-ignore-remove';
    btnRemove.textContent = 'Remove';
    btnRemove.addEventListener('click', async () => {
      btnRemove.disabled = true;
      const result = await window.api.ignoreRemove(ext);
      if (result.ok) {
        renderIgnoredTypes(result.list);
      } else {
        btnRemove.disabled = false;
      }
    });

    row.appendChild(chip);
    row.appendChild(btnRemove);
    ignoredTypesList.appendChild(row);
  }
}

async function loadIgnoredFiles() {
  const result = await window.api.ignoreFileList();
  renderIgnoredFiles(result.list ?? result);
}

function renderIgnoredFiles(list) {
  ignoredFilesList.innerHTML = '';

  if (!list || list.length === 0) {
    ignoredFilesList.innerHTML = '<p class="empty-state">No specific files are ignored.</p>';
    return;
  }

  for (const filePath of list) {
    const row = document.createElement('div');
    row.className = 'ignored-type-row';

    const chip = document.createElement('span');
    chip.className = 'ignored-type-chip';
    chip.textContent = filePath;

    const btnRemove = document.createElement('button');
    btnRemove.className = 'btn-action btn-ignore-remove';
    btnRemove.textContent = 'Remove';
    btnRemove.addEventListener('click', async () => {
      btnRemove.disabled = true;
      const result = await window.api.ignoreFileRemove(filePath);
      if (result.ok) {
        renderIgnoredFiles(result.list);
      } else {
        btnRemove.disabled = false;
      }
    });

    row.appendChild(chip);
    row.appendChild(btnRemove);
    ignoredFilesList.appendChild(row);
  }
}

async function loadIgnoredFolders() {
  const result = await window.api.ignoreFolderList();
  renderIgnoredFolders(result.list ?? result);
}

function renderIgnoredFolders(list) {
  ignoredFoldersList.innerHTML = '';

  if (!list || list.length === 0) {
    ignoredFoldersList.innerHTML = '<p class="empty-state">No folders are ignored.</p>';
    return;
  }

  for (const dirPath of list) {
    const row = document.createElement('div');
    row.className = 'ignored-type-row';

    const chip = document.createElement('span');
    chip.className = 'ignored-type-chip';
    chip.textContent = dirPath;

    const btnRemove = document.createElement('button');
    btnRemove.className = 'btn-action btn-ignore-remove';
    btnRemove.textContent = 'Remove';
    btnRemove.addEventListener('click', async () => {
      btnRemove.disabled = true;
      const result = await window.api.ignoreFolderRemove(dirPath);
      if (result.ok) {
        renderIgnoredFolders(result.list);
      } else {
        btnRemove.disabled = false;
      }
    });

    row.appendChild(chip);
    row.appendChild(btnRemove);
    ignoredFoldersList.appendChild(row);
  }
}

btnCompare.addEventListener('click', async () => {
  const ids = [...compareChecklist.querySelectorAll('input:checked')].map((cb) => cb.value);
  if (ids.length < 2) return;

  compareResults.innerHTML = '<p class="loading">Comparing…</p>';
  btnCompare.disabled = true;

  const result = await window.api.historyCompare(ids);
  btnCompare.disabled = false;
  compareResults.innerHTML = '';

  if (!result.ok) {
    compareResults.innerHTML = `<p class="error">${result.error}</p>`;
    return;
  }

  const groups = result.groups;

  const warning = document.createElement('p');
  warning.className = 'compare-warning';
  warning.textContent = 'Note: paths reflect the state at the time each scan was saved. Files may have moved or been deleted since.';
  compareResults.appendChild(warning);

  if (!groups || groups.length === 0) {
    const msg = document.createElement('p');
    msg.className = 'empty-state';
    msg.textContent = 'No cross-drive duplicates found between the selected scans.';
    compareResults.appendChild(msg);
    return;
  }

  for (const group of groups) {
    const div = document.createElement('div');
    div.className = 'group';

    const header = document.createElement('div');
    header.className = 'group-header';
    header.textContent =
      `${group.files.length} copies · ${formatBytes(group.size)} each · hash: ${group.hash.slice(0, 12)}…`;
    div.appendChild(header);

    const ul = document.createElement('ul');
    ul.className = 'group-files';
    for (const f of group.files) {
      const li = document.createElement('li');
      li.innerHTML =
        `<span class="file-path">${f.path}</span>
         <span class="file-size compare-origin">${f.scanRoot ? f.scanRoot.split(/[\\/]/).pop() + ' · ' : ''}${formatDate(f.scanDate)}</span>`;
      ul.appendChild(li);
    }
    div.appendChild(ul);
    compareResults.appendChild(div);
  }
});
