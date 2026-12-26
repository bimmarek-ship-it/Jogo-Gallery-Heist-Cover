const { app, BrowserWindow } = require('electron');
app.whenReady().then(() => {
  const win = new BrowserWindow({ width: 1100, height: 800, autoHideMenuBar: true, backgroundColor: '#14121a' });
  win.loadFile('index.html');
});
app.on('window-all-closed', () => app.quit());
