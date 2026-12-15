import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

const rootDir = process.cwd();
const venvPython = resolve(rootDir, '.venv/bin/python');
const pythonBin = existsSync(venvPython) ? venvPython : 'python3';
const viteBin = resolve(rootDir, 'node_modules/.bin/vite');
const isPreview = process.argv.includes('--preview');

const children = [];
let shuttingDown = false;

function startProcess(label, command, args) {
  const child = spawn(command, args, {
    cwd: rootDir,
    stdio: ['inherit', 'pipe', 'pipe'],
    env: process.env,
  });

  child.stdout.on('data', (chunk) => {
    process.stdout.write(`[${label}] ${chunk}`);
  });

  child.stderr.on('data', (chunk) => {
    process.stderr.write(`[${label}] ${chunk}`);
  });

  child.on('exit', (code, signal) => {
    if (!shuttingDown) {
      shuttingDown = true;
      for (const other of children) {
        if (other !== child && !other.killed) {
          other.kill('SIGTERM');
        }
      }
      process.exit(code ?? (signal ? 1 : 0));
    }
  });

  children.push(child);
  return child;
}

function shutdown() {
  if (shuttingDown) return;
  shuttingDown = true;
  for (const child of children) {
    if (!child.killed) {
      child.kill('SIGTERM');
    }
  }
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

startProcess('backend', pythonBin, [
  '-m',
  'uvicorn',
  'backend.main:app',
  '--host',
  '127.0.0.1',
  '--port',
  '8000',
  ...(isPreview ? [] : ['--reload']),
]);

startProcess(
  'frontend',
  viteBin,
  isPreview
    ? ['preview', '--host', '127.0.0.1', '--port', '4173']
    : ['--host', '127.0.0.1', '--port', '5173'],
);
