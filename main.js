const { app, BrowserWindow, shell } = require('electron');

app.whenReady().then(() => {
  const win = new BrowserWindow({
    width: 1280,
    height: 850,
    title: 'روزنگار | برنامه‌ریز شخصی (seolands.ir)',
    autoHideMenuBar: true,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true
    }
  });

  win.loadFile('rooznegar-planner.html');

  // باز کردن لینک‌های خارجی (مثل seolands.ir) در مرورگر اصلی کاربر
  win.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: 'deny' };
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});