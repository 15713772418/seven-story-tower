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
  function buildFloor(scene,{floor:n,palette:p},state){
    const g=group(scene,0,level(n),0);
    g.userData.floor=n;
    const base=disk(g,2.84,.19,p.accent,0);
    disk(g,2.73,.085,p.wall,.12);
    ring(g,2.78,n===state.bodyFloor?0xfffb9d:0xffdaa2,-.08);
    disk(g,1.13,.12,p.accent,.21);
    disk(g,1.04,.05,p.glow,.29);
    // Six open bays with scalloped lintels and gilded column caps.
    for(let i=0;i<6;i++){
      const bay=group(g,0,0,0);
      bay.rotation.y=i*Math.PI/3;
      const x=1.23,z=2.13,h=n===7?1.5:level(n+1)-level(n);
      disk(bay,.125,h,p.wall,h/2,x,z);
      for(const y of [.23,h-.19]) disk(bay,.192,.14,p.accent,y,x,z);
      const arch=new T.CatmullRomCurve3([vec(-x,h-.63,z),vec(-.91,h-.26,z),vec(0,h-.13,z),vec(.91,h-.26,z),vec(x,h-.63,z)]);
      mesh(bay,new T.TubeGeometry(arch,20,.087,6),p.wall,0,0,0);
      ball(bay,.09,p.glow,0,h-.27,z);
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
    const a=i*2*Math.PI/count+(count===3?0:Math.PI/2);
    const radius=count===1?0:.76;
    const g=group(parent,radius*Math.sin(a),level(r.floor)+.77,radius*Math.cos(a));
    g.userData.record=r;
    const shapes=[
      ()=>new T.BoxGeometry(.54,.48,.48),()=>new T.TetrahedronGeometry(.4),
      ()=>new T.OctahedronGeometry(.36),()=>new T.CylinderGeometry(.25,.29,.52,6),
      ()=>new T.TorusGeometry(.23,.09,10,32),()=>new T.BoxGeometry(.61,.42,.17),
      ()=>new T.IcosahedronGeometry(.32)
    ];
    glow(g,floors[r.floor-1].palette.glow,1.32);
    const gem=mesh(g,shapes[r.floor-1](),floors[r.floor-1].palette.accent,0,0,0);
    gem.material.emissive.set(gem.material.color).multiplyScalar(.28);
    if(r.floor===1){
      mesh(g,new T.BoxGeometry(.58,.08,.53),gold,0,.1,0);
      mesh(g,new T.BoxGeometry(.09,.49,.51),gold,0,0,0);
    }
    if(r.floor===6)ball(g,.092,0xbe4436,0,0,.09);
    const halo=ring(g,.39,[0xffda64,0xafffff,0xffbada][i],0);
    halo.rotation.x+=.36;
    ball(g,.064,0xfff3af,.39,0,0);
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
      button(nav,'重置视角',()=>{this.reset();this.draw();});
      button(nav,'聚焦当前层',()=>{
        this.target=level(this.state.bodyFloor)+.75;
        this.zoom=2.3; this.pitch=.12; this.draw();
      });
      this.labels=floors.map(({floor,stage:name})=>{
        const b=button(stage,floor+'F',()=>review(floor));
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
    resize(){
      const w=this.w=this.stage.clientWidth,h=this.h=this.stage.clientHeight;
      if(this.gl) this.gl.setSize(w,h,false);
      else {this.canvas.width=w*2;this.canvas.height=h*2;this.ctx.scale(2,2);}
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
        this.yaw=start.yaw-x*.014;
        this.pitch=clamp(start.pitch+y*.006,-.65,.75);
        this.draw();
      };
      c.onpointerup=e=>{
        if(start?.id!==e.pointerId)return;
        const hit=!start.drag && this.pick(e);
        start=null;
        if(hit?.heart){if(this.ready)this.enter();}
        else if(hit?.floor)this.review(hit.floor,hit.record?.id);
      };
      c.onpointercancel=()=>{start=null;};
      c.onpointerleave=()=>this.hover();
      c.onwheel=e=>{
        e.preventDefault();
        this.zoom=clamp(this.zoom*Math.exp(-e.deltaY*.001),.72,3.3);
        this.draw();
      };
    }
    hover(hit){
      this.bases.forEach((base,i)=>base.material.emissive.set(hit?.floor===i+1?0x81542a:0));
      this.gems.forEach(g=>g.scale.setScalar(hit?.record===g.userData.record?1.19:1));
      this.highlight=hit?.floor;
      this.canvas.style.cursor=hit?'pointer':'grab';
      this.tip.textContent=!hit?'':hit.heart?(this.ready?'进入悬空心室':'悬空心室 · 暂不可进入'):
        hit.floor+'F · '+(hit.record?.title || floors[hit.floor-1].stage+' · '+this.state.floorRecords[hit.floor].length+' 份记忆');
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
      if(near(this.heart,.74))return {heart:true};
      for(const g of this.gems) if(near(g,.44)){
        const record=g.userData.record;
        return {floor:record.floor,record};
      }
      if(this.gl){
        this.ray.setFromCamera({x:x/this.w*2-1,y:1-y/this.h*2},this.camera);
        let obj=this.ray.intersectObjects(this.scene.children,true)[0]?.object;
        while(obj){
          if(obj===this.heart)return {heart:true};
          if(obj.userData.floor)return {floor:obj.userData.floor};
          obj=obj.parent;
        }
      }
      if(Math.abs(x-this.w/2)<unit*2.84){
        for(const [i,b] of this.bases.entries()){
          const dy=(this.project(b)[1]-y)/unit;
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
        o.material?.dispose();
      });
      if(this.state?.bodyFloor!==state.bodyFloor && this.target!==1.4)this.target=level(state.bodyFloor)+.75;
      this.state=state;this.ready=ready;
      const scene=this.scene=new T.Scene();
      scene.add(new T.HemisphereLight(0xfff6eb,0xf4a787,.81));
      const sun=new T.DirectionalLight(0xfff5de,.91);
      sun.position.set(-5,8,6);
      scene.add(sun);
      this.bases=floors.map(f=>buildFloor(scene,f,state));
      const roof=group(scene,0,level(7)+1.52,0);
      roof.userData.floor=7;
      disk(roof,2.93,.18,gold,0);
      mesh(roof,new T.ConeGeometry(2.96,1.12,12),0x40507e,0,.62,0);
      mesh(roof,new T.OctahedronGeometry(.28),gold,0,1.35,0);
      ring(roof,1.48,gold,.59);
      disk(scene,3.04,.26,0x99634b,level(1)-.2);
      this.heart=chamber(scene);
      this.gems=Object.values(state.floorRecords).flatMap(rows=>rows.map((r,i)=>jewel(scene,r,i,rows.length)));
      const body=level(state.bodyFloor)+.16,spirit=level(state.spiritFloor)+.16;
      this.people=[figure(scene,-1.66,body,false),figure(scene,1.66,spirit,true)];
      const color=body===spirit?0xffc132:0x96dfff;
      const path=new T.QuadraticBezierCurve3(vec(-1.55,body+.49,1.1),vec(0,(body+spirit)/2-.23,body===spirit?2:5),vec(1.55,spirit+.49,1.1));
      mesh(scene,new T.TubeGeometry(path,40,.035,6),color,0,0,0,false);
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
      c.position.setFromSphericalCoords(22,Math.PI/2-this.pitch,this.yaw);
      c.position.y+=this.target;
      c.lookAt(0,this.target,0);
      c.zoom=this.zoom;
      c.updateProjectionMatrix();c.updateMatrixWorld();
      this.heart.position.y=1.41+.075*Math.sin(2*t);
      this.heart.rotation.y=this.yaw;
      this.heart.children[1].rotation.z=t;
      this.mist.material.opacity=.27+.16*Math.sin(3*t);
      this.people.forEach(g=>g.rotation.y=this.yaw);
      this.gems.forEach((g,i)=>{
        g.rotation.y=t+i;
        g.position.y=level(g.userData.record.floor)+.77+.07*Math.sin(2*t+i);
      });
      if(this.gl)this.gl.render(this.scene,c);
      else this.paint(t);
      this.labels.forEach((b,i)=>{
        b.style.top=this.project(this.bases[i])[1]-this.h*this.zoom*.05+'px';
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
        const y=this.project(base)[1],p=floors[i].palette;
        ctx.fillStyle=this.highlight===i+1?'#ffe981':p.wall;
        ctx.fillRect(x-u*2.5,y-u*1.53,u*5,u*1.53);
        ctx.fillStyle=p.accent;
        for(let j=0;j<6;j++){
          const a=j*Math.PI/3-this.yaw;
          ctx.globalAlpha=Math.cos(a)>0?.8:.23;
          ctx.fillRect(x+u*2.42*Math.sin(a),y-u*1.48,u*.12,u*1.48);
        }
        ctx.globalAlpha=1;
        ctx.beginPath();ctx.ellipse(x,y,u*2.8,u*(.14+Math.abs(this.pitch)*.5),0,0,Math.PI*2);ctx.fill();
      });
      icon(this.bases[6],'▲','#475780',1.6,1.94);
      const [a,b]=this.project(this.people[0]),[d,e]=this.project(this.people[1]);
      ctx.beginPath();ctx.moveTo(a,b-u*.5);ctx.quadraticCurveTo(x,(b+e)/2,d,e-u*.5);
      ctx.strokeStyle='#'+this.mist.material.color.getHexString(T.SRGBColorSpace);ctx.lineWidth=3+Math.sin(t*3);ctx.stroke();
      icon(this.people[0],'🧒','#ee8662',1,.54);
      icon(this.people[1],'👻','#80dfff',1,.54);
      icon(this.heart,'♥','#eb4760',1.5);
      this.gems.forEach(g=>icon(g,'◆',floors[g.userData.record.floor-1].palette.accent,.86*g.scale.x,.02));
    }
  }
  game.TowerRenderer=TowerRenderer;
})(window.TowerGame,window.THREE);
