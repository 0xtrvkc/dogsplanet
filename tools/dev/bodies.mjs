// The bodies of the Gluta Story dogs as they stand at the end of the single page, for pages that show the turntable (view.js) without the game.
import { gzipSync } from 'node:zlib'; import { existsSync, readFileSync, readdirSync } from 'node:fs';
export const bodies = (existsSync('src/gluta') ? readdirSync('src/gluta') : []).filter(f => f.endsWith('.bin')).map(f => `<script type="text/plain" id="body-${f.slice(0, -4)}">${gzipSync(readFileSync('src/gluta/' + f)).toString('base64')}</script>`).join('');
