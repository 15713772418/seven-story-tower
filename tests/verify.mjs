import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const disk = new Map();
const window = { localStorage: {
  getItem: key => disk.get(key) ?? null,
  setItem: (key, value) => disk.set(key, value),
  removeItem: key => disk.delete(key)
}};
function script(name) {
  const file = new URL('../js/' + name + '.js', import.meta.url);
  runInNewContext(readFileSync(file, 'utf8'), { window }, { filename: name });
}
function fixture() {
  const floors = Array.from({ length: 7 }, (_, i) => ({ floor: i + 1 }));
  const choices = [1, -1].map(d => ({ id: String(d), effects: { spiritDelta: d },
    keepsake: { id: 'token' }, outcome: 'ok' }));
  return { floors, events: Object.fromEntries(floors.map(({ floor }) =>
    [floor, [1, 2, 3].map(i => ({ id: floor + '-' + i, choices }))])),
    floatingRoomEvents: [{ id: 'room', minLag: 0, choices }],
    endings: [{ id: 'end', criteria: {} }] };
}
const real = !process.argv.includes('--fixture') && existsSync(new URL('../js/story-data.js', import.meta.url));
if (real) script('story-data');
script('storage');
script('engine');
const { Engine, Storage: store, STORY_DATA } = window.TowerGame;
const story = real ? STORY_DATA : fixture();
const engine = new Engine(story, store);
const same = (a, b) => assert.deepEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)));
const play = sign => {
  const choice = engine.getCurrentEvent().choices.find(c => sign * c.effects.spiritDelta > 0);
  return engine.choose(choice.id,{placementSpot:['wall','desk','shelf','table'][engine.state.turn%4],taskName:'整理记忆',actionSummary:'收好第 '+(engine.state.turn+1)+' 件宝物'});
};

const start = engine.newGame();
assert.equal(engine.getSyncRate(), 100);
assert.equal(engine.choose('missing'), null);
for (let i = 0; i < 3; i++) play(-1);
assert.equal(engine.getLag(), 1);
assert.equal(engine.getSyncRate(), 80);
const lagged = engine.getState();
assert.equal(lagged.floorRecords[1].length,3);
same(lagged.floorRecords[1].map(r=>r.placementSpot),['wall','desk','shelf']);
assert(lagged.floorRecords[1].every(r=>r.propType && r.placementLabel && r.dialogueSnapshot.length>=2));
assert.equal(lagged.floorRecords[1][2].bodyFloor,2);
assert.equal(lagged.floorRecords[1][2].spiritFloor,1);
assert.equal(lagged.floorRecords[1][0].actionSummary,'收好第 1 件宝物');
same(store.loadAuto().floorRecords,lagged.floorRecords);
const old={...lagged};
delete old.floorRecords;
const migrated=new Engine(story,null).loadState(store.importSaveJSON(store.exportSaveJSON(old)));
same(store.importSaveJSON(store.exportSaveJSON(migrated)),migrated);
assert(engine.enterFloatingRoom());
const room = store.loadAuto();
assert(room.inFloatingRoom);
assert(engine.getCurrentEvent().minLag <= engine.getLag());
assert(engine.leaveFloatingRoom());
assert(!engine.canEnterFloatingRoom());
engine.loadState(room);
play(1);
assert.equal(engine.getLag(), 0);
assert.equal(engine.getState().floorStep, 0);
assert(!engine.canEnterFloatingRoom());
assert.equal(engine.getState().visitedFloatingEvents.length, 1);

const saves = [start, lagged, room];
saves.forEach((s, i) => store.saveSlot(i + 1, s));
store.listSlots().forEach((slot, i) => {
  assert(slot.timestamp > 0);
  for (const field of ['bodyFloor', 'spiritFloor', 'happiness']) assert.equal(slot[field], saves[i][field]);
  same(store.loadSlot(i + 1), saves[i]);
  store.deleteSlot(i + 1);
  assert.equal(store.loadSlot(i + 1), null);
});
assert.equal(store.saveSlot(4, start), false);
const file = store.exportSaveJSON(room);
same(store.importSaveJSON(file), room);
const modified = JSON.parse(file);
modified.state.happiness++;
assert.throws(() => store.importSaveJSON(JSON.stringify(modified)));
assert.throws(() => store.importSaveJSON(store.exportSaveJSON({ ...room, turn: 9 })));
for (const bad of ['{', JSON.stringify({ ...JSON.parse(file), version: 99 }),
  JSON.stringify({ version: 1, state: { ...room, spiritFloor: 7 } })]) {
  assert.throws(() => store.importSaveJSON(bad));
}

if (real) {
  engine.loadState(lagged);
  for (let i = 0; i < 3; i++) {
    const result = play(-1);
    if (i === 2) assert.match(result.outcome, /内耗/);
  }
  assert.equal(engine.getSyncRate(), 64);
  const twoBehind = engine.getState();
  const healing = engine.enterFloatingRoom();
  assert.equal(healing.minLag, 2);
  engine.choose(healing.choices.find(c => c.effects.spiritDelta === 2).id);
  assert.equal(engine.getLag(), 0);
  same(store.importSaveJSON(store.exportSaveJSON(engine.getState())), engine.getState());
  engine.loadState(lagged);
  const gentle = engine.enterFloatingRoom();
  engine.choose(gentle.choices.find(c => c.effects.spiritDelta === 1).id);
  assert.equal(engine.getLag(), 0);
  engine.loadState(twoBehind);
  for (let i = 0; i < 15; i++) play(-1);
  assert.equal(engine.getLag(), 6);
  assert.equal(engine.getSyncRate(), 0);
  store.saveCollection({ endings: [], keepsakes: [] });
}
const bounds = new Engine({ ...story, endings: [
  { id: 'fallback', priority: 1 },
  { id: 'exact', criteria: { priority: 2, minHappiness: 55, maxHappiness: 55,
    minLag: 0, maxLag: 0, minInsight: 35, maxInsight: 35, minVitality: 60, maxVitality: 60 } }
] }, null);
assert.equal(bounds.evaluateEnding().id, 'exact');
for (const patch of [{ bodyFloor: 2 }, { insight: 34 }, { vitality: 61 }, { happiness: 56 }]) {
  bounds.loadState({ ...start, ...patch });
  assert.equal(bounds.evaluateEnding().id, 'fallback');
}
engine.newGame();
for (let i = 0; i < 21; i++) {
  assert.equal(engine.getCurrentFloorInfo().floor, Math.floor(i / 3) + 1);
  const result = play(1);
  assert.equal(result.floorAdvanced, i % 3 === 2 && i < 20);
  assert.equal(result.finished, i === 20);
  assert.equal(engine.getLag(), 0);
  same(store.loadAuto(), result.state);
  for (const stat of ['happiness', 'insight', 'vitality']) assert(result.state[stat] >= 0 && result.state[stat] <= 100);
}
const final = engine.getState();
same(store.loadCollection().endings, [final.ending.id]);
assert.equal(final.visitedEvents.length, 21);
assert.equal(final.history.length, 21);
for (let f=1;f<=7;f++) {
  assert.equal(final.floorRecords[f].length,3);
  for(const r of final.floorRecords[f]){
    assert.equal(r.floor,f);
    assert.ok(r.createdAt>0 && r.id && r.choiceText && r.taskName && r.effects);
    assert.equal(r.eventId,final.history[r.turn-1].eventId);
  }
  store.saveSlot(f%3+1,final);
  same(store.loadSlot(f%3+1).floorRecords,final.floorRecords);
}
assert.throws(()=>store.exportSaveJSON({...final,floorRecords:{}}));
assert.equal(engine.getCurrentEvent(), null);
assert(!engine.canEnterFloatingRoom());
assert(final.keepsakes.length);
same(store.importSaveJSON(store.exportSaveJSON(final)), final);
engine.newGame();
store.recordEnding(final.ending.id);
store.recordKeepsake(final.keepsakes[0]);
same(store.loadCollection().endings, [final.ending.id]);
same(store.loadCollection().keepsakes, final.keepsakes);
assert.equal(engine.getEndingProgress().unlocked, 1);
store.clearAuto();
assert.equal(store.loadAuto(), null);
assert(disk.size > 0);
Object.defineProperty(window, 'localStorage', { get() { throw Error('denied'); } });
store.saveAuto(lagged);
same(store.loadAuto(), lagged);
store.clearAuto();
assert.equal(store.loadAuto(), null);
console.log('PASS', real ? 'story-data' : 'fixture', '1F-7F', final.ending.id,
  'lag, healing, autosave, slots, collection, JSON, memory fallback');
