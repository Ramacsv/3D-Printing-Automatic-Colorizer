const { spawn } = require('node:child_process');
const { setTimeout: delay } = require('node:timers/promises');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const viteBin = path.join(root, 'node_modules', 'vite', 'bin', 'vite.js');
const electronBin = require('electron');
const vite = spawn(process.execPath, [viteBin, '--host', '127.0.0.1'], {
  cwd: root,
  stdio: 'inherit'
});

let electron;
let stopping = false;

async function waitForVite() {
  for (let attempt = 0; attempt < 100; attempt += 1) {
    if (vite.exitCode !== null) throw new Error(`Vite exited with code ${vite.exitCode}`);
    try {
      const response = await fetch('http://127.0.0.1:5173');
      if (response.ok) return;
    } catch {
      await delay(100);
    }
  }
  throw new Error('Vite did not start within 10 seconds');
}

function stop() {
  if (stopping) return;
  stopping = true;
  vite.kill();
  if (electron && electron.exitCode === null) electron.kill();
}

process.on('SIGINT', stop);
process.on('SIGTERM', stop);

waitForVite().then(() => {
  electron = spawn(electronBin, [root], { cwd: root, stdio: 'inherit' });
  electron.on('exit', (code) => {
    if (!stopping) process.exitCode = code ?? 0;
    stop();
  });
}).catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
  stop();
});
