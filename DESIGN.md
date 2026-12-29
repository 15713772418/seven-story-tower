# 心塔七重 (The Seven-Story Tower) — 架构与接口契约

## 项目定位
- **运行方式**：纯本地离线网页游戏，**双击 `index.html`（`file://` 协议）即可直接游玩**，无需服务器，无外部 CDN/网络依赖。
- **数据存储**：`localStorage` 自动存档 + 3 个手动存档槽 + JSON 存档文件导出/导入 + 跨周目「人生图鉴（结局与信物）」永久保存。
- **视觉风格**：温暖治愈系卡通手绘风（内联 SVG + Canvas 粒子 + CSS 动画 + Web Audio 合成音效）。

## 核心玩法与心理学机制
1. **七层人生之塔（1F–7F）**：每层代表一个人生阶段与对应的精神世界。
2. **中央悬空心室（Floating Room）**：悬浮于塔中央的独立心灵房间，随时可进入进行内观、查看已收集的人生信物、与落后的「精神」对话并疗愈同步。
3. **双角色机制：肉体（Body）与精神（Spirit）**：
   - 肉体随人生进程从 1F 逐步攀升至 7F。
   - 精神可能因逃避、压抑、违心或未愈合的伤痛而**落后于肉体**（停留在较低楼层），塔视图中用伸展的「心弦」直观展示身心落差（`lag = bodyFloor - spiritFloor`）。
   - 通过真诚选择与进入悬空心室疗愈，精神可追上肉体，达成「身心合一」，影响最终的幸福感与人生结局。

## 文件分工与全局命名空间约定
为保证 `file://` 双击零 CORS 报错，所有 JS 文件不使用 ES Module (`import/export`)，统一挂载到 `window.TowerGame`：

1. `js/story-data.js`（负责：DeepSeek）
   - 挂载 `window.TowerGame.STORY_DATA = { meta, floors, floatingRoom, events, floatingRoomEvents, endings }`
   - `floors`: 长度 7，每项 `{ floor: 1..7, id, name, stage, subtitle, psychologyTheme, palette: { wall, accent, glow }, description }`
   - `floatingRoom`: `{ name, subtitle, description, ambientQuotes: string[] }`
   - `events`: `{ 1: [...], ..., 7: [...] }`，每层至少 3 个事件（共 21+ 个），每个事件：
     ```js
     {
       id: 'f1_e1',
       floor: 1,
       title: '标题',
       scene: '情境描述（2-4句）',
       innerVoice: '精神的低语（1句）',
       choices: [
         {
           id: 'a',
           text: '选项文案',
           hint: '心理提示（如：顺从期待 / 倾听内心）',
           effects: { happiness: 8, vitality: 4, insight: 6, spiritDelta: 1 },
           outcome: '选择后的即时叙事反馈',
           keepsake: null // 或 { id, name, icon, floor, desc }
         }
       ]
     }
     ```
   - `floatingRoomEvents`: 至少 6 个悬空心室专属内观/疗愈事件（包含 `minLag` 字段，支持在精神落后时触发针对性疗愈，选择后可提升 `spiritDelta` 与 `happiness`/`insight`）。
   - `endings`: 至少 6 个结局，每项 `{ id, title, badge, tagline, summary, epilogue, criteria: { minHappiness, maxHappiness, maxLag, minLag, minInsight, minVitality, priority } }`。

2. `js/storage.js`、`js/engine.js`、`tests/verify.mjs`（负责：Codex）
   - `window.TowerGame.Storage`:
     - `saveAuto(state)`, `loadAuto()`, `clearAuto()`
     - `saveSlot(slotIndex, state)`, `loadSlot(slotIndex)`, `listSlots()`, `deleteSlot(slotIndex)`
     - `loadCollection()`, `saveCollection(col)`, `recordEnding(endingId)`, `recordKeepsake(keepsake)`
     - `exportSaveJSON(state)`, `importSaveJSON(jsonString)`
   - `window.TowerGame.Engine`:
     - `new window.TowerGame.Engine(storyData, storage)`
     - 方法：`newGame()`, `loadState(state)`, `getState()`, `getLag()`, `getSyncRate()`, `getCurrentFloorInfo()`, `getCurrentEvent()`, `choose(choiceId)` (返回 `{ outcome, effects, keepsake, state, floorAdvanced, finished, ending }`), `enterFloatingRoom()`, `leaveFloatingRoom()`, `canEnterFloatingRoom()`, `evaluateEnding()`, `getEndingProgress()`
   - `tests/verify.mjs`: Node 验证脚本，模拟完整通关、身心落差、悬空心室疗愈、存档读写与导入导出。

3. `index.html`、`css/style.css`、`js/tower-renderer.js`、`js/audio.js`、`js/ui.js`（负责：Gemini / Antigravity Worker）
   - `index.html`: 按顺序加载 `js/story-data.js` -> `js/storage.js` -> `js/engine.js` -> `js/audio.js` -> `js/tower-renderer.js` -> `js/ui.js`。
   - `js/tower-renderer.js`: 挂载 `window.TowerGame.TowerRenderer`，渲染 7 层卡通剖面塔、中央悬空房间、肉体与精神双角色动画及心弦连线、Canvas 柔光粒子。
   - `js/audio.js`: 挂载 `window.TowerGame.Audio`，Web Audio API 离线合成治愈系音效与轻柔氛围音。
   - `js/ui.js`: 挂载 `window.TowerGame.UI`，串联标题页、主界面、悬空心室弹窗、存档管理、人生图鉴与结局明信片。
