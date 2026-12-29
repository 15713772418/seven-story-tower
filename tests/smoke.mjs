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
  for (const m of source.matchAll(/(?<!\w)(?:\$|getElementById|put|show|on)\('([^']+)'\s*[,)]/g))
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
      const tower=UI.tower, canvas=tower.canvas;
      check(tower.bases.length===7 && canvas.width && (innerWidth===390 ? tower.ctx : tower.gl?.info.render.calls),'tower render');
      check(tower.bases.every((b,i,all)=>b.geometry.type==='CylinderGeometry' &&
        b.geometry.parameters.radialSegments>=32 && (!i || b.geometry.parameters.radiusTop<all[i-1].geometry.parameters.radiusTop)), 'round tapered tower');
      check(tower.bases.every(b=>b.parent.children.length>14),'furnished rooms');
      const pointer=(el,type,x,y)=>{
        const rect=el.getBoundingClientRect();
        el.dispatchEvent(new PointerEvent('pointer'+type,{pointerId:5,clientX:rect.left+x,clientY:rect.top+y}));
      };
      const press=obj=>{
        const xy=tower.project(obj);
        pointer(canvas,'down',...xy);
        pointer(canvas,'up',...xy);
      };
      function settle(){
        if(tower.flight)tower.flight.start-=600;
        tower.draw();
      }
      check(tower.room===1 && get('screen-game').clientWidth===innerWidth,'immersive room');
      click('#view');settle();
      const before=tower.camera.position.clone();
      pointer(canvas,'down',50,50);
      pointer(canvas,'move',160,85);
      pointer(canvas,'up',160,85);
      check(before.distanceTo(tower.camera.position)>1 && before.y!==tower.camera.position.y,'drag');
      const zoom=tower.camera.zoom;
      canvas.dispatchEvent(new WheelEvent('wheel',{deltaY:-100}));
      check(tower.camera.zoom>zoom,'zoom');
      click('.view-tools button:last-child');settle();
      check(tower.room===1,'focus');
      click('.view-tools button');settle();
      press(tower.bases[0].parent);settle();
      check(tower.room===1,'enter');
      function place(i){
        click('#place button:nth-of-type('+(i%4+1)+')');
        settle();
        const row=Storage.loadAuto().floorRecords[Math.floor(i/3)+1][i%3];
        if(i>0 && i<4){
          press(tower.gems.find(o=>o.userData.record.id===row.id));
          const detail=get('records').querySelector('.selected-record')?.textContent || '';
          check(detail.includes(row.placementLabel) && detail.includes(row.dialogueSnapshot[0].text),'inspect '+row.placementSpot);
          click('#memories button');
        }
        check(row.placementSpot===['table','desk','wall','shelf'][i%4] && row.dialogueSnapshot.length>=3,'placed');
      }
      function task(){
        settle();
        for(let i=0;i<10 && !get('talk').classList.contains('is-hidden');i++)click('#talk');
        check(!get('ui-event-whisper').textContent.includes('[object Object]'),'task prompt');
        const btn=(i=1)=>click('#task .board button:nth-of-type('+i+')');
        check(!get('ui-choices-list').getClientRects().length,'gated');
        switch(UI.engine.state.bodyFloor){
          case 1:btn();btn(2);break;
          case 2:btn();btn();btn();btn();break;
          case 3:
            for(let i=0;i<10;i++)click('#task .board div:nth-child('+(i%3+1)+') button:last-child');
            break;
          case 4:
            for(const b of document.querySelectorAll('#task button'))if(/自责|攀比/.test(b.textContent))b.click();
            break;
          case 5:{
            const c=document.querySelector('#task canvas');
            pointer(c,'down',0,12);
            pointer(c,'move',c.clientWidth,18);
            pointer(c,'move',0,75);
            break;
          }
          case 6:btn();btn(2);btn();btn();break;
          case 7:for(let i=1;i<=4;i++)btn(i);
        }
        fits();
      }
      task();
      click('#ui-choices-list button');
      place(0);
      check(Storage.loadAuto().floorRecords[1][0].actionSummary.includes('小熊'),'saved action');
      pointer(canvas,'move',...tower.project(tower.gems[0]));
      check(tower.tip.textContent.includes(tower.gems[0].userData.record.title),'hover');
      press(tower.gems[0]);
      check(get('records').querySelector('.selected-record')?.textContent.includes('小熊'),'memory');
      click('#memories button');
      click('#btn-next-step');
      click('#btn-open-saves');
      check(Storage.listSlots().every(x=>x===null),'empty slots');
      click('#save-slots-list button');
      click('#modal-saves .btn-close');
      click('#view');settle();
      press(tower.gems[0]);
      check(get('records').textContent.includes('桌子上'),'external memory');
      click('#memories button');
      press(tower.heart);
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
        task();
        click('#ui-choices-list button:last-child');
        place(i);
        click('#btn-next-step');
      }
      check(Storage.loadAuto().finished && get('ending-title').textContent===Storage.loadAuto().ending.title,'ending');
      fits();
      click('#review');
      check(get('records').children.length===21 && get('records').textContent.includes('事业4 / 热爱3 / 陪伴3'),'all records');
      click('#memories button');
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
        task();
        click('#ui-choices-list button:last-child');
        place(i);
        click('#btn-next-step');
      }
      check(tower.mist.material.color.equals(new THREE.Color(0x96dfff)) && get('ui-sync-rate').textContent==='80%','lag');
      click('#btn-open-floating-top');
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
    const result = execFileSync(browser,['--headless',...(width===390?['--disable-webgl']:['--use-angle=swiftshader','--enable-unsafe-swiftshader']),'--no-first-run','--disable-background-networking',
      '--user-data-dir='+join(dir,'profile'+width),'--virtual-time-budget=500','--dump-dom',pathToFileURL(frame).href],
      {encoding:'utf8',timeout:90000,windowsHide:true,stdio:['ignore','pipe','pipe']});
    assert.ok(result.includes('>SMOKE_PASS '+width+'</body>'),result.slice(-750));
    console.log(result.match(/SMOKE_PASS \d+/)[0]);
  }
} finally {
  rmSync(dir,{recursive:true,force:true,maxRetries:5});
}
