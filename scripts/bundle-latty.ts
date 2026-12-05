import * as esbuild from 'esbuild';
import * as path from 'node:path';
import * as fs from 'node:fs';

const ROOT = path.resolve(import.meta.dirname, '..');
const outDir = path.join(ROOT, 'public', 'js');

fs.mkdirSync(outDir, { recursive: true });

await esbuild.build({
  entryPoints: [path.join(ROOT, 'node_modules', '@latty-ds', 'web', 'dist', 'index.js')],
  bundle: true,
  format: 'esm',
  outfile: path.join(outDir, 'latty.js'),
  minify: true,
  sourcemap: false
});

console.log('Bundled Latty web components → public/js/latty.js');
