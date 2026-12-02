// Build every src/pages/<trang>.css with Tailwind v4 into assets/css/<trang>.css (minified).
//   npm run build          one-off build
//   npm run dev            rebuild on change (HTML or CSS)
import { readdirSync } from 'node:fs';
import { spawn } from 'node:child_process';

const watch = process.argv.includes('--watch');
const pages = readdirSync('src/pages').filter((f) => f.endsWith('.css'));

const run = (file) =>
  new Promise((resolve, reject) => {
    const args = ['@tailwindcss/cli', '-i', `src/pages/${file}`, '-o', `assets/css/${file}`, '--minify'];
    if (watch) args.push('--watch');
    const p = spawn('npx', args, { stdio: watch ? 'inherit' : ['ignore', 'ignore', 'pipe'] });
    let err = '';
    p.stderr?.on('data', (d) => (err += d));
    p.on('exit', (code) => (code === 0 ? resolve() : reject(new Error(`${file}: ${err}`))));
  });

if (watch) {
  pages.forEach(run);
} else {
  for (const f of pages) await run(f);
  console.log(`Built ${pages.length} files → assets/css/`);
}
