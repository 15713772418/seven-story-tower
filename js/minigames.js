(function(game){
  'use strict';
  const names=['整理百宝箱','撕下标签，贴上梦想','精力天平','卸下重担','擦亮心镜','装帧人生书信','点亮人生星轨'];
  function mount(root,floor,step,change,records){
    root.replaceChildren();
    function add(tag,text,parent=root){
      const el=document.createElement(tag);
      el.textContent=text;
      parent.append(el);
      return el;
    }
    const taskName=names[floor-1];
    add('strong','✦ '+taskName);
    const hint=add('p',''), board=add('div',''), status=add('small','');
    board.className='board';
    status.setAttribute('aria-live','polite');
    function update(summary,progress=''){
      status.textContent=summary ? '✓ '+summary+' · 请做出抉择' : progress;
      change(summary ? {taskName,actionSummary:summary} : null);
    }
    update();
    function button(label,action,parent=board){
      const b=add('button',label,parent);
      b.onclick=()=>action(b);
      return b;
    }
    function select(items,count,done){
      const picked=new Set();
      items.forEach(label=>button(label,b=>{
        if (picked.has(label)) picked.delete(label);
        else if (picked.size<count) picked.add(label);
        else return;
        b.setAttribute('aria-pressed',picked.has(label));
        done([...picked]);
      }));
    }
    if (floor===1){
      hint.textContent='挑两件宝贝放进箱子，再点一次可取出。';
      select(['🧸 小熊','🪁 风筝','🐚 海螺','🖍 蜡笔','🚂 火车','🍬 糖果'],2,a=>
        update(a.length===2 && '收入百宝箱：'+a.join('、'),'🧰 '+(a[0]||'空空的')+' · '+a.length+'/2'));
    } else if (floor===2){
      hint.textContent='撕去三张旧标签，再贴一枚梦想贴纸。';
      let left=3;
      ['必须第一','别出风头','要听话'].forEach(x=>button('✂ '+x,b=>{
        b.remove();
        update(null,'还剩 '+(--left)+' 张');
        if (!left){
          hint.textContent='现在，贴上自己的愿望。';
          status.textContent='';
          ['🎨 自由创作','🌱 慢慢成长','🌍 走遍世界'].forEach(y=>button(y,b=>{
            for (const el of board.children) el.setAttribute('aria-pressed',el===b);
            update('撕去三张标签，贴上「'+y+'」');
          }));
        }
      }));
    } else if (floor===3){
      hint.textContent='把 10 点精力分给三个托盘，可以自由取舍。';
      const values=[0,0,0], labels=['事业','热爱','陪伴'];
      let left=10;
      labels.forEach((label,i)=>{
        const row=add('div','',board);
        const meter=add('meter','',row);
        meter.max=10;
        const show=add('b',label+' 0',row);
        for (const delta of [-1,1]) button(delta>0?'＋':'−',()=>{
          if (delta>0 ? !left : !values[i]) return;
          left-=delta;
          meter.value=values[i]+=delta;
          show.textContent=label+' '+values[i];
          const balance=Math.max(...values)-Math.min(...values)<=1?'平衡':'偏向'+labels[values.indexOf(Math.max(...values))];
          update(!left && labels.map((l,j)=>l+values[j]).join(' / ')+' · '+balance,'剩余 '+left+' 点 · '+balance);
        },row);
      });
    } else if (floor===4){
      hint.textContent='点掉两块内耗，留下健康、家人与责任。';
      const burdens=['反复自责','无谓攀比'];
      const items=['健康',burdens[0],'家人','责任',burdens[1]];
      let left=2;
      items.slice(step).concat(items.slice(0,step)).forEach(x=>button(x,b=>{
        if (!burdens.includes(x)) return update(null,'这是支柱，试试卸下攀比或自责。');
        b.remove();
        if (--left) return update(null,'再放下一件');
        for (const el of board.children) el.disabled=true;
        update('放下自责与攀比，保留健康、家人与责任');
      }));
    } else if (floor===5){
      hint.textContent='按住拖动，擦去一半雾气，读出心声。';
      const phrase=['我也值得被温柔照顾','我允许自己慢下来','现在出发也不迟'][step];
      board.classList.add('mirror');
      add('strong',phrase,board);
      const c=add('canvas','',board);
      c.width=300; c.height=90;
      const ctx=c.getContext('2d',{willReadFrequently:true});
      ctx.fillStyle='#a2baca';
      ctx.fillRect(0,0,300,90);
      ctx.globalCompositeOperation='destination-out';
      ctx.lineWidth=40; ctx.lineCap='round';
      let prev;
      function wipe(e){
        const r=c.getBoundingClientRect();
        const p=[(e.clientX-r.left)*300/r.width,(e.clientY-r.top)*90/r.height];
        ctx.beginPath(); ctx.moveTo(...(prev||p)); ctx.lineTo(...p); ctx.stroke();
        prev=p;
        const data=ctx.getImageData(0,0,300,90).data;
        let clear=0;
        for(let i=3;i<data.length;i+=16) if(!data[i]) clear++;
        const pct=Math.floor(clear/67.5);
        if(pct>=50) c.remove();
        update(pct>=50 && '擦亮心镜，读到「'+phrase+'」','已擦去 '+pct+'%');
      }
      c.onpointerdown=e=>{if(e.isTrusted)c.setPointerCapture(e.pointerId); wipe(e);};
      c.onpointermove=e=>{if(prev) wipe(e);};
      c.onpointerup=c.onpointercancel=()=>{prev=null;};
    } else if(floor===6){
      hint.textContent='选两枚印记，写下寄语，再盖火漆。';
      select(['🌸 初遇','🍂 告别','🌊 远行','🏡 归家'],2,a=>{
        update(null,a.length+'/2 枚');
        if(a.length!==2) return;
        board.replaceChildren();
        const letter=add('div',a.join(' · '),board);
        ['愿你心有所归','愿你勇敢去爱','愿你自在如风'].forEach(x=>button(x,()=>{
          board.replaceChildren(letter);
          add('p',x,letter);
          button('盖火漆',()=>{
            board.replaceChildren(letter);
            letter.className='sealed';
            update('封存'+a.join('、')+'，寄语「'+x+'」');
          });
        }));
      });
    } else {
      hint.textContent='依次点亮 1 到 4 号记忆星。';
      board.classList.add('orbit');
      const stars=[1,2,3,6].map(f=>records[f][step]?.title || f+'F');
      const points=[[14,63],[38,25],[62,72],[86,34]].map(([x,y])=>[x,step===1?100-y:step===2?y*.7+10:y]);
      let next=0;
      points.forEach(([x,y],i)=>{
        const b=button('★ '+(i+1),()=>{
          if(next!==i) return;
          b.disabled=true;
          if(i){
            const [u,v]=points[i-1];
            const line=add('i','',board);
            line.style.cssText='left:'+u+'%;top:'+v+'%;width:'+(x-u)+'%;height:'+Math.abs(y-v)+'%;transform:skewY('+Math.atan2((y-v)*board.clientHeight,(x-u)*board.clientWidth)+'rad)';
          }
          next++;
          update(next===4 && '连成星座：'+stars.join(' → '),'点亮了 '+stars[i]);
        });
        b.title=stars[i];
        b.style.cssText='left:'+x+'%;top:'+y+'%';
      });
    }
  }
  game.MiniGames={mount};
})(window.TowerGame);
