(function(game,T){
  'use strict';
  T.ColorManagement.legacyMode=false;
  const floors=game.STORY_DATA.floors;
  const level=n=>(n-4)*1.55+(n>4?0.84:-0.84);
  const clamp=(v,min,max)=>Math.max(min,Math.min(v,max));
  const vec=(...xyz)=>new T.Vector3(...xyz);
  const gold=0xffbb50;
  function mesh(parent,geometry,color,x,y,z,lit=true){
    const material=lit ? new T.MeshStandardMaterial({color,roughness:.68}) : new T.MeshBasicMaterial({color});
    const obj=new T.Mesh(geometry,material);
    obj.position.set(x,y,z);
    parent.add(obj);
    return obj;
  }
  function disk(parent,r,h,c,y,x=0,z=0){
    return mesh(parent,new T.CylinderGeometry(r,r*.97,h,40),c,x,y,z);
  }
  function ball(parent,r,c,x,y,z){
    return mesh(parent,new T.SphereGeometry(r,16,12),c,x,y,z);
  }
  function ring(parent,r,c,y){
    const m=mesh(parent,new T.TorusGeometry(r,.035,6,48),c,0,y,0,false);
    m.rotation.x=Math.PI/2;
    return m;
  }
  function group(parent,x,y,z){
    const g=new T.Group();
    parent.add(g);
    g.position.set(x,y,z);
    return g;
  }
  function figure(parent,x,y,soul){
    const g=group(parent,x,y,1.05);
    const coat=soul?0x4ebdde:0xef6146, skin=soul?0xd5ffff:0xffd6aa;
    ball(g,.29,coat,0,.36,0).scale.y=1.16;
    ball(g,.35,skin,0,.83,0);
    ball(g,.36,soul?0x80eafd:0x693e36,0,.97,-.055).scale.y=.72;
    for(const side of [-1,1]){
      ball(g,.045,0x422f43,.128*side,.82,.323);
      ball(g,.1,skin,.29*side,.39,.06);
      ball(g,.115,coat,.14*side,.11,.07);
    }
    if(soul) ring(g,.29,0xfff7a1,1.32);
    else ball(g,.11,gold,.12,1.23,0);
    return g;
  }
  function box(g,w,h,d,color,x,y,z){
    return mesh(g,new T.BoxGeometry(w,h,d),color,x,y,z);
  }
  function texture(w,h,draw){
    const c=document.createElement('canvas');
    c.width=w;c.height=h;
    draw(c.getContext('2d'));
    const map=new T.CanvasTexture(c);
    map.encoding=T.sRGBEncoding;
    return map;
  }
  function mural(n,style){
    return texture(1024,320,c=>{
      const rect=(col,...args)=>{c.fillStyle=col;c.fillRect(...args);};
      const stamp=(color,size,text,x,y)=>{
        c.fillStyle=color;c.font='bold '+size+'px serif';c.fillText(text,x,y);
      };
      const trim=style?.secondary || '#b87c52';
      rect(style?.primary || '#ffebca',0,0,1024,320);
      rect(trim,0,228,1024,92);
      if(n===1){
        for(let x=10;x<1024;x+=55)for(let y=30;y<235;y+=48)stamp('#d89568',22,'✿',x+y%5*6,y);
      }else if(n===2){
        rect('#97613a',146,16,730,205);rect(trim,155,24,712,188);
        stamp('#fffbd0',40,'今天的梦想  ✧  明天的我',243,92);
        stamp('#b4d9e1',28,'x + y = ∞    ·    认真听自己的声音',290,162);
      }else if(n===7){
        for(let i=0;i<110;i++)stamp('#fff1bc',8+i%17,'✦',i*137%1024,i*47%240);
        stamp('#fff1bc',110,'☾',680,129);
      }else{
        for(let x=0;x<1024;x+=44)rect(trim,x,n===6?0:175,5,320);
        if(n===6){
          stamp('#647547',125,'竹',80,170);
          rect('#fff6d5',455,0,126,265);stamp('#534736',56,'静',485,94);stamp('#534736',56,'心',485,180);
        }else for(let j=0;j<3;j++){
          const x=180+232*j;
          rect(n===3?'#fefaf2':'#855b46',x,30,170,124);
          rect(['#9dc9ca','#f5c576','#cb896f'][j],x+7,37,156,110);
          stamp('#fff8db',68,['☀','☁','山'][j],x+45,122);
          if(n===3)rect('#ffdf8e',x+56,17,54,26);
        }
      }
    });
  }
  const wood=['#b97443','#956444','#9e9586','#a85e35','#634334','#824729','#655781'];
  function anchors(n){
    return {table:[-1.62,[.45,.57,.5,.56,.4,.45,.51][n-1],.98],
      desk:[1.52,n===5?.67:.58,.85],wall:[-.49,1.02,-1.4],shelf:[1.56,.83,-1.16]};
  }
  function buildFloor(scene,{floor:n,palette:p,wallStyle},state){
    const g=group(scene,0,level(n),0),r=3.04-.085*n,h=n===7?1.55:level(n+1)-level(n);
    g.userData.floor=n;
    const trim=wood[n-1],a=anchors(n);
    const floorTone=['#e9b87a','#b9b798','#c4b3a0','#ecc298','#ae8f79','#c49a62','#837697'][n-1];
    // Four spans leave an open light well down the centre.
    for(const side of [-1,1]){
      box(g,r*2,.15,r-.56,floorTone,0,0,side*(r+.56)/2);
      box(g,r-.56,.15,1.12,floorTone,side*(r+.56)/2,0,0);
    }
    const base=box(g,r*2+.35,.13,.19,p.accent,0,-.08,r);
    for(let k=-6;k<=6;k++){
      if(Math.abs(k)<2)continue;
      box(g,r*2,.004,.018,trim,0,.077,k*r/7);
    }
    // Back wall framing, projecting returns and window.
    for(const sign of [-1,1]){
      box(g,.12,1.43,.16,trim,sign*2.43,.76,-1.56);
      box(g,.08,1.29,1.7,p.wall,sign*2.43,.72,-.7);
      box(g,.12,1.34,.13,trim,sign*2.43,.74,.15);
      box(g,.14,.08,1.82,trim,sign*2.43,1.41,-.7);
    }
    box(g,4.94,.09,.15,trim,0,1.43,-1.57);
    box(g,4.94,.08,.15,trim,0,.14,-1.57);
    if([1,3,4,5].includes(n)){
      box(g,1.05,.87,.1,trim,-1.71,.83,-1.53);
      for(const x of [-1.94,-1.48])for(const y of [.65,1.02])
        box(g,.417,.32,.08,y<.8?0x91c4b4:0xa3dafa,x,y,-1.45);
      box(g,1.19,.065,.3,trim,-1.71,.38,-1.4);
    }
    const shell=group(g,0,0,0);
    g.userData.shell=shell;
    for(let i=0;i<4;i++){
      const side=group(shell,0,0,0);
      side.rotation.y=i*Math.PI/2;
      box(side,.17,h,.17,trim,r-.22,h/2,r-.22);
      box(side,2*r+.38,.13,.38,trim,0,-.085,r);
      box(side,2*r+.52,.07,.44,p.accent,0,-.14,r+.05);
      box(side,2*r,.054,.06,gold,0,.33,r);
      for(let k=-4;k<=4;k++)box(side,.045,.32,.045,trim,k*r/4,.17,r);
      if(i===1 || i===3)box(side,3.12,1.3,.08,p.wall,0,.73,r-.22);
    }
    if(n<7)for(let j=0;j<13;j++){
      const step=group(shell,0,h*j/13,0);
      step.rotation.y=Math.PI+(j/13-.5)*1.69;
      box(step,.48,.09,.66,'#c18d62',0,0,r+.15);
    }
    const wall=box(g,4.84,1.35,.09,0xffffff,0,.75,-1.61);
    wall.material.map=mural(n,wallStyle);
    g.userData.art=wall.material.map.image;
    for(const key of ['table','desk','shelf']){
      const [x,y,z]=a[key],w=key==='shelf'?(n===5?1.68:1.37):key==='table' && n===1?1.29:1.55;
      box(g,w,.08,.64,trim,x,y-.04,z);
      box(g,w+.03,.03,.67,p.accent,x,y-.022,z);
      if(key==='desk'){
        box(g,w-.22,.145,.51,trim,x,y-.15,z);
        for(const dx of [-.31,.31])ball(g,.033,gold,x+dx,y-.15,z+.27);
      }
      if(key==='shelf' && [4,5,7].includes(n)){
        box(g,w,1.22,.06,trim,x,.69,z-.32);
        box(g,w,.07,.6,trim,x,1.3,z);
      }
      for(const sign of [-1,1]){
        const leg=box(g,key==='shelf' || n===5?.11:.065,y,.48,trim,x+sign*(w/2-.09),y/2,z);
        if(n===3 && key==='table')leg.rotation.z=sign*.46;
      }
      if(key==='shelf'){
        box(g,w,.05,.6,trim,x,.4,z);
        for(let k=0;k<7;k++){
          if(n===1 || n===6)ball(g,.088,k%2?p.accent:gold,x-.57+.19*k,.53,z);
          else box(g,.113,.19+k%3*.055,.28,[p.accent,p.glow,0x678d85][k%3],x-.55+k*.17,.57,z);
        }
      }
      if(key==='desk' && n===3)box(g,.66,.42,.08,0x374756,x,y+.22,z-.31);
      if(key==='table' && [4,5,6].includes(n))disk(g,.115,.15,p.wall,y+.08,x-.57,z-.18);
    }
    return base;
  }
  const light=document.createElement('canvas');
  light.width=light.height=64;
  const brush=light.getContext('2d');
  const fade=brush.createRadialGradient(32,32,0,32,32,32);
  fade.addColorStop(0,'#fff');
  fade.addColorStop(1,'#fff0');
  brush.fillStyle=fade;
  brush.fillRect(0,0,64,64);
  const glowMap=new T.CanvasTexture(light);
  function glow(parent,color,size){
    const sprite=new T.Sprite(new T.SpriteMaterial({map:glowMap,color,opacity:.55,depthWrite:false}));
    sprite.scale.set(size,size,1);
    parent.add(sprite);
  }
  function jewel(parent,r,i,count){
    const [x,y,z]=anchors(r.floor)[r.placementSpot];
    const wall=r.placementSpot==='wall';
    const g=group(parent,x+(i-(count-1)/2)*.435,level(r.floor)+y+(wall?0:.18),z);
    g.userData.record=r;
    g.userData.rest=g.position.y;
    const index=r.floor;
    const step=game.STORY_DATA.events[index].findIndex(e=>e.id===r.eventId);
    const icon=Array.from('🌞⛵🩹💭📜📻🎫✈🍜🔑📁🏡🍵🎐🪞💌📕🍂📘🪁⭐')[(index-1)*3+step] || '✦';
    g.userData.icon=icon;
    g.name=r.propType;
    const frame=box(g,.36,.36,wall?.055:.18,0xffc567,0,0,0);
    const face=box(g,.32,.32,.02,0xffffff,0,0,wall?.036:.097);
    face.material.map=texture(128,128,c=>{
      c.fillStyle='#fff3d3';c.fillRect(0,0,128,128);
      c.font='92px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(icon,64,67);
    });
    if(wall)ball(g,.032,gold,0,.208,0);
    else {
      frame.rotation.y=.04;
      if(/album|letter|card|pledge|folder|drawing|picture|frame/.test(r.propType)){
        box(g,.39,.04,.25,0x9f5536,0,-.16,0);
        box(g,.032,.36,.2,0xb0603f,-.18,0,0);
      }else if(/lamp|jar|mirror|chime/.test(r.propType)){
        disk(g,.205,.05,gold,-.155);
        ball(g,.048,gold,0,.21,0);
      }else{
        box(g,.36,.33,.22,floors[index-1].palette.accent,0,0,-.08);
      }
    }
    glow(g,0xffde76,.72);
    return g;
  }
  function chamber(scene){
    const g=group(scene,0,1.41,0);
    const s=new T.Shape();
    s.moveTo(0,-.56);
    s.bezierCurveTo(-1.36,.34,-.41,.86,0,.38);
    s.bezierCurveTo(.41,.86,1.36,.34,0,-.56);
    mesh(g,new T.ExtrudeGeometry(s,{depth:.3,bevelSize:.09,bevelThickness:.13,bevelSegments:5}),0xff526a,0,0,-.15);
    const orbit=ring(g,1.04,0xffee99,0);
    orbit.rotation.x+=.24;
    glow(g,0xff9187,2.46);
    for(const x of [-1,1]) ball(orbit,.093,gold,x,0,0);
    return g;
  }
  class TowerRenderer{
    constructor(stage,enter,review){
      this.stage=stage;
      this.enter=enter;
      this.review=review;
      this.camera=new T.OrthographicCamera(-4,4,7,-7,.1,80);
      this.ray=new T.Raycaster();
      this.reset();
      const canvas=this.canvas=document.createElement('canvas');
      stage.replaceChildren(canvas);
      const context=canvas.getContext('webgl2',{alpha:true,antialias:true}) || canvas.getContext('webgl',{alpha:true,antialias:true});
      if(context){
        this.gl=new T.WebGLRenderer({canvas,context,alpha:true,antialias:true});
        this.gl.outputEncoding=T.sRGBEncoding;
        canvas.addEventListener('webglcontextlost',e=>{
          e.preventDefault();
          const flat=this.canvas=document.createElement('canvas');
          canvas.replaceWith(flat);
          this.gl=null;
          this.ctx=flat.getContext('2d');
          stage.dataset.renderer='canvas';
          this.controls();
          if(this.scene && stage.clientWidth)this.resize();
        });
        this.gl.setPixelRatio(Math.min(2,devicePixelRatio));
      } else this.ctx=canvas.getContext('2d');
      stage.dataset.renderer=this.gl?'webgl':'canvas';
      const button=(parent,label,action)=>{
        const b=document.createElement('button');
        parent.append(b);
        b.textContent=label;
        b.onclick=action;
        return b;
      };
      const nav=document.createElement('div');
      nav.className='view-tools';
      stage.after(nav);
      button(nav,'重置视角',()=>this.fly(0));
      button(nav,'聚焦当前层',()=>{
        this.fly(this.state.bodyFloor);
      });
      this.labels=floors.map(({floor,stage:name})=>{
        const b=button(stage,floor+'F',()=>this.fly(floor));
        b.className='level';
        b.onpointerenter=()=>this.hover({floor});
        b.onpointerleave=()=>this.hover();
        b.title=name+' · 记忆展柜';
        return b;
      });
      this.tip=document.createElement('small');
      this.tip.className='tower-tip';
      stage.append(this.tip);
      this.controls();
      new ResizeObserver(()=>{if(stage.clientWidth && this.scene)this.resize();}).observe(stage);
    }
    reset(){this.yaw=.09;this.pitch=.065;this.target=1.4;this.zoom=.92;}
    fly(floor){
      const previousZoom=this.zoom;
      this.room=floor;
      this.onView?.(floor);
      this.hover();
      const from=[this.yaw,this.pitch,this.target,previousZoom];
      this.resize();
      const to=floor?[-.045,.205,level(floor)+.74,this.fit()]:[.09,.065,1.4,Math.min(.9,1.7*this.w/this.h)];
      this.flight={from,to,start:performance.now()};
      this.draw();
    }
    fit(){return Math.min(4.38,2.55*this.w/this.h);}
    resize(){
      const w=this.w=this.stage.clientWidth,h=this.h=this.stage.clientHeight;
      if(this.gl) this.gl.setSize(w,h,false);
      else {this.canvas.width=w*2;this.canvas.height=h*2;this.ctx.scale(2,2);}
      if(this.room && !this.flight)this.zoom=this.fit();
      this.camera.right=7*w/h;
      this.camera.left=-this.camera.right;
      this.draw();
    }
    controls(){
      const c=this.canvas;
      let start;
      c.onpointerdown=e=>{
        if(e.button!==0 || start)return;
        if(e.isTrusted)c.setPointerCapture(e.pointerId);
        start={id:e.pointerId,x:e.clientX,y:e.clientY,yaw:this.yaw,pitch:this.pitch};
        this.hover();
      };
      c.onpointermove=e=>{
        if(!start) return this.hover(this.pick(e));
        if(start.id!==e.pointerId)return;
        const x=e.clientX-start.x,y=e.clientY-start.y;
        if(!start.drag && Math.hypot(x,y)<4)return;
        start.drag=true;
        this.flight=null;
        this.yaw=start.yaw-x*.014;
        this.pitch=clamp(start.pitch+y*.006,-.65,.75);
        if(this.room)this.yaw=clamp(this.yaw,-.4,.4);
        this.draw();
      };
      c.onpointerup=e=>{
        if(start?.id!==e.pointerId)return;
        const hit=!start.drag && this.pick(e);
        start=null;
        if(hit?.heart){if(this.ready)this.enter();}
        else if(hit?.record)this.review(hit.floor,hit.record.id);
        else if(hit?.floor && !this.room)this.fly(hit.floor);
      };
      c.onpointercancel=()=>{start=null;};
      c.onpointerleave=()=>this.hover();
      c.onwheel=e=>{
        e.preventDefault();
        this.flight=null;
        this.zoom=clamp(this.zoom*Math.exp(-e.deltaY*.001),.5,this.room?7:3.3);
        this.draw();
      };
    }
    hover(hit){
      this.bases.forEach((base,i)=>base.material.emissive.set(hit?.floor===i+1?0x81542a:0));
      this.gems.forEach(g=>g.scale.setScalar(hit?.record===g.userData.record?1.19:1));
      this.highlight=hit?.floor;
      this.canvas.style.cursor=hit?'pointer':'grab';
      this.tip.textContent=!hit?'':hit.heart?(this.ready?'进入悬空心室':'悬空心室 · 暂不可进入'):
        hit.floor+'F · '+((hit.record && hit.record.title+' · '+(game.STORY_DATA.events[hit.floor].find(e=>e.id===hit.record.eventId)?.placement?.propLabel || hit.record.taskName)+' · '+hit.record.placementLabel) || floors[hit.floor-1].stage+' · '+this.state.floorRecords[hit.floor].length+' 份记忆');
    }
    project(obj){
      const p=obj.getWorldPosition(vec()).project(this.camera);
      return [(1+p.x)*this.w/2,(1-p.y)*this.h/2];
    }
    pick(e){
      const rect=this.canvas.getBoundingClientRect(),x=e.clientX-rect.left,y=e.clientY-rect.top;
      const unit=this.h*this.zoom/14;
      const near=(obj,r)=>{
        const [u,v]=this.project(obj);
        return Math.hypot(x-u,y-v)<unit*r;
      };
      if(!this.room && near(this.heart,.74))return {heart:true};
      const distance=g=>{
        const [a,b]=this.project(g);
        return Math.hypot(a-x,b-y);
      };
      const closest=this.gems.filter(g=>g.visible).sort((a,b)=>distance(a)-distance(b))[0];
      if(closest && near(closest,Math.max(.215,7/unit))){
        const g=closest;
        const record=g.userData.record;
        return {floor:record.floor,record};
      }
      if(this.room)return;
      if(this.gl){
        this.ray.setFromCamera({x:x/this.w*2-1,y:1-y/this.h*2},this.camera);
        let obj=this.ray.intersectObjects(this.scene.children,true)[0]?.object;
        while(obj){
          if(obj===this.heart)return {heart:true};
          if(obj.userData.record)return {floor:obj.userData.record.floor,record:obj.userData.record};
          if(obj.userData.floor)return {floor:obj.userData.floor};
          obj=obj.parent;
        }
      }
      if(Math.abs(x-this.w/2)<unit*2.84){
        for(const [i,b] of this.bases.entries()){
          const dy=(this.project(b.parent)[1]-y)/unit;
          if(dy>=-.12 && dy<1.46)return {floor:i+1};
        }
      }
    }
    stop(){cancelAnimationFrame(this.frame);}
    render(state,ready){
      this.stop();
      if(this.scene && JSON.stringify(this.state.floorRecords)===JSON.stringify(state.floorRecords)
        && state.bodyFloor===this.state.bodyFloor && state.spiritFloor===this.state.spiritFloor){
        this.ready=ready;
        this.hover();
        this.resize();
        this.animate();
        return;
      }
      if(this.scene)this.scene.traverse(o=>{
        if(!o.isSprite)o.geometry?.dispose();
        if(o.material?.map && o.material.map!==glowMap)o.material.map.dispose();
        o.material?.dispose();
      });
      const latest=this.state && state.turn>this.state.turn?state.turn:0;
      this.state=state;this.ready=ready;
      const scene=this.scene=new T.Scene();
      scene.add(new T.HemisphereLight(0xfff6eb,0xf4a787,.81));
      const sun=new T.DirectionalLight(0xfff5de,.91);
      sun.position.set(-5,8,6);
      scene.add(sun);
      this.bases=floors.map(f=>buildFloor(scene,f,state));
      const roof=this.roof=group(scene,0,level(7)+1.52,0);
      roof.userData.floor=7;
      box(roof,5.45,.17,5.45,gold,0,0,0);
      mesh(roof,new T.ConeGeometry(3.93,1.12,4),0x40507e,0,.62,0).rotation.y=Math.PI/4;
      mesh(roof,new T.OctahedronGeometry(.28),gold,0,1.35,0);

      this.steps=group(scene,0,level(1),0);
      for(let i=0;i<3;i++)box(this.steps,6.12+i*.35,.12,6.12+i*.35,0x99867d,0,-.22-i*.12,0);
      this.heart=chamber(scene);
      this.gems=Object.values(state.floorRecords).flatMap(rows=>rows.map(r=>{
        const same=rows.filter(other=>other.placementSpot===r.placementSpot);
        const obj=jewel(scene,r,same.indexOf(r),same.length);
        if(r.turn===latest)obj.userData.drop=performance.now();
        return obj;
      }));
      const body=level(state.bodyFloor)+.16,spirit=level(state.spiritFloor)+.16;
      this.people=[figure(scene,-1.66,body,false),figure(scene,1.66,spirit,true)];
      for(const g of this.people){
        const shadow=disk(g,.39,.012,0x553525,-.011);
        shadow.material.transparent=true;
        shadow.material.opacity=.25;
        shadow.scale.z=.7;
        for(const side of [-1,1])ball(g,.04,0xff9878,side*.195,.754,.268);
      }
      const color=body===spirit?0xffc132:0x96dfff;
      const path=new T.QuadraticBezierCurve3(vec(-1.55,body+.49,1.1),vec(0,(body+spirit)/2-.23,body===spirit?2:5),vec(1.55,spirit+.49,1.1));
      this.thread=mesh(scene,new T.TubeGeometry(path,40,.035,6),color,0,0,0,false);
      this.mist=mesh(scene,new T.TubeGeometry(path,40,.113,6),color,0,0,0,false);
      this.mist.material.transparent=true;
      this.mist.material.depthWrite=false;
      this.hover();
      this.resize();
      this.animate();
    }
    animate(){
      const tick=()=>{this.draw();this.frame=requestAnimationFrame(tick);};
      this.frame=requestAnimationFrame(tick);
    }
    draw(){
      const t=performance.now()/1000,c=this.camera;
      if(this.flight){
        const {start,from,to}=this.flight;
        const k=clamp((performance.now()-start)/480,0,1);
        [this.yaw,this.pitch,this.target,this.zoom]=from.map((v,i)=>v+(to[i]-v)*k*k*(3-2*k));
        if(k===1)this.flight=null;
      }
      const room=this.room;
      for(const o of [this.steps,this.roof,this.heart,this.thread,this.mist])o.visible=!room;
      this.bases.forEach((base,i)=>{
        base.parent.visible=!room || i+1===room;
        base.parent.userData.shell.visible=!room;
      });
      c.position.setFromSphericalCoords(22,Math.PI/2-this.pitch,this.yaw);
      c.position.y+=this.target;
      c.lookAt(0,this.target,0);
      c.zoom=this.zoom;
      c.updateProjectionMatrix();c.updateMatrixWorld();
      this.heart.position.y=1.41+.075*Math.sin(2*t);
      this.heart.rotation.y=this.yaw;
      this.heart.children[1].rotation.z=t;
      this.mist.material.opacity=.27+.16*Math.sin(3*t);
      this.people.forEach((g,i)=>{
        const active=room && i===this.speaking;
        g.rotation.y=this.yaw;
        g.position.set((i?1:-1)*(room ? .52 : 1.66),level(room || (i?this.state.spiritFloor:this.state.bodyFloor))+.1+(active ? .07*Math.abs(Math.sin(t*4)):0),1.51);
        g.scale.setScalar(room && i ? .65+room*.042:.94);
        g.children[0].material.emissive.set(active?0x894b18:0);
      });
      this.gems.forEach((g,i)=>{
        g.visible=!room || g.userData.record.floor===room;
        g.position.y=g.userData.rest+(g.userData.drop?Math.max(0,1-(performance.now()-g.userData.drop)/480)**2*.4:0);
      });
      if(this.gl)this.gl.render(this.scene,c);
      else this.paint(t);
      this.labels.forEach((b,i)=>{
        b.hidden=!!room;
        b.style.top=this.project(this.bases[i].parent)[1]-this.h*this.zoom*.05+'px';
        b.classList.toggle('current',this.state.bodyFloor===i+1 || this.highlight===i+1);
      });
    }
    paint(t){
      const ctx=this.ctx,u=this.h*this.zoom/14,x=this.w/2;
      ctx.clearRect(0,0,this.w,this.h);
      ctx.textAlign='center';ctx.textBaseline='middle';
      const icon=(obj,text,color,size,offset=0)=>{
        const [a,b]=this.project(obj);
        ctx.font=size*u+'px sans-serif';ctx.fillStyle=color;
        ctx.fillText(text,a,b-offset*u);
      };
      this.bases.forEach((base,i)=>{
        if(!base.parent.visible)return;
        const y=this.project(base.parent)[1],p=floors[i].palette;
        ctx.fillStyle=this.highlight===i+1?'#ffe981':p.wall;
        ctx.fillRect(x-u*2.5,y-u*1.53,u*5,u*1.53);
        ctx.drawImage(base.parent.userData.art,x-2.42*u,y-1.43*u,4.84*u,1.35*u);
        for(const [key,[a,b,z]] of Object.entries(anchors(i+1))){
          if(key==='wall')continue;
          ctx.fillStyle=wood[i];
          const left=x+(a*Math.cos(this.yaw)-z*Math.sin(this.yaw)-.7)*u;
          const top=y+u*(z*Math.sin(this.pitch)-b);
          ctx.fillRect(left,top,u*1.4,u*.08);
          for(const off of [.05,1.28])ctx.fillRect(left+off*u,top,.07*u,b*u);
        }
        ctx.fillStyle=p.accent;
        for(let j=0;j<6;j++){
          const a=j*Math.PI/3-this.yaw;
          ctx.globalAlpha=Math.cos(a)>0?.8:.23;
          ctx.fillRect(x+u*2.42*Math.sin(a),y-u*1.48,u*.12,u*1.48);
        }
        ctx.globalAlpha=1;
        ctx.beginPath();ctx.ellipse(x,y,u*2.8,u*(.14+Math.abs(this.pitch)*.5),0,0,Math.PI*2);ctx.fill();
      });
      if(!this.room)icon(this.bases[6],'▲','#475780',1.6,1.94);
      const [a,b]=this.project(this.people[0]),[d,e]=this.project(this.people[1]);
      if(!this.room){ctx.beginPath();ctx.moveTo(a,b-u*.5);ctx.quadraticCurveTo(x,(b+e)/2,d,e-u*.5);
      ctx.strokeStyle='#'+this.mist.material.color.getHexString(T.SRGBColorSpace);ctx.lineWidth=3+Math.sin(t*3);ctx.stroke();}
      icon(this.people[0],'🧒','#ee8662',1,.54);
      icon(this.people[1],'👻','#80dfff',1,.54);
      if(!this.room)icon(this.heart,'♥','#eb4760',1.5);
      this.gems.forEach(g=>g.visible && icon(g,g.userData.icon,'#fff',.38*g.scale.x,0));
    }
  }
  game.TowerRenderer=TowerRenderer;
})(window.TowerGame,window.THREE);
