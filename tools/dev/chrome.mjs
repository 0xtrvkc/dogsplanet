// The browser that the tools take pictures with. It finds Playwright by itself: where PW points (a package.json next to an installed playwright-core), or installed in this project or for the whole computer.
// It uses the installed Chrome with the graphics card on Windows, and any Chromium elsewhere, for example on a cloud computer without a graphics card. There pictures look the same but take longer, and speeds measured there say nothing about real devices.
import { createRequire } from 'node:module';
const from = [process.env.PW, import.meta.url].filter(Boolean).map(createRequire); let pw;
for (const need of from) for (const name of ['playwright-core', 'playwright']) try { pw ||= need(name); } catch (e) { if (e.code !== 'MODULE_NOT_FOUND') throw e; }
if (!pw) { console.error('The picture tools need Playwright. Install it once with:\n  npm install --no-save playwright && npx playwright install chromium'); process.exit(1); }
const plain = ({ args = [], channel, ...o } = {}) => ({ ...o, args: [...args.filter(a => !/angle|gpu/.test(a)), '--enable-unsafe-swiftshader'] });
export const chromium = { launch: o => process.platform === 'win32' ? pw.chromium.launch(o).catch(() => pw.chromium.launch(plain(o))) : pw.chromium.launch(plain(o)).catch(() => pw.chromium.launch({ ...plain(o), channel: 'chrome' })) };
