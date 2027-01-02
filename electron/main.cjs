const { app, BrowserWindow, dialog, ipcMain } = require('electron');
const fs = require('node:fs/promises');
const path = require('node:path');

const isDev = !app.isPackaged;

function createWindow() {
  const window = new BrowserWindow({
    width: 1480,
    height: 940,
    minWidth: 1050,
    minHeight: 700,
    backgroundColor: '#101114',
    title: 'ChromaForge',
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });

  if (isDev) {
    window.loadURL('http://127.0.0.1:5173');
  } else {
    window.loadFile(path.join(__dirname, '..', 'dist', 'index.html'));
  }
}

const exportDialogLabels = {
  en: { title: 'Export colorized model', filter: '3D model' },
  de: { title: 'Koloriertes Modell exportieren', filter: '3D-Modell' },
  fr: { title: 'Exporter le modèle colorisé', filter: 'Modèle 3D' },
  zh: { title: '导出已着色模型', filter: '3D 模型' },
  es: { title: 'Exportar modelo coloreado', filter: 'Modelo 3D' },
  ja: { title: 'カラー化したモデルを書き出す', filter: '3Dモデル' },
  ko: { title: '색칠된 모델 내보내기', filter: '3D 모델' }
};

ipcMain.handle('save-colorized-file', async (_event, { defaultPath, data, locale }) => {
  const labels = exportDialogLabels[locale] || exportDialogLabels.en;
  const result = await dialog.showSaveDialog({
    title: labels.title,
    defaultPath,
    filters: [{ name: labels.filter, extensions: [path.extname(defaultPath).slice(1)] }]
  });
  if (result.canceled || !result.filePath) return { canceled: true };

  await fs.writeFile(result.filePath, Buffer.from(data));
  return { canceled: false, filePath: result.filePath };
});

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
