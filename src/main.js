const { app, BrowserWindow, ipcMain, dialog, shell, Menu } = require('electron');
const path = require('path');
const fsp = require('fs').promises;
const scanner = require('./scanner');
const historyStore = require('./historyStore');
const settingsStore = require('./settingsStore');

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1100,
    height: 750,
    icon: path.join(__dirname, '..', 'assets', 'icon.png'),
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  mainWindow.loadFile(path.join(__dirname, 'renderer', 'index.html'));
}

async function validateHistoryPath(dirPath) {
  if (!dirPath) return { valid: false, error: 'Path is empty.' };
  try {
    await fsp.mkdir(dirPath, { recursive: true });
    const testFile = path.join(dirPath, '.write-test');
    await fsp.writeFile(testFile, '');
    await fsp.unlink(testFile);
    return { valid: true };
  } catch (err) {
    return { valid: false, error: `Cannot write to path: ${err.message}` };
  }
}

app.whenReady().then(async () => {
  Menu.setApplicationMenu(null);
  const defaultHistoryPath = path.join(app.getPath('userData'), 'scan-history');
  settingsStore.setSettingsPath(path.join(app.getPath('userData'), 'settings.json'));
  settingsStore.setDefaultHistoryPath(defaultHistoryPath);
  createWindow();

  // Startup path validation — emit error event after window is ready
  const configuredPath = settingsStore.getHistoryPath();
  if (configuredPath) {
    const check = await validateHistoryPath(configuredPath);
    if (!check.valid) {
      mainWindow.webContents.once('did-finish-load', () => {
        mainWindow.webContents.send('settings:pathError', check.error);
      });
    }
  }
});

app.on('window-all-closed', () => {
  app.quit();
});

// Folder picker
ipcMain.handle('dialog:openFolder', async () => {
  const result = await dialog.showOpenDialog(mainWindow, {
    properties: ['openDirectory'],
  });
  return result.canceled ? null : result.filePaths[0];
});

// Start scan
ipcMain.handle('scan:start', async (event, { folder, minBytes, maxBytes, findNameDuplicates }) => {
  try {
    const ignoredExts = new Set(settingsStore.getIgnoredExtensions());
    const ignoredFiles = new Set(settingsStore.getIgnoredFiles());
    const ignoredFolders = settingsStore.getIgnoredFolders();
    const { contentDuplicates, nameDuplicates, cancelled } = await scanner.scan(
      folder,
      { minBytes, maxBytes, ignoredExts, ignoredFiles, ignoredFolders, findNameDuplicates: !!findNameDuplicates },
      (count) => {
        if (!mainWindow.isDestroyed()) {
          mainWindow.webContents.send('scan:progress', count);
        }
      }
    );
    if (cancelled) return { ok: true, cancelled: true, contentDuplicates: [], nameDuplicates: [] };
    return { ok: true, contentDuplicates, nameDuplicates };
  } catch (err) {
    return { ok: false, error: err.message };
  }
});

// Settings: get
ipcMain.handle('settings:get', (_event, key) => {
  return settingsStore.getSetting(key, null);
});

// Settings: set (validates historyPath before persisting)
ipcMain.handle('settings:set', async (_event, { key, value }) => {
  if (key === 'historyPath') {
    const check = await validateHistoryPath(value);
    if (!check.valid) return { ok: false, error: check.error };
  }
  try {
    await settingsStore.setSetting(key, value);
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err.message };
  }
});

// Ignore list: list
ipcMain.handle('ignore:list', () => {
  return settingsStore.getIgnoredExtensions();
});

// Ignore list: add
ipcMain.handle('ignore:add', async (_event, ext) => {
  try {
    const list = await settingsStore.addIgnoredExtension(ext);
    return { ok: true, list };
  } catch (err) {
    return { ok: false, error: err.message };
  }
});

// Ignore list: remove
ipcMain.handle('ignore:remove', async (_event, ext) => {
  try {
    const list = await settingsStore.removeIgnoredExtension(ext);
    return { ok: true, list };
  } catch (err) {
    return { ok: false, error: err.message };
  }
});

// Ignore file: list
ipcMain.handle('ignore-file:list', () => {
  return settingsStore.getIgnoredFiles();
});

// Ignore file: add
ipcMain.handle('ignore-file:add', async (_event, filePath) => {
  try {
    const list = await settingsStore.addIgnoredFile(filePath);
    return { ok: true, list };
  } catch (err) {
    return { ok: false, error: err.message };
  }
});

// Ignore file: remove
ipcMain.handle('ignore-file:remove', async (_event, filePath) => {
  try {
    const list = await settingsStore.removeIgnoredFile(filePath);
    return { ok: true, list };
  } catch (err) {
    return { ok: false, error: err.message };
  }
});

// Ignore folder: list
ipcMain.handle('ignore-folder:list', () => {
  return settingsStore.getIgnoredFolders();
});

// Ignore folder: add
ipcMain.handle('ignore-folder:add', async (_event, dirPath) => {
  try {
    const list = await settingsStore.addIgnoredFolder(dirPath);
    return { ok: true, list };
  } catch (err) {
    return { ok: false, error: err.message };
  }
});

// Ignore folder: remove
ipcMain.handle('ignore-folder:remove', async (_event, dirPath) => {
  try {
    const list = await settingsStore.removeIgnoredFolder(dirPath);
    return { ok: true, list };
  } catch (err) {
    return { ok: false, error: err.message };
  }
});

// Cancel scan
ipcMain.on('scan:cancel', () => {
  scanner.cancel();
});

// Delete file (to Recycle Bin)
ipcMain.handle('file:delete', async (_event, filePath) => {
  try {
    await shell.trashItem(filePath);
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err.message };
  }
});

// Show file in Explorer
ipcMain.on('file:showInFolder', (_event, filePath) => {
  shell.showItemInFolder(filePath);
});

// History: save
ipcMain.handle('history:save', async (_event, { scanRoot, records }) => {
  try {
    const id = await historyStore.saveScan(scanRoot, records);
    return { ok: true, id };
  } catch (err) {
    return { ok: false, error: err.message };
  }
});

// History: list
ipcMain.handle('history:list', async () => {
  try {
    const scans = await historyStore.listScans();
    return { ok: true, scans };
  } catch (err) {
    return { ok: false, error: err.message };
  }
});

// History: delete
ipcMain.handle('history:delete', async (_event, id) => {
  try {
    await historyStore.deleteScan(id);
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err.message };
  }
});

// History: compare
ipcMain.handle('history:compare', async (_event, ids) => {
  try {
    if (!ids || ids.length < 2) {
      return { ok: false, error: 'Select at least two scans to compare.' };
    }

    // Load index to get scan metadata (root, date) for each id
    const allScans = await historyStore.listScans();
    const scanMeta = Object.fromEntries(allScans.map((s) => [s.id, s]));

    // Load hash maps for all selected scans
    const hashMaps = await Promise.all(ids.map((id) => historyStore.loadScanHashes(id)));

    // Intersect: find hashes present in ALL selected scans
    const [first, ...rest] = hashMaps;
    const groups = [];

    for (const [hash, firstEntry] of first) {
      const allEntries = [{ scanId: ids[0], paths: firstEntry.paths, size: firstEntry.size }];
      let inAll = true;

      for (let i = 0; i < rest.length; i++) {
        const entry = rest[i].get(hash);
        if (!entry) { inAll = false; break; }
        allEntries.push({ scanId: ids[i + 1], paths: entry.paths, size: entry.size });
      }

      if (!inAll) continue;

      const files = allEntries.flatMap(({ scanId, paths }) => {
        const meta = scanMeta[scanId] || {};
        return paths.map((p) => ({ path: p, scanRoot: meta.root, scanDate: meta.timestamp }));
      });

      groups.push({ hash, size: firstEntry.size, files });
    }

    return { ok: true, groups };
  } catch (err) {
    return { ok: false, error: err.message };
  }
});
