(function (game) {
  'use strict';
  const {STORY_DATA: story, Storage: store, Audio: sound} = game;
  const engine = new game.Engine(story, store);
  const $ = id => document.getElementById(id);
  const all = selector => document.querySelectorAll(selector);
  const put = (id, text) => { $(id).textContent = text; };
  const show = (id, visible) => $(id).classList.toggle('is-hidden', !visible);
  const on = (id, action) => { $(id).onclick = action; };
  const stats = {happiness:'幸福感', vitality:'活力', insight:'觉察'};
  const quotes = story.floatingRoom.ambientQuotes;
  const relics = new Map();
  for (const event of [...Object.values(story.events).flat(), ...story.floatingRoomEvents]) {
    for (const {keepsake:k} of event.choices) if (k) relics.set(k.id,k);
  }
  const tower = new game.TowerRenderer($('tower-stage'), enter, memories);
  const {homes,spots,lines}=game.Homes;
  const now=s=>/now|present|current|现在|此刻|如今/i.test(s);
  const speaker=(s,f)=>now(s)?'现在的我':story.floors[f-1].pastSelfName || '那时的我';
  let task,activeFloor;
  tower.onView=f=>{
    document.body.classList.toggle('outside',!f);
    document.body.classList.toggle('visiting',!!f && f!==activeFloor);
    put('view',!f || f!==activeFloor?'回到当前家园':'塔外全景');
    put('nav-stage-pill',(f||activeFloor)+'F · '+homes[(f||activeFloor)-1]);
  };
  on('view',()=>tower.fly(tower.room===activeFloor?0:activeFloor));
  on('album',()=>memories(tower.room));
  function say(d){
    tower.speaking=now(d.speaker)?0:1;
    put('ui-whisper-speaker',(tower.speaking?'🌱 ':'🌞 ')+speaker(d.speaker,activeFloor));
    put('ui-event-whisper',d.text);
  }
  function memories(floor, selected) {
    const rows = floor ? engine.state.floorRecords[floor] : Object.values(engine.state.floorRecords).flat();
    put('memory-title',(floor ? floor+'F · '+story.floors[floor-1].stage : '七层')+' 记忆展柜');
    const cards = rows.map(r=>{
      const lag = r.bodyFloor-r.spiritFloor;
      const node = card(r.floor+'F · '+r.title, r.taskName+' · '+r.actionSummary);
      const prop=story.events[r.floor].find(e=>e.id===r.eventId)?.placement?.propLabel;
      node.append(element('strong',r.floor+'F '+r.placementLabel+(prop?' · '+prop:'')),
        ...r.dialogueSnapshot.map(d=>element('p',speaker(d.speaker,r.floor)+'「'+d.text+'」')));
      node.append(element('strong','我选择了「'+r.choiceText+'」'),element('p',r.outcome),
        element('p',r.bodyFloor ? (r.keepsake ? '信物 '+r.keepsake.icon+r.keepsake.name : '未获得新信物')+
          ' · 抉择后肉体 '+r.bodyFloor+'F / 精神 '+r.spiritFloor+'F · '+(lag?'相距 '+lag+' 层':'身心同频') : '旧存档未记录信物与身心位置'));
      if (r.id===selected) node.className='selected-record';
      return node;
    });
    $('records').replaceChildren(...(cards.length ? cards : ['这一层还没有留下记忆。']));
    open('memories');
    $('records').querySelector('.selected-record')?.scrollIntoView({block:'nearest'});
  }
  on('review',()=>memories());
  let modal, previousFocus, quoteIndex = 0;

  function element(tag, text, action) {
    const node = document.createElement(tag);
    node.textContent = text;
    if (action) node.onclick = action;
    return node;
  }
  function toast(text) {
    const note = element('div',text);
    $('toast-container').append(note);
    setTimeout(()=>note.remove(),2700);
  }
  function open(id) {
    previousFocus = document.activeElement;
    modal = id;
    show(id,true);
    $('app').inert = true;
    document.body.classList.add('locked');
    $(id).querySelector('.modal-card').scrollTop = 0;
    $(id).querySelector('button').focus();
  }
  function close() {
    if (!modal) return;
    if (modal === 'modal-floating') {
      if (engine.leaveFloatingRoom()) dashboard();
      sound.playFloatingRoomLeave();
    }
    show(modal,false);
    modal = null;
    $('app').inert = false;
    document.body.classList.remove('locked');
    previousFocus?.focus({preventScroll:true});
  }
  function screen(name) {
    close();
    tower.stop();
    for (const node of all('.screen')) node.classList.toggle('is-active',node.id === 'screen-'+name);
    window.scrollTo(0,0);
  }
  function title() {
    screen('title');
    const s = store.loadAuto();
    show('title-continue-banner',s);
    if (s) put('title-continue-info', s.finished ? s.ending.title :
      s.bodyFloor+'F · '+story.floors[s.bodyFloor-1].name+' · 第 '+(s.floorStep+1)+' 幕');
    put('title-collection-badge',store.loadCollection().endings.length+'/'+story.endings.length);
  }
  function start(s) {
    close();
    if (s) {
      engine.loadState(s);
      s.keepsakes.forEach(k=>store.recordKeepsake(k));
      if (s.finished) store.recordEnding(s.ending.id);
    } else engine.newGame();
    if (s?.finished) return ending();
    screen('game');
    dashboard();
    scene('ui',story.events[engine.state.bodyFloor][engine.state.floorStep]);
    if (s?.inFloatingRoom) enter();
  }
  function diagnosis() {
    const lag = engine.getLag();
    return lag ? '精神还在'+story.floors[engine.state.spiritFloor-1].stage+'，落后 '+lag+' 层。给那时的自己一点时间，听听心里的声音。'
      : '肉体与精神正并肩同行。记住此刻的温度，让这份安定陪你走下去。';
  }
  function dashboard(before, pending=false) {
    const s = engine.getState(), f = engine.getCurrentFloorInfo();
    const lag = engine.getLag(), rate = engine.getSyncRate();
    document.body.classList.toggle('lag',!!lag);
    document.body.style.setProperty('--glow',f.palette.glow);
    put('hud','幸福 '+s.happiness+'　活力 '+s.vitality+'　觉察 '+s.insight+'　'+(lag?'相距 '+lag+' 层':'同步 '+rate+'%'));
    put('ui-floor-num',f.floor+'F');
    put('ui-floor-name',f.name);
    put('ui-floor-subtitle',f.subtitle);
    put('ui-psych-theme',f.psychologyTheme);
    put('ui-body-floor',s.bodyFloor+'F');
    put('ui-spirit-floor',s.spiritFloor+'F');
    put('ui-sync-connector',lag?'⋯':'⟷');
    put('ui-sync-status-text',lag?'落后 '+lag+' 层':'身心合一');
    put('legend-string-status',lag?'心弦拉长':'心弦同频');
    put('ui-sync-rate',rate+'%');
    $('ui-sync-bar-fill').style.width = rate+'%';
    $('ui-sync-bar-track').setAttribute('aria-valuenow',rate);
    put('ui-keepsake-count',s.keepsakes.length);
    for (const key of Object.keys(stats)) {
      put('ui-stat-'+key,s[key]);
      $('bar-'+key).style.width = s[key]+'%';
      const delta = $('delta-'+key);
      delta.textContent = '';
      if (before && s[key] !== before[key]) {
        delta.textContent = signed(s[key]-before[key]);
        delta.animate([{opacity:1},{opacity:0,transform:'translateY(-32px)'}],1400);
      }
    }
    const ready = !pending && engine.canEnterFloatingRoom();
    const hint = pending ? '读完回响后继续旅程' : ready ? '每层一次，进入即消耗本层机会' : '本层已内观，下层可再次进入';
    put('ui-floating-cta-desc',hint);
    document.querySelector('.tower-hint').textContent = '拖动旋转 · 滚轮缩放 · 点击楼层回忆';
    $('btn-enter-floating').disabled = $('btn-open-floating-top').disabled = !ready;
    tower.render(s,ready);
  }
  function scene(prefix,event) {
    if (prefix==='ui') put('ui-event-progress','第 '+(engine.state.floorStep+1)+' 幕 / 3');
    put(prefix+'-event-title',event.title);
    put(prefix+'-event-scene',prefix==='floating'?lines(event).map(d=>speaker(d.speaker,activeFloor)+'：'+d.text).join('\n'):event.scene);
    put(prefix+'-event-whisper',event.innerVoice);
    show(prefix+'-outcome-panel',false);
    show(prefix+'-choices-list',prefix!=='ui');
    if (prefix==='ui') {
      document.querySelector('.narrative-panel').scrollTop=0;
      activeFloor=engine.state.bodyFloor;
      tower.fly(activeFloor);
      show('task',false);
      show('place',false);
      show('talk',true);
      const script=lines(event);
      let index=0;
      say(script[index++] || {speaker:'past',text:event.title});
      on('talk',()=>{
        if(index<script.length)return say(script[index++]);
        say({speaker:event.taskPrompt?.speaker || 'past',text:(typeof event.taskPrompt==='string'?event.taskPrompt:event.taskPrompt?.text) || '陪我一起完成这件小事，好吗？'});
        show('talk',false);
        show('task',true);
      });
      game.MiniGames.mount($('task'),engine.state.bodyFloor,engine.state.floorStep,result=>{
        task=result;
        show('ui-choices-list',!!result);
        if(result)$('ui-choices-list').scrollIntoView({block:'nearest'});
      },engine.state.floorRecords);
    }
    $(prefix+'-choices-list').replaceChildren(...event.choices.map(c=>{
      const btn = element('button','现在的我 · '+(c.replyLine || c.text),()=>{
        if(prefix!=='ui')return choose(prefix,c.id);
        say({speaker:'past',text:c.pastReaction || c.outcome});
        show('ui-choices-list',false);
        show('task',false);
        show('place',true);
        document.querySelector('.narrative-panel').scrollTop=0;
        $('btn-open-floating-top').disabled=true;
        tower.ready=false;
        const preferred=event.placement?.defaultSpot || event.placementSpot || event.recommendedSpot || ['table','desk','wall'][engine.state.floorStep];
        $('place').replaceChildren(element('p','把「'+(event.placement?.propLabel || event.title)+'」放在哪里？'),...Object.entries(spots).map(([key,label],i)=>
          element('button',['🪑','📖','🖼️','📚'][i]+label+(preferred===key?' · 推荐':''),()=>{
            task.placementSpot=key;
            show('place',false);
            choose(prefix,c.id);
          })));
      });
      btn.append(element('small',c.hint));
      return btn;
    }));
  }
  const signed = n => (n>0?'+':'')+n;
  function choose(prefix,id) {
    const before = engine.getState();
    if (prefix==='ui' && !task) return;
    const reaction=engine.getCurrentEvent().choices.find(c=>c.id===id)?.pastReaction;
    const r = engine.choose(id,prefix==='ui' ? task : undefined);
    if (prefix==='ui') show('task',false);
    const floating = before.inFloatingRoom;
    dashboard(before,!floating);
    if (r.keepsake) sound.playKeepsake();
    else if (floating) sound.playHeal();
    else if (r.floorAdvanced) sound.playFloorUp(r.state.bodyFloor);
    else sound.playChoice((r.effects.spiritDelta??0)>=0);
    show(prefix+'-choices-list',false);
    const base = prefix+'-outcome-';
    show(base+'panel',true);
    put(base+'text',floating?(reaction || r.outcome):'✦ 已放在 '+r.state.floorRecords[activeFloor].at(-1).placementLabel);
    const changes = {...stats,spiritFloor:'精神楼层'};
    put(base+'deltas',Object.keys(changes).filter(k=>before[k]!==r.state[k])
      .map(k=>changes[k]+' '+signed(r.state[k]-before[k])).join('　'));
    show(base+'keepsake',r.keepsake);
    if (r.keepsake) for (const key of ['icon','name','desc']) put(base+'ks-'+key,r.keepsake[key]);
    if (floating) roomInfo();
    else put('btn-next-step',r.finished?'打开人生明信片 →':r.floorAdvanced?'登上 '+r.state.bodyFloor+'F →':'继续旅程 →');
    $(floating?'btn-floating-leave-after':'btn-next-step').focus();
  }
  function card(heading,description) {
    const node = element('article','');
    node.append(element('strong',heading),element('p',description));
    return node;
  }
  const item = k => card(k.icon+' '+k.name,k.desc);
  function shelf(id) {
    const items = engine.state.keepsakes.map(item);
    $(id).replaceChildren(...(items.length ? items : ['这里留着一处空位，等待下一份回忆。']));
  }
  function roomInfo() {
    put('floating-lag-pill',engine.getLag()?'相距 '+engine.getLag()+' 层':'身心同频');
    put('floating-diagnosis-text',diagnosis());
    put('floating-shelf-count','已收集 '+engine.state.keepsakes.length+' 件');
    shelf('floating-keepsake-shelf');
  }
  function quote() { put('floating-quote-text',quotes[quoteIndex++ % quotes.length]); }
  function enter() {
    if (!engine.state.inFloatingRoom && !engine.enterFloatingRoom()) return;
    sound.playFloatingRoomEnter();
    quote();
    roomInfo();
    scene('floating',engine.getCurrentEvent());
    open('modal-floating');
  }
  function ending() {
    screen('ending');
    const s = engine.getState();
    sound.playEnding(!engine.getLag());
    for (const key of ['badge','title','tagline','summary','epilogue']) put('ending-'+key,s.ending[key]);
    for (const key of Object.keys(stats)) put('ending-'+key,s[key]);
    put('ending-sync-rate',engine.getSyncRate()+'%');
    put('ending-sync-floors','肉体 '+s.bodyFloor+'F · 精神 '+s.spiritFloor+'F');
    put('ending-sync-comment',diagnosis());
    shelf('ending-keepsakes-list');
  }
  function slots() {
    const current = store.loadAuto();
    $('btn-export-json').disabled = !current;
    $('save-slots-list').replaceChildren(...store.listSlots().map((meta,i)=>{
      const n = i+1;
      const row = card('书签 '+n+(meta?' · 肉体 '+meta.bodyFloor+'F · 精神 '+meta.spiritFloor+'F · 💛 '+meta.happiness:' · 空白'),
        meta?new Date(meta.timestamp).toLocaleString():'尚未记录旅程');
      if (current) row.append(element('button','保存',()=>{
        if (meta && !confirm('覆盖书签 '+n+'？')) return;
        store.saveSlot(n,current);
        slots();
        toast('已写入书签 '+n);
      }));
      if (meta) row.append(element('button','读取',()=>start(store.loadSlot(n))),element('button','删除',()=>{
        if (confirm('删除书签 '+n+'？')) { store.deleteSlot(n); slots(); }
      }));
      return row;
    }));
  }
  function download() {
    const blob = new Blob([store.exportSaveJSON(store.loadAuto())],{type:'application/json'});
    const link = element('a','');
    link.href = URL.createObjectURL(blob);
    link.download = '心塔七重-'+Date.now()+'.json';
    link.click();
    setTimeout(()=>URL.revokeObjectURL(link.href),1000);
  }
  $('input-import-json').onchange = async event=>{
    const input = event.target, file = input.files[0];
    if (!file) return;
    input.value = '';
    let s;
    try { s = store.importSaveJSON(await file.text()); }
    catch { return toast('无法读取，请检查存档版本与文件内容。'); }
    if (modal==='modal-saves') start(s);
  };
  function tab(key) {
    for (const btn of all('.tab-btn')) {
      const active = btn.dataset.tab===key;
      btn.classList.toggle('is-active',active);
      btn.setAttribute('aria-selected',active);
      show('tab-panel-'+btn.dataset.tab,active);
    }
  }
  function collection() {
    const col = store.loadCollection();
    put('col-endings-count',col.endings.length+'/'+story.endings.length);
    put('col-keepsakes-count',col.keepsakes.length+'/'+relics.size);
    $('tab-panel-endings').replaceChildren(...story.endings.map(e=>col.endings.includes(e.id)?
      card(e.badge+' '+e.title,e.tagline):card('✧ 未解锁','另一条路上的风景')));
    $('tab-panel-keepsakes').replaceChildren(...Array.from(relics.values(),k=>col.keepsakes.some(x=>x.id===k.id)?
      item(k):card('✧ 未发现',k.floor ? k.floor+'F':'悬空心室')));
    tab('endings');
    open('modal-collection');
  }
  function audio() {
    for (const btn of all('.js-toggle-audio')) {
      btn.querySelector('.audio-icon').textContent = sound.isMuted()?'🔇':'🔊';
      btn.querySelector('.audio-label').textContent = sound.isMuted()?'音效已关':'音效已开';
      btn.onclick = sound.toggleMute;
    }
  }
  on('btn-new-game',()=>{
    const s = store.loadAuto();
    if (!s || s.finished || confirm('新人生会覆盖自动存档，手动书签会保留。继续吗？')) start();
  });
  on('btn-continue-game',()=>start(store.loadAuto()));
  on('btn-next-step',()=>{
    if (engine.state.finished) return ending();
    dashboard();
    scene('ui',engine.getCurrentEvent());
    $('ui-event-title').scrollIntoView({block:'nearest'});
  });
  on('btn-ending-restart',()=>start());
  on('btn-back-title',title);
  on('btn-ending-title',title);
  on('btn-open-floating-top',enter);
  on('btn-enter-floating',enter);
  on('btn-next-quote',quote);
  for (const id of ['btn-close-floating','btn-leave-floating','btn-floating-leave-after']) on(id,close);
  for (const id of ['btn-title-load','btn-open-saves']) on(id,()=>{ slots(); open('modal-saves'); });
  for (const id of ['btn-title-collection','btn-open-collection','btn-ending-collection']) on(id,collection);
  on('btn-export-json',download);
  on('btn-ending-export',download);
  on('btn-import-json',()=>$('input-import-json').click());
  for (const btn of all('.tab-btn')) btn.onclick = ()=>tab(btn.dataset.tab);
  for (const btn of all('.js-close-modal')) btn.onclick = close;
  document.addEventListener('keydown',e=>{ if (e.key==='Escape') close(); });
  document.addEventListener('click',e=>{
    if (e.target.closest('button:not(.js-toggle-audio)')) sound.playClick();
  },true);
  sound.onChange(audio);
  audio();
  title();
  game.UI = {engine,title,start,tower};
})(window.TowerGame);
