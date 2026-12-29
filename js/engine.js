(function (game) {
  'use strict';
  const copy = x => JSON.parse(JSON.stringify(x));
  const clamp = x => Math.min(100, Math.max(0, x));
  const initial = () => ({
    bodyFloor: 1, spiritFloor: 1, floorStep: 0, floorGrowth: 0, turn: 0,
    happiness: 55, vitality: 60, insight: 35, keepsakes: [],
    visitedEvents: [], visitedFloatingEvents: [], history: [],
    floorRecords: Object.fromEntries(Array.from({length:7}, (_,i)=>[i+1,[]])),
    inFloatingRoom: false, floatingRoomUsesOnFloor: 0, finished: false, ending: null
  });

  const homes=['童年老家','少年教室','第一间出租屋','婚后新家','中年书房','晚秋茶室','星穹阁楼'].map((name,i)=>game.STORY_DATA?.floors[i].roomName || name);
  const spots={table:'桌子上',desk:'书桌上',wall:'墙上',shelf:'架子上'};
  function lines(event){
    const raw=event.dialogues?.length ? event.dialogues : [event.scene,event.innerVoice];
    return raw.filter(Boolean).map(d=>({
      speaker:typeof d==='string'?'past':d.speaker || d.role || 'past',
      text:typeof d==='string'?d:d.text || d.line || d.content
    })).filter(d=>d.text);
  }
  function furnish(row,event={},choice={},task={}){
    const spot=Object.hasOwn(spots,task.placementSpot)?task.placementSpot:'table';
    return Object.assign(row,{placementSpot:spot,placementLabel:homes[row.floor-1]+' · '+spots[spot],
      propType:event.placement?.propType || event.propType || ['box','kite','crystal','pillar','mirror','letter','star'][row.floor-1],
      dialogueSnapshot:[...lines(event),...(event.taskPrompt?[{speaker:event.taskPrompt.speaker || 'past',
        text:typeof event.taskPrompt==='string'?event.taskPrompt:event.taskPrompt.text}]:[]),{speaker:'now',text:choice.replyLine || row.choiceText},
        {speaker:'past',text:choice.pastReaction || row.outcome}]});
  }
  game.Homes={homes,spots,lines,furnish};
  function record(h, task, effects={}, keepsake=null, state) {
    return {id:h.eventId+'-'+h.turn, floor:h.floor, eventId:h.eventId,
      title:h.title || h.eventId, taskName:task?.taskName || '旅程抉择',
      actionSummary:task?.actionSummary || '未记录具体操作', choiceText:h.text || h.choiceId,
      outcome:h.outcome, effects:copy(effects), keepsake:copy(keepsake),
      bodyFloor:state?.bodyFloor ?? null, spiritFloor:state?.spiritFloor ?? null,
      turn:h.turn, createdAt:task?.createdAt ?? (state ? Date.now() : null)};
  }

  game.Engine = class Engine {
    constructor(storyData, storage) {
      this.story = storyData;
      this.storage = storage;
      this.state = initial(); // Opening the title screen must preserve autosaves.
    }
    newGame() { return this.loadState(initial()); }
    loadState(state) {
      const next = { floorGrowth: 0, ...copy(state) };
      if (!next.floorRecords) {
        next.floorRecords = initial().floorRecords;
        for (const h of next.history) if (!h.inFloatingRoom && next.floorRecords[h.floor]) {
          next.floorRecords[h.floor].push(record(h));
        }
      }
      for(const row of Object.values(next.floorRecords).flat()){
        if(!row.placementSpot) furnish(row);
      }
      this.storage?.saveAuto(next);
      this.state = next;
      return this.getState();
    }
    getState() { return copy(this.state); }
    getLag() { return Math.max(0, this.state.bodyFloor - this.state.spiritFloor); }
    getSyncRate() {
      const lag = this.getLag();
      return lag === 0 ? 100 : clamp(Math.round(96 - 16 * lag));
    }
    getCurrentFloorInfo() {
      return this.story.floors.find(f => f.floor === this.state.bodyFloor);
    }
    floatingEvent() {
      const lag = this.getLag();
      const eligible = this.story.floatingRoomEvents.filter(e =>
        lag >= (e.minLag ?? 0) && lag <= (e.maxLag ?? 6));
      eligible.sort((a, b) => (b.minLag ?? 0) - (a.minLag ?? 0));
      return eligible.find(e => !this.state.visitedFloatingEvents.includes(e.id)) || eligible[0];
    }
    getCurrentEvent() {
      const s = this.state;
      if (s.finished) return null;
      return s.inFloatingRoom ? this.floatingEvent() : this.story.events[s.bodyFloor][s.floorStep];
    }
    canEnterFloatingRoom() {
      const s = this.state;
      return !s.finished && !s.inFloatingRoom && !s.floatingRoomUsesOnFloor && !!this.floatingEvent();
    }
    enterFloatingRoom() {
      if (!this.canEnterFloatingRoom()) return false;
      this.state.inFloatingRoom = true;
      this.state.floatingRoomUsesOnFloor++;
      this.storage?.saveAuto(this.state);
      return this.getCurrentEvent();
    }
    leaveFloatingRoom() {
      if (!this.state.inFloatingRoom) return false;
      this.state.inFloatingRoom = false;
      this.storage?.saveAuto(this.state);
      return true;
    }
    choose(choiceId, task) {
      const event = this.getCurrentEvent();
      const choice = event?.choices.find(c => c.id === choiceId);
      if (!choice) return null;
      const s = this.state;
      const { effects = {} } = choice;
      let outcome = choice.outcome;
      const floor = s.bodyFloor;
      for (const stat of ['happiness', 'vitality', 'insight']) {
        s[stat] = clamp(s[stat] + (effects[stat] ?? 0));
      }
      // Count growth even when the spirit is already at the body ceiling.
      const delta = Math.max(-1, effects.spiritDelta ?? 0);
      s.floorGrowth += delta;
      s.spiritFloor = Math.max(1, Math.min(floor, s.spiritFloor + delta));
      let keepsake = null;
      if (choice.keepsake && !s.keepsakes.some(k => k.id === choice.keepsake.id)) {
        keepsake = copy(choice.keepsake);
        s.keepsakes.push(keepsake);
        this.storage?.recordKeepsake(keepsake);
      }
      s.turn++;
      const inFloatingRoom = s.inFloatingRoom;
      if (s.inFloatingRoom) {
        s.visitedFloatingEvents.push(event.id);
        s.inFloatingRoom = false;
      } else {
        s.visitedEvents.push(event.id);
        if (s.floorStep < 2) s.floorStep++;
        else if (floor === 7) {
          s.finished = true;
          s.ending = this.evaluateEnding();
          this.storage?.recordEnding(s.ending.id);
        } else {
          if (s.spiritFloor === floor && (s.floorGrowth > 0 || s.insight >= 50)) s.spiritFloor++;
          s.bodyFloor++;
          s.floorGrowth = s.floorStep = s.floatingRoomUsesOnFloor = 0;
        }
      }
      if (this.getLag() >= 2) outcome += '\n身心的距离带来些许内耗，给自己一点喘息的时间吧。';
      s.history.push({ turn: s.turn, floor, eventId: event.id, title: event.title,
        choiceId, text: choice.text, outcome, inFloatingRoom });
      if (!inFloatingRoom) {
        const entry = s.history.at(-1);
        const row=task?.createdAt===null ? record(entry) : record(entry,task,effects,keepsake,s);
        s.floorRecords[floor].push(task?.createdAt===null ? furnish(row) : furnish(row,event,choice,task));
      }
      this.storage?.saveAuto(s);
      return copy({ outcome, effects, keepsake, state: s, floorAdvanced: floor !== s.bodyFloor,
        finished: s.finished, ending: s.ending });
    }
    evaluateEnding() {
      const s = this.state;
      const priority = e => e.criteria?.priority ?? e.priority ?? 0;
      const endings = [...this.story.endings].sort((a, b) => priority(b) - priority(a));
      const ending = endings.find(({ criteria: c = {} }) =>
        s.happiness >= (c.minHappiness ?? 0) && s.happiness <= (c.maxHappiness ?? 100)
        && this.getLag() >= (c.minLag ?? 0) && this.getLag() <= (c.maxLag ?? 6)
        && s.insight >= (c.minInsight ?? 0) && s.insight <= (c.maxInsight ?? 100)
        && s.vitality >= (c.minVitality ?? 0) && s.vitality <= (c.maxVitality ?? 100)
      ) || endings.at(-1);
      return copy(ending);
    }
    getEndingProgress() {
      const unlocked = this.storage?.loadCollection().endings ?? [];
      return { unlocked: unlocked.length, total: this.story.endings.length, ids: unlocked };
    }
  };
})(window.TowerGame ||= {});
