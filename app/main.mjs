// Blanket Fort as an app: the same fort, in one window, with no way out to the internet.
import { app, BrowserWindow, Menu, session, dialog } from 'electron';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = fs.existsSync(path.join(here, 'fort/server')) ? path.join(here, 'fort') : path.join(here, '..');

// Nothing in here may look anything up. The fort's own pages are the only place there is.
app.commandLine.appendSwitch('host-resolver-rules', 'MAP * ~NOTFOUND , EXCLUDE 127.0.0.1');
app.commandLine.appendSwitch('disable-background-networking');
app.commandLine.appendSwitch('disable-component-update');
app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');
if (process.env.FORT_DATA) app.setPath('userData', path.resolve(process.env.FORT_DATA));

let win, fort, home;
const listen = (server) => new Promise((ok, no) => { server.once('error', no); server.listen(0, '127.0.0.1', () => ok(server.address().port)); });

async function open() {
  const { build } = await import(pathToFileURL(path.join(root, 'server/index.mjs')).href);
  const options = { data: path.join(app.getPath('userData'), 'fort'), open: true, onlyHere: true };
  fort = build(options);
  options.publicPort = await listen(fort.main); options.publicContentPort = fort.fort.contentPort = await listen(fort.box);
  home = `http://127.0.0.1:${options.publicPort}`; const box = `http://127.0.0.1:${options.publicContentPort}`;

  const ours = (url) => url.startsWith(`${home}/`) || url.startsWith(`${box}/`), s = session.defaultSession;
  s.webRequest.onBeforeRequest((d, reply) => reply({ cancel: !(ours(d.url) || /^(data|blob|devtools):/.test(d.url)) }));
  s.setPermissionRequestHandler((_, what, reply) => reply(['fullscreen', 'pointerLock'].includes(what)));
  s.setPermissionCheckHandler((_, what) => ['fullscreen', 'pointerLock'].includes(what));
  s.setSpellCheckerEnabled(false);
  app.on('web-contents-created', (_, c) => {
    c.setWindowOpenHandler(() => ({ action: 'deny' }));
    c.on('will-navigate', (e) => { if (!e.url.startsWith(`${home}/`)) e.preventDefault(); });
    c.on('will-attach-webview', (e) => e.preventDefault());
  });

  win = new BrowserWindow({ width: 1280, height: 840, minWidth: 380, minHeight: 560, show: false, backgroundColor: '#1d2350', title: 'Blanket Fort', icon: path.join(here, 'build/icon.png'), autoHideMenuBar: true, webPreferences: { sandbox: true, contextIsolation: true, nodeIntegration: false, spellcheck: false } });
  win.once('ready-to-show', () => { if (!process.env.FORT_TEST) win.maximize(); win.show(); });
  win.on('closed', () => { win = null; });
  await win.loadURL(`${home}/`);
}

const mac = process.platform === 'darwin';
Menu.setApplicationMenu(Menu.buildFromTemplate([
  ...(mac ? [{ role: 'appMenu' }] : []),
  { label: 'Fort', submenu: [{ label: 'Front Door', click: () => win?.loadURL(`${home}/`) }, { label: 'Grown-ups', click: () => win?.loadURL(`${home}/grownups/`) }, { type: 'separator' }, { label: 'Fill the Screen', role: 'togglefullscreen' }, ...(mac ? [] : [{ type: 'separator' }, { role: 'quit' }])] },
  { role: 'editMenu' },
]));

if (!app.requestSingleInstanceLock()) app.quit();
else {
  app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
  app.on('window-all-closed', () => app.quit());
  app.on('will-quit', () => { try { fort?.close(); } catch { /* already closed */ } });
  app.whenReady().then(open).catch((e) => { dialog.showErrorBox('The fort fell down', `${e.message}\n\nTry opening it again. If it keeps happening, tell us at github.com/nearbycoder/blanket-fort/issues`); app.exit(1); });
}
