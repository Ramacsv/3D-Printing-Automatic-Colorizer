const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('chromaForge', {
  saveFile: (request) => ipcRenderer.invoke('save-colorized-file', request),
  platform: process.platform
});
