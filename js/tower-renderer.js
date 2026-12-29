(function (game) {
  'use strict';
  const y = n => 630 - 84 * n;
  const decor = [
    '<path fill="#75ad73" d="M0 62Q2 29 16 46Q28 22 38 62"/><circle cx="19" cy="39" r="8" fill="#ff9e85"/><circle cx="19" cy="39" r="4" fill="#fff4b4"/>',
    '<path fill="#528780" d="M0 21h37v29H0z"/><path stroke="#fff" fill="none" d="M6 42l8-9 7 4 9-11"/>',
    '<path d="M0 29l40-13-13 25-9-8-6 6v-7z" fill="white"/><path d="M12 32l28-16-22 17" fill="#94bbdf"/>',
    '<circle cx="18" cy="34" r="16" fill="ivory"/><path d="M18 22v12l8 4" stroke="#996546" fill="none"/>',
    '<path fill="#7787ad" d="M0 63V35h10v9h5V23h12v18h9v22"/><path stroke="#ffdb89" stroke-dasharray="4" stroke-width="4" d="M21 29v30M5 40v20"/>',
    '<path stroke-width="9" stroke="#aa5344" d="M5 60V28"/><path stroke-width="9" stroke="#568480" d="M15 60V20"/><path stroke-width="9" stroke="#efa74c" d="M33 60L25 26"/>',
    '<path fill="#ffe298" d="M23 12a20 20 0 1 0 15 32Q6 42 23 12"/>'
  ];
  function room({floor:n, stage, palette:p}, state) {
    const current = state.bodyFloor === n;
    const lit = state.bodyFloor >= n;
    return `<g transform="translate(60 ${y(n)})">
      <rect width="300" height="82" rx="10" fill="${p.wall}" stroke="${current ? p.accent : '#856056'}" stroke-width="${current ? 5 : 2}"/>
      <path d="M4 4H296V76L282 62H18L4 76Z" fill="${p.glow}" opacity="${current ? .64 : .18}"/>
      ${[54,204].map(x=>`<g transform="translate(${x} 9)">
        <path d="M0 50V21a21 21 0 0 1 42 0v29Z" fill="${lit ? '#ffe794' : n===7 ? '#4e5284' : '#9dbfda'}" stroke="#fff9e9" stroke-width="4"/>
        <circle cx="29" cy="16" r="6" fill="#fffce2"/>
        <path fill="${p.accent}" opacity=".6" d="M0 50V34Q12 20 24 40L42 30V50"/>
        <path d="M21 1V50M0 28H42" stroke="#fff9e9" stroke-width="3"/></g>`).join('')}
      <g transform="translate(9 0)">${decor[n-1]}</g>
      <path stroke="#92644b" d="M270 0v21"/><path fill="${p.accent}" d="M256 33l7-14h14l7 14Z"/>
      <circle class="${lit?'lamp':''}" cx="270" cy="35" r="6" fill="${lit?'#fffbd5':'#baa8a2'}"/>
      <rect x="-10" y="74" width="320" height="11" rx="5" fill="#ba805f" stroke="#805347" stroke-width="2"/>
      <path d="M-4 77h308" stroke="#ffda9a" stroke-width="3"/>
      <rect x="-58" y="16" width="51" height="46" rx="14" fill="${current?'#844535':'#fff9ea'}"/>
      <text x="-33" y="35" text-anchor="middle" font-size="15" font-weight="bold" fill="${current?'white':'#64443e'}">${n}F<tspan x="-33" dy="17" font-size="12">${stage}</tspan></text>
    </g>`;
  }

  function figures(state) {
    const a = y(state.bodyFloor)+47, b = y(state.spiritFloor)+45;
    const lag = state.bodyFloor > state.spiritFloor;
    const face = '<g fill="#493647" stroke="none"><circle cx="-7" cy="0" r="2"/><circle cx="7" r="2"/><path d="M-3 4q3 5 6 0Z"/><path stroke="#ff9e89" stroke-width="3" d="M-14 4h5M9 4h5"/></g>';
    return `<g stroke-linejoin="round" stroke-linecap="round">
      <g class="thread ${lag?'mist':''}" fill="none" stroke="${lag?'#97deff':'#ffb523'}">
        <path d="M136 ${a} C280 ${a+38} 140 ${b+32} 284 ${b}" stroke-width="8"/>
        <path d="M136 ${a} C280 ${a+38} 140 ${b+32} 284 ${b}" stroke="#fffce6" stroke-width="3"/>
      </g>
      <g transform="translate(136 ${a})" stroke="#713e37" stroke-width="2">
        <path d="M-9 20v5M9 20v5" stroke-width="7"/>
        <path d="M-10 1L-17 20Q0 25 17 20L10 1" fill="#ea6442"/>
        <circle cy="-7" r="19" fill="#ffd6ad"/>
        <g transform="translate(0 -5)">${face}</g>
        <path fill="#da543a" d="M-22-13Q-17-38 4-30Q19-26 22-13Z"/>
        <path stroke="#ffbe51" stroke-width="6" d="M-21-13h42M-14 10h29l10 9"/>
        <circle cx="-4" cy="-31" r="5" fill="#fff4ce"/>
      </g>
      <g transform="translate(284 ${b})"><g class="soul">
        <path d="M-20 20V-4Q-20-19-6-21L4-30L6-22Q21-20 20-2Q19 12 26 17Q18 25 9 18Q1 28-7 18Q-16 25-20 20Z" fill="#a1e5ff" fill-opacity=".88" stroke="white" stroke-width="3"/>${face}
      </g></g></g>`;
  }

  game.TowerRenderer = class TowerRenderer {
    constructor(stage, enter) {
      this.stage = stage;
      this.enter = enter;
    }
    stop() { cancelAnimationFrame(this.frame); }
    render(state, available) {
      this.stop();
      const dots = state.keepsakes.map((_, i, items) => {
        const t = i * Math.PI * 2 / items.length;
        return `<circle class="lamp" cx="${42+39*Math.cos(t)}" cy="${44+37*Math.sin(t)}" r="3" fill="#fff298" stroke="#db8544"/>`;
      }).join('');
      this.stage.innerHTML = `<svg viewBox="0 0 420 660" role="img" aria-label="肉体 ${state.bodyFloor} 层，精神 ${state.spiritFloor} 层">
        <ellipse cx="210" cy="628" rx="203" ry="24" fill="#82bf87"/>
        <path d="M48 47Q210-30 372 47L359 55H61Z" fill="#555683" stroke="#694c57" stroke-width="4"/>
        <path d="M210 0l6 12 13 4-13 5-6 14-6-14-13-5 13-4Z" fill="#ffe798" class="lamp"/>
        ${game.STORY_DATA.floors.map(f=>room(f,state)).join('')}
        ${figures(state)}
      </svg>
      <canvas width="420" height="660" aria-hidden="true"></canvas>
      <button class="heart" aria-label="进入悬空心室" ${available?'':'disabled'}>
        <svg viewBox="0 0 84 88"><path d="M12 38Q42-12 72 38V68Q42 81 12 68Z" fill="#fff5d1" stroke="#ce714a" stroke-width="4"/>
        <path d="M5 37Q42-17 79 37Q42 21 5 37" fill="#e87963" stroke="#ad5644" stroke-width="3"/>
        <path d="M42 63C10 43 36 33 42 46C48 33 74 43 42 63" fill="#ef6850"/>${dots}</svg>
      </button>`;
      this.stage.querySelector('button').onclick = this.enter;
      const ctx = this.stage.querySelector('canvas').getContext('2d');
      if (!ctx) return;
      const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const paint = time => {
        ctx.clearRect(0,0,420,660);
        ctx.shadowBlur = 9;
        ctx.shadowColor = ctx.fillStyle = '#fff7b5';
        for (let i=0;i<55;i++) {
          ctx.globalAlpha = .55+.4*Math.sin(time/900+i);
          ctx.beginPath();
          ctx.arc((i*157)%420+8*Math.sin(time/1400+i),660-(time/60+i*83)%660,1+i%3*.6,0,2*Math.PI);
          ctx.fill();
        }
        if (!still) this.frame = requestAnimationFrame(paint);
      };
      paint(0);
    }
  };
})(window.TowerGame);
