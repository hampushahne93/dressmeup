// packar ihop spelet och ger alla bilder och kläder ett versionsnummer i adressen,
// så att en webbläsare aldrig blandar gamla kläder med nya menyer
import fs from 'fs'; import path from 'path'; import crypto from 'crypto'; import { build } from 'esbuild';
const h = crypto.createHash('sha1'), walk = d => fs.readdirSync(d, { withFileTypes: true }).sort((a, b) => a.name < b.name ? -1 : 1).forEach(e => { const f = path.join(d, e.name); if (e.isDirectory()) walk(f); else { h.update(f); h.update(fs.readFileSync(f)); } });
walk('public/assets'); const v = h.digest('hex').slice(0, 10); await build({ entryPoints: ['src/main.js'], bundle: true, minify: true, format: 'esm', outfile: 'public/app.js', define: { __V__: JSON.stringify(v) } }); console.log('version', v);
