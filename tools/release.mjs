// Puts the finished pages on GitHub as downloads, one release with a page for every world. GitHub runs it after every change on main (.github/workflows/check.yml).
// npm run build && node tools/release.mjs             looks at the pages and says what would happen
//                  node tools/release.mjs --publish   does it (only GitHub's own computers should)
// The links never change: https://github.com/<owner>/<repo>/releases/latest/download/DogsPlanet.html
import { execFileSync } from 'node:child_process'; import { createHash } from 'node:crypto'; import { existsSync, readFileSync } from 'node:fs'; import { WORLDS } from './worlds.mjs';
const publish = process.argv.includes('--publish'), repo = process.env.GITHUB_REPOSITORY, commit = process.env.GITHUB_SHA, gh = (...a) => execFileSync('gh', a, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }); let bad = 0;
const pages = WORLDS.map(({ name, file }) => {
  const d = existsSync(file) ? readFileSync(file) : Buffer.alloc(0), whole = d.length > 3e6 && /<\/html>\s*$/.test(d.subarray(-200).toString()); if (!whole) bad++; console.log(whole ? 'ok  ' : 'BAD ', file.padEnd(20), (d.length / 1e6).toFixed(1), 'MB', whole ? '' : '(missing or cut off)');
  return { name, file, digest: 'sha256:' + createHash('sha256').update(d).digest('hex') };
});
if (bad) process.exit(1); if (!publish) { console.log('All pages are here. --publish would compare them with the downloads and make a release if they are new.'); process.exit(0); }
// What people download now. No release yet is fine, any other trouble is not.
let now = []; try { now = JSON.parse(gh('api', `repos/${repo}/releases/latest`)).assets; } catch (e) { if (!/HTTP 404/.test(e.stderr)) throw e; console.log('There is no release yet.'); }
if (now.length === pages.length && pages.every(p => now.some(a => a.name === p.file && a.digest === p.digest))) { console.log('The downloads are these pages already.'); process.exit(0); }
// When two changes land shortly after each other, only the newest may become the download.
const head = JSON.parse(gh('api', `repos/${repo}/commits/main`)).sha; if (head !== commit) { console.log(`main has moved on to ${head.slice(0, 7)}, whose own check will publish.`); process.exit(0); }
const day = new Date().toISOString().slice(0, 10), tag = `v${day.replaceAll('-', '.')}-${commit.slice(0, 7)}`;
const notes = `Dog's Planet to keep, one file for each world. Download it on a computer and double-click it. It works without internet.\n\n${pages.map(p => `- **${p.name}**: \`${p.file}\``).join('\n')}\n\nOn a phone, play on [the website](https://dogsplanet-nu.vercel.app) instead: a phone usually doesn't run a downloaded page.`;
// gh fills a hidden draft first and shows the release when every page is up, so nobody ever finds half of it
console.log(gh('release', 'create', tag, ...pages.map(p => p.file), '--repo', repo, '--target', commit, '--title', `Dog's Planet, ${day}`, '--notes', notes, '--latest').trim());
