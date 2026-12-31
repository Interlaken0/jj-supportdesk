// Dev/preview launcher for JJ SupportDesk.
// This machine sets ELECTRON_RUN_AS_NODE=1 globally, which makes
// electron.exe run as plain Node (see AGENTS.md, environment quirks).
// Removing it here, before electron-vite spawns Electron, means
// `npm run dev` and `npm start` work in every shell with no prefix.

delete process.env.ELECTRON_RUN_AS_NODE;

const { spawn } = require('node:child_process');
const path = require('node:path');

const mode = process.argv[2] === 'preview' ? 'preview' : 'dev';
const bin = path.join(__dirname, '..', 'node_modules', 'electron-vite', 'bin', 'electron-vite.js');
const child = spawn(process.execPath, [bin, mode], { stdio: 'inherit' });
child.on('exit', (code) => process.exit(code ?? 0));
