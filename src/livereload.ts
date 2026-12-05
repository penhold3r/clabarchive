import * as fs from 'node:fs';
import * as path from 'node:path';
import type { Request, Response } from 'express';

let version = Date.now();

export function livereloadEndpoint(_req: Request, res: Response): void {
  res.json({ version });
}

export function watchForChanges(dirs: string[]): void {
  for (const dir of dirs) {
    if (!fs.existsSync(dir)) continue;
    fs.watch(dir, { recursive: true }, (_event, filename) => {
      if (!filename) return;
      const ext = path.extname(filename);
      if (['.ts', '.css', '.html'].includes(ext)) {
        version = Date.now();
      }
    });
  }
}

export const livereloadScript = `
<script>
  (function() {
    var lastVersion = null;
    setInterval(function() {
      fetch('/__livereload').then(function(r) { return r.json(); }).then(function(data) {
        if (lastVersion && data.version !== lastVersion) location.reload();
        lastVersion = data.version;
      }).catch(function() {});
    }, 1500);
  })();
</script>
`;
