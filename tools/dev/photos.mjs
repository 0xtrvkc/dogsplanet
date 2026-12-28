// Eight portraits of one dog on one picture, to hold next to photos of the real one. node tools/dev/photos.mjs dog out.png   (build first)
import { page } from '../worlds.mjs';
import { chromium } from './chrome.mjs'; import { readFileSync } from 'node:fs';
const [dog,out,only]=process.argv.slice(2),html=page();
const b=await chromium.launch({channel:'chrome',args:['--use-angle=d3d11','--enable-gpu','--ignore-gpu-blocklist']}),p=await (await b.newContext({viewport:{width:560,height:560}})).newPage();p.on('pageerror',e=>console.log('ERR',e.stack.slice(0,500)));p.on('console',m=>m.type()==='error'&&console.log('!',m.text().slice(0,900)));
const extra=`<script>${readFileSync('test/bot.js','utf8')}</script>`;
await p.route('**/*',r=>r.request().url().startsWith('http://x.test')?r.fulfill({contentType:'text/html',body:readFileSync(html,'utf8')+extra}):r.continue());await p.goto('http://x.test/?bot');await p.waitForFunction(()=>document.getElementById('run').textContent==='Run!',null,{timeout:60000});
const D=dog, S=[[0,1.05,2.2,1.02,.5],[.65,1.15,2.2,1.02,.5],[1.571,1.1,2.2,1.02,.45],[.25,.55,2.3,.98,.5],[1.571,.8,4.2,.68,0],[.7,1.1,4.2,.68,0],[0.35,1.1,4.2,.7,0,'sit'],[3.14,1.6,4.6,.8,0,'run',{hat:1}]];
const pics=[];for(let i=0;i<S.length;i++){if(only&&!only.split(',').includes(''+i))continue;await p.evaluate(a=>photo(...a),[D,...S[i].slice(0,5),S[i][5]||'none',S[i][6]||{bare:i===4||i===5}]);pics.push((await p.screenshot({scale:'css'})).toString('base64'));}
const q=await b.newPage({viewport:{width:Math.min(4,pics.length)*560,height:Math.ceil(pics.length/4)*560}});await q.setContent('<body style="margin:0;display:flex;flex-wrap:wrap">'+pics.map(x=>`<img src="data:image/png;base64,${x}" width=560>`).join(''));await q.screenshot({path:out});await b.close();
