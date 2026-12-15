import { execFileSync } from 'node:child_process';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function getSafeRoot() {
  const cwd = process.cwd();
  // Vite truncates filesystem paths containing '#' in URL resolution.
  // On Windows, fall back to the 8.3 short path when the folder name has '#'.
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
      // Fall back to default root if 8.3 short paths are disabled.
    }
  }
  return cwd;
}

export default defineConfig({
  root: getSafeRoot(),
  resolve: {
    preserveSymlinks: true,
  },
  plugins: [react()],
});
