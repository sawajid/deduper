const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
  openFolder: () => ipcRenderer.invoke('dialog:openFolder'),

  startScan: (opts) => ipcRenderer.invoke('scan:start', opts),

  cancelScan: () => ipcRenderer.send('scan:cancel'),

  onProgress: (cb) => {
    ipcRenderer.on('scan:progress', (_e, count) => cb(count));
  },

  removeProgressListener: () => {
    ipcRenderer.removeAllListeners('scan:progress');
  },

  deleteFile: (filePath) => ipcRenderer.invoke('file:delete', filePath),

  showInFolder: (filePath) => ipcRenderer.send('file:showInFolder', filePath),

  historySave: (scanRoot, records) => ipcRenderer.invoke('history:save', { scanRoot, records }),

  historyList: () => ipcRenderer.invoke('history:list'),

  historyDelete: (id) => ipcRenderer.invoke('history:delete', id),

  historyCompare: (ids) => ipcRenderer.invoke('history:compare', ids),

  ignoreList: () => ipcRenderer.invoke('ignore:list'),
  ignoreAdd: (ext) => ipcRenderer.invoke('ignore:add', ext),
  ignoreRemove: (ext) => ipcRenderer.invoke('ignore:remove', ext),

  ignoreFileList: () => ipcRenderer.invoke('ignore-file:list'),
  ignoreFileAdd: (filePath) => ipcRenderer.invoke('ignore-file:add', filePath),
  ignoreFileRemove: (filePath) => ipcRenderer.invoke('ignore-file:remove', filePath),

  ignoreFolderList: () => ipcRenderer.invoke('ignore-folder:list'),
  ignoreFolderAdd: (dirPath) => ipcRenderer.invoke('ignore-folder:add', dirPath),
  ignoreFolderRemove: (dirPath) => ipcRenderer.invoke('ignore-folder:remove', dirPath),

  settingsGet: (key) => ipcRenderer.invoke('settings:get', key),
  settingsSet: (key, value) => ipcRenderer.invoke('settings:set', { key, value }),

  onPathError: (cb) => ipcRenderer.on('settings:pathError', (_e, msg) => cb(msg)),
  removePathErrorListener: () => ipcRenderer.removeAllListeners('settings:pathError'),
});
