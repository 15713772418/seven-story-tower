(function (game) {
  'use strict';
  const prefix = 'seven-story-tower.v1.';
  const memory = new Map();
  const volatile = new Set();
  const slots = [1, 2, 3];

  function write(key, value) {
    const raw = value === null ? null : JSON.stringify(value);
    memory.set(key, raw);
    try {
      if (raw === null) window.localStorage.removeItem(prefix + key);
      else window.localStorage.setItem(prefix + key, raw);
      volatile.delete(key);
    } catch {
      // A failed write must shadow any stale copy still on disk.
      volatile.add(key);
    }
    return true;
  }

  function read(key) {
    if (!volatile.has(key)) {
      try { memory.set(key, window.localStorage.getItem(prefix + key)); }
      catch { /* Keep the last known copy. */ }
    }
    try { return JSON.parse(memory.get(key) || 'null'); }
    catch { return null; }
  }

  const range = (x, min, max) => Number.isInteger(x) && x >= min && x <= max;
  const id = x => typeof x === 'string' && x.length > 0;
  const item = x => x && id(x.id);
  function validRecords(s) {
    const rows = s.floorRecords;
    if (rows === undefined) return true; // Pre-V2 save
    return rows && Object.keys(rows).length === 7 && Array.from({length:7},(_,i)=>i+1).every(f=>{
      const events = s.history.filter(h=>!h.inFloatingRoom && h.floor===f);
      return Array.isArray(rows[f]) && rows[f].length===events.length && rows[f].every((r,i)=>
        r && (!Object.hasOwn(r,'placementSpot') || (
          Object.hasOwn(game.Homes.spots,r.placementSpot) && id(r.placementLabel) && id(r.propType)
          && Array.isArray(r.dialogueSnapshot) && r.dialogueSnapshot.every(d=>d && id(d.speaker) && id(d.text)))) &&
        r.floor===f && r.turn===events[i].turn && r.eventId===events[i].eventId &&
        [r.taskName,r.actionSummary].every(x=>id(x) && x.length<=512) &&
        (r.createdAt===null || Number.isSafeInteger(r.createdAt) && r.createdAt>0));
    });
  }
  function valid(s) {
    return s && range(s.bodyFloor, 1, 7) && range(s.spiritFloor, 1, s.bodyFloor)
      && range(s.floorStep, 0, 2) && range(s.turn, 0, Number.MAX_SAFE_INTEGER)
      && [s.happiness, s.vitality, s.insight].every(x => range(x, 0, 100))
      && Number.isSafeInteger(s.floorGrowth ?? 0)
      && Array.isArray(s.keepsakes) && s.keepsakes.every(item)
      && [s.visitedEvents, s.visitedFloatingEvents].every(a => Array.isArray(a) && a.every(id))
      && Array.isArray(s.history) && s.history.every(h => h && typeof h === 'object')
      && validRecords(s)
      && typeof s.inFloatingRoom === 'boolean' && range(s.floatingRoomUsesOnFloor, 0, 1)
      && (!s.inFloatingRoom || (s.floatingRoomUsesOnFloor && !s.finished))
      && typeof s.finished === 'boolean'
      && (s.finished ? s.bodyFloor === 7 && item(s.ending) : s.ending === null);
  }

  // Detect accidental file corruption, including changes to the metadata.
  function checksum({ version, timestamp, state }) {
    const raw = JSON.stringify([version, timestamp, state]);
    let hash = 2166136261;
    for (let i = 0; i < raw.length; i++) {
      hash = Math.imul(hash ^ raw.charCodeAt(i), 16777619);
    }
    return (hash >>> 0).toString(16).padStart(8, '0');
  }
  function validFile(data) {
    if (data?.version !== 1 || !Number.isSafeInteger(data.timestamp) || data.timestamp <= 0
      || !valid(data.state) || data.checksum !== checksum(data)) return false;
    const s = data.state;
    const steps = s.finished ? 21 : (s.bodyFloor - 1) * 3 + s.floorStep;
    if (s.visitedEvents.length !== steps || s.history.length !== s.turn
      || s.turn !== steps + s.visitedFloatingEvents.length || s.turn > 28
      || !range(s.floorGrowth, -4, 8) || (s.finished && s.floorStep !== 2)) return false;
    // Reconstruct choices from trusted story text before exposing imported content to the UI.
    if (game.STORY_DATA && game.Engine) {
      const replay = new game.Engine(game.STORY_DATA, null);
      for (const h of s.history) {
        if (h.inFloatingRoom && !replay.enterFloatingRoom()) return false;
        const task = s.floorRecords?.[h.floor]?.find(r=>r.turn===h.turn);
        if (!replay.choose(h.choiceId,task)) return false;
      }
      if (s.floatingRoomUsesOnFloor && !replay.getState().floatingRoomUsesOnFloor) {
        if (!replay.enterFloatingRoom()) return false;
        if (!s.inFloatingRoom) replay.leaveFloatingRoom();
      }
      const expected = replay.getState();
      if (!s.floorRecords) delete expected.floorRecords;
      else for(const row of Object.values(expected.floorRecords).flat()){
        const original=s.floorRecords[row.floor].find(r=>r.turn===row.turn);
        if(!original.placementSpot){
          for(const key of ['placementSpot','placementLabel','propType','dialogueSnapshot']) delete row[key];
        } else if(original.dialogueSnapshot.length===2 && original.placementSpot==='table' && original.dialogueSnapshot[0].text===row.choiceText && original.dialogueSnapshot[1].text===row.outcome){
          game.Homes.furnish(row);
        }
      }
      return Object.keys(s).length === Object.keys(expected).length
        && Object.keys(expected).every(key => JSON.stringify(expected[key]) === JSON.stringify(s[key]));
    }
    return true;
  }
  function pack(state) {
    if (!valid(state)) throw new Error('存档数据无效');
    return { version: 1, timestamp: Date.now(), state };
  }
  function load(key) {
    const data = read(key);
    return data?.version === 1 && valid(data.state) ? data : null;
  }
  function collection(col) {
    return {
      endings: Array.isArray(col?.endings) ? [...new Set(col.endings.filter(id))] : [],
      keepsakes: Array.isArray(col?.keepsakes) ? col.keepsakes.filter(item) : []
    };
  }

  game.Storage = {
    saveAuto: state => write('auto', pack(state)),
    loadAuto: () => load('auto')?.state ?? null,
    clearAuto: () => write('auto', null),
    saveSlot: (i, state) => slots.includes(i) && write('slot' + i, pack(state)),
    loadSlot: i => slots.includes(i) ? load('slot' + i)?.state ?? null : null,
    deleteSlot: i => slots.includes(i) && write('slot' + i, null),
    listSlots: () => slots.map(slotIndex => {
      const data = load('slot' + slotIndex);
      if (!data) return null;
      const { bodyFloor, spiritFloor, happiness } = data.state;
      return { slotIndex, timestamp: data.timestamp, bodyFloor, spiritFloor, happiness };
    }),
    loadCollection: () => collection(read('collection')),
    saveCollection: col => write('collection', collection(col)),
    recordEnding(endingId) {
      const col = this.loadCollection();
      if (id(endingId) && !col.endings.includes(endingId)) col.endings.push(endingId);
      return this.saveCollection(col);
    },
    recordKeepsake(k) {
      const col = this.loadCollection();
      if (item(k) && !col.keepsakes.some(x => x.id === k.id)) col.keepsakes.push(k);
      return this.saveCollection(col);
    },
    exportSaveJSON(state) {
      const data = pack(state);
      return JSON.stringify({ ...data, checksum: checksum(data) }, null, 2);
    },
    importSaveJSON(jsonString) {
      const data = JSON.parse(jsonString);
      if (!validFile(data)) throw new Error('存档版本或内容无效');
      return data.state;
    }
  };
})(window.TowerGame ||= {});
