import { execFileSync, spawn } from 'node:child_process';
import path from 'node:path';

function getSafeCwd() {
  const cwd = process.cwd();
  if (process.platform === 'win32' && cwd.includes('#')) {
    try {
      const shortPath = execFileSync(
        'cmd',
        ['/c', 'for %I in (.) do @echo %~sI'],
        { cwd, encoding: 'utf8' }
      ).trim();
      if (shortPath && !shortPath.includes('#')) {
        return shortPath;
      }
    } catch {
      // Fall back to current directory if 8.3 short paths are disabled.
    }
  }
  return cwd;
}

const safeCwd = getSafeCwd();
const viteBin = path.join(safeCwd, 'node_modules', 'vite', 'bin', 'vite.js');
const args = [
  '--preserve-symlinks',
  '--preserve-symlinks-main',
  viteBin,
  ...process.argv.slice(2),
];

const child = spawn(process.execPath, args, {
  cwd: safeCwd,
  stdio: 'inherit',
});

child.on('exit', (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
  } else {
    process.exit(code ?? 0);
  }
});
