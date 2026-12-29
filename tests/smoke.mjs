// Node 22+, Chromium. Set CHROME_PATH if installed outside the usual locations.
import assert from 'node:assert/strict';
import {existsSync, readFileSync, mkdtempSync, writeFileSync, rmSync, cpSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {execFileSync} from 'node:child_process';

const root = fileURLToPath(new URL('../',import.meta.url));
const html = readFileSync(join(root,'index.html'),'utf8');
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
assert.equal(new Set(ids).size,ids.length);
assert.doesNotMatch(html,/type=["']module/);
const paths = [...html.matchAll(/(?:src|href)="([^"]+)"/g)].map(m=>m[1]);
assert.ok(paths.includes('css/style.css'));
for (const path of paths) {
  const source = readFileSync(join(root,path),'utf8');
  if (!path.endsWith('.js')) continue;
  assert.doesNotMatch(source,/^\s*(?:import|export)\b/m);
  for (const m of source.matchAll(/(?:\$|getElementById|put|show|on)\('([^']+)'\s*[,)]/g))
    assert.ok(ids.includes(m[1]),path+' #'+m[1]);
}

// Run inside a disposable offline copy. Fail on missing dynamic IDs or uncaught errors.
function smoke() {
  const errors = [];
  window.onerror = message=>{ errors.push(message); };
  const get = document.getElementById.bind(document);
  const check = (ok,msg)=>{ if (!ok) throw Error(msg); };
  document.getElementById = id=>{
    check(get(id),'missing #'+id);
    return get(id);
  };
  addEventListener('DOMContentLoaded',()=>{
    try {
      const click = selector=>{
        const el = document.querySelector(selector);
        check(el?.getClientRects().length && !el.disabled && !el.closest('[inert]'),selector);
        el.click();
        check(!errors.length,errors.join(' '));
      };
      const fits = ()=>check(document.documentElement.scrollWidth<=innerWidth,'overflow '+innerWidth);
      const {UI,Storage} = window.TowerGame;
      fits();
      click('.js-toggle-audio');
      click('#btn-new-game');
      fits();
      check(document.querySelectorAll('#tower-stage text').length===7,'tower');
      click('#ui-choices-list button');
      click('#btn-next-step');
      click('#btn-open-saves');
      check(Storage.listSlots().every(x=>x===null),'empty slots');
      click('#save-slots-list button');
      click('#modal-saves .btn-close');
      click('.heart');
      click('#btn-next-quote');
      const saved = Storage.loadAuto();
      check(saved.inFloatingRoom && saved.floatingRoomUsesOnFloor===1,'entry');
      UI.start(Storage.importSaveJSON(Storage.exportSaveJSON(saved)));
      click('#floating-choices-list button');
      click('#btn-floating-leave-after');
      check(!Storage.loadAuto().inFloatingRoom && get('btn-enter-floating').disabled,'leave');
      click('#btn-back-title');
      click('#btn-continue-game');
      for (let i=1;i<21;i++) {
        click('#ui-choices-list button:last-child');
        click('#btn-next-step');
      }
      check(Storage.loadAuto().finished && get('ending-title').textContent===Storage.loadAuto().ending.title,'ending');
      fits();
      click('#btn-ending-collection');
      click('[data-tab=keepsakes]');
      check(get('tab-panel-keepsakes').textContent.includes('半截彩虹蜡笔'),'relic');
      click('#modal-collection .btn-close');
      click('#btn-ending-title');
      click('#btn-title-load');
      click('#save-slots-list button:nth-of-type(2)');
      check(Storage.loadAuto().turn===1,'load');
      click('#btn-back-title');
      window.confirm = ()=>true;
      click('#btn-new-game');
      click('#btn-open-floating-top');
      click('#btn-close-floating');
      check(get('btn-enter-floating').disabled,'early exit consumes visit');
      for (let i=0;i<3;i++) {
        click('#ui-choices-list button:last-child');
        click('#btn-next-step');
      }
      check(document.querySelector('.thread.mist') && get('ui-sync-rate').textContent==='80%','lag');
      click('#btn-enter-floating');
      check(Storage.loadAuto().bodyFloor===2 && Storage.loadAuto().inFloatingRoom,'next floor visit');
      parent.postMessage('SMOKE_PASS '+innerWidth,'*');
    } catch (error) {
      parent.postMessage('SMOKE_FAIL '+error.stack+' '+errors.join(' '),'*');
    }
  });
}
const browser = [process.env.CHROME_PATH,'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe','/usr/bin/chromium','/usr/bin/google-chrome',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(x=>x && existsSync(x));
assert.ok(browser,'Set CHROME_PATH to a Chromium executable');
const dir = mkdtempSync(join(tmpdir(),'tower-test-'));
try {
  for (const folder of ['css','js']) cpSync(join(root,folder),join(dir,folder),{recursive:true});
  const file = join(dir,'index.html');
  writeFileSync(file,html.replace('</body>',()=>'<script>('+smoke+')()</script></body>'));
  for (const width of [1280,390]) {
    const frame = join(dir,'frame.html');
    writeFileSync(frame,`<!doctype html><script>onmessage=e=>document.body.textContent=e.data</script>
      <iframe src="index.html" width="${width}" height="900"></iframe>`);
    const result = execFileSync(browser,['--headless','--disable-gpu','--no-first-run','--disable-background-networking',
      '--user-data-dir='+join(dir,'profile'+width),'--virtual-time-budget=500','--dump-dom',pathToFileURL(frame).href],
      {encoding:'utf8',timeout:30000,windowsHide:true,stdio:['ignore','pipe','pipe']});
    assert.ok(result.includes('>SMOKE_PASS '+width+'</body>'),result.slice(-750));
    console.log(result.match(/SMOKE_PASS \d+/)[0]);
  }
} finally {
  rmSync(dir,{recursive:true,force:true,maxRetries:5});
}
