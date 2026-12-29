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
    obj.castShadow=lit;obj.receiveShadow=lit;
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
  const tau=Math.PI*2, cream=0xffe6b3, brass=0xce803a, teal=0x398d87, red=0xd8543e;
  const radius=n=>3.04-.075*n;
  function oval(g,x,y,z,w,h,d,c){
    const o=ball(g,1,c,x,y,z);
    o.scale.set(w,h,d);
    return o;
  }
  function polar(g,r,a,y=0){
    const p=group(g,r*Math.sin(a),y,r*Math.cos(a));
    p.rotation.y=a;
    return p;
  }
  function tube(g,points,r,c){
    return mesh(g,new T.TubeGeometry(new T.CatmullRomCurve3(points),points.length*3,r,6),c,0,0,0);
  }
  function figure(parent,x,y,soul){
    const g=group(parent,x,y,0),coat=soul?teal:red,hair=soul?0x79482d:0x482636;
    const body=mesh(g,new T.CylinderGeometry(.14,.265,.37,32),coat,0,.31,0);
    oval(g,0,.15,0,.264,.08,.26,coat);
    oval(g,0,.84,0,.425,.411,.403,0xffd39f);
    const locks=[oval(g,0,.955,-.065,.47,.415,.44,hair)];
    for(let i=-2;i<=2;i++){
      const lock=oval(g,i*.147,1.15-.034*i*i,.312-.035*i*i,.137,.195,.097,hair);
      lock.rotation.z=-.48+i*.14;locks.push(lock);
    }
    for(const k of [-1,1]){
      locks.push(oval(g,k*.392,.842,.035,.09,.213,.16,hair));
      if(soul)locks.push(ball(g,.145,hair,.385*k,1.18,-.08));
      oval(g,k*.15,.82,.381,.042,.064,.036,0x382332);
      ball(g,.014,0xffffff,k*.15-.009,.84,.414);
      oval(g,k*.145,.933,.367,.054,.014,.018,hair).rotation.z=k*.15;
      oval(g,k*.246,.742,.322,.074,.038,.025,0xfd8880);
      oval(g,k*.234,.36,.01,.078,.145,.094,coat).rotation.z=k*.45;
      ball(g,.073,0xffc79d,k*.287,.26,.073);
      oval(g,k*.134,.064,.065,.108,.072,.14,0x633742);
    }
    tube(g,[vec(-.053,.739,.387),vec(0,.711,.391),vec(.053,.739,.387)],.011,0x783727);
    oval(g,0,.494,0,.245,.073,.248,soul?gold:cream);
    oval(g,.114,.377,.208,.065,.146,.044,soul?gold:cream).rotation.z=.25;
    ball(g,.037,gold,0,.31,.206);
    if(!soul){
      oval(g,0,1.292,0,.398,.136,.36,red);
      ball(g,.065,gold,.038,1.431,0);
    }else{
      const aura=group(g,0,.75,-.36);
      glow(aura,0xfff3a8,2.2);
      const dust=group(g,0,.61,0);
      for(let i=0;i<10;i++)ball(polar(dust,.54,i*.628),.019,cream,0,.48*Math.sin(i*4),0);
      g.userData={dust,locks,body};
    }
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
      desk:[1.52,n===5?.67:.58,.85],wall:[-.27,1.031,-radius(n)+.427],shelf:[1.56,.83,-1.16]};
  }
  function lamp(g,x,y,z,c=gold){
    const p=group(g,x,y,z);
    disk(p,.103,.04,brass,.02);
    disk(p,.018,.25,brass,.15);
    mesh(p,new T.CylinderGeometry(.079,.154,.136,24),c,0,.303,0);
    ball(p,.069,cream,0,.226,0).material.emissive.set(0xffb648);
    glow(group(p,0,.224,0),gold,.56);
  }
  function plant(g,x,y,z,size=1,leaf=0x68a35d){
    const p=group(g,x,y,z);p.scale.setScalar(size);
    disk(p,.115,.162,0xca6b49,.08);
    disk(p,.128,.035,cream,.158);
    for(let i=0;i<7;i++){
      const branch=polar(p,.083,i*2.4,.263+.022*i);
      oval(branch,0,0,0,.062,.147,.047,i%2?leaf:0x9bbb68).rotation.x=.81;
    }
  }
  function books(g,x,y,z){
    for(let i=0;i<3;i++){
      const b=group(g,x,y+.032+i*.065,z);
      b.rotation.y=i*.27;
      box(b,.325,.064,.205,[red,teal,gold][i],0,0,0);
      box(b,.296,.036,.209,cream,0,0,0);
    }
  }
  function pot(g,x,y,z,c){
    oval(g,x,y+.11,z,.138,.105,.117,c);
    disk(g,.083,.027,brass,y+.21,x,z);
    ball(g,.028,c,x,y+.245,z);
    tube(g,[vec(x-.09,y+.11,z),vec(x-.185,y+.137,z),vec(x-.216,y+.205,z)],.029,c);
    mesh(g,new T.TorusGeometry(.062,.016,6,20),c,x+.139,y+.13,z);
  }
  function globe(g,x,y,z,c){
    disk(g,.128,.044,brass,y+.022,x,z);
    ball(g,.164,c,x,y+.212,z);
    mesh(g,new T.TorusGeometry(.188,.012,6,32),gold,x,y+.212,z).rotation.y=.55;
    ball(g,.03,cream,x-.061,y+.287,z+.128);
  }
  function furnishing(g,n,p){
    const a=anchors(n),trim=wood[n-1],y=a.table[1],dy=a.desk[1];
    const [tx,,tz]=a.table,[dx,,dz]=a.desk;
    disk(g,.776,.078,trim,y-.039,tx,tz);
    disk(g,.786,.023,brass,y-.067,tx,tz);
    disk(g,.114,y-.08,trim,y/2,tx,tz);
    disk(g,.39,.09,trim,.135,tx,tz);
    box(g,1.49,.115,.788,trim,dx,dy-.058,dz);
    box(g,1.51,.022,.799,brass,dx,dy-.03,dz);
    for(const k of [-1,1]){
      box(g,.104,dy-.12,.626,trim,dx+k*.634,dy/2,dz);
      box(g,.514,.145,.61,trim,dx+k*.286,dy-.18,dz);
      ball(g,.036,gold,dx+k*.286,dy-.18,dz+.312);
    }
    if(n===6){
      box(g,.41,.019,.225,cream,dx,dy,dz-.24);
      disk(g,.085,.05,0x383337,dy+.03,dx-.36,dz-.25);
    }else lamp(g,dx+.511,dy,dz-.262,n===5?teal:gold);
    if(n===3){
      box(g,.622,.416,.046,0x414158,dx,dy+.21,dz-.36);
      box(g,.57,.36,.049,0x89ccdc,dx,dy+.21,dz-.35);
      box(g,.59,.04,.219,0x556679,dx,dy+.02,dz-.23);
    }else books(g,dx-.37,dy,dz-.241);
    disk(g,.066,.147,teal,dy+.074,dx+.214,dz-.27);
    for(let i=0;i<5;i++)disk(g,.012,.194,[red,gold,cream][i%3],dy+.18,dx+.17+i*.021,dz-.27).rotation.z=(2-i)*.11;
    if(n===2)globe(g,tx,y,tz-.43,teal);
    else if(n===4 || n===5)plant(g,tx,y,tz-.4,1,n===4?red:teal);
    else if(n===1){
      disk(g,.219,.046,cream,y+.026,tx,tz-.39);
      for(let i=0;i<3;i++)ball(g,.083,[red,gold,0x9eba4e][i],tx-.125+i*.123,y+.105,tz-.39);
    }else if(n===7)lamp(g,tx,y,tz-.41);
    else pot(g,tx,y,tz-.42,n===6?0xa74c33:cream);
    for(let i=0;i<(n===6?4:1);i++)disk(g,.063,.092,cream,y+.047,tx-.384+i*.23,tz+.323);
    const shelf=group(g,1.515,.088,-1.168);
    for(const k of [-1,1])box(shelf,.075,.76,.509,trim,k*.657,.37,0);
    for(let j=0;j<3;j++)box(shelf,1.414,.056,.52,trim,0,.028+j*.33,0);
    for(let j=0;j<2;j++)for(let k=0;k<10;k++){
      const x=-.554+k*.123;
      if(n>=6){
        if(k%2)continue;
        const c=n===6?0x8dc6af:gold;
        ball(shelf,.091,c,x,.156+j*.33,0);
        disk(shelf,.054,.068,c,.25+j*.33,x,0);
      }else{
        const h=.171+.052*(k%3);
        box(shelf,.103,h,.304,[teal,red,cream,0x787ba3,gold][(k+j*n)%5],x,.055+h/2+j*.33,.047);
        box(shelf,.092,.017,.015,gold,x,.128+j*.33,.199);
      }
    }
    plant(g,2.101,.088,-.411,n===4?1.87:1.26,n===6?red:0x428e6c);
    plant(g,-2.159,.088,.058,1.28);
    if(n===1 || n===3 || n===4){
      const window=polar(g,radius(n)-.343,Math.PI+.581,.866);
      window.rotation.y+=Math.PI;
      box(window,.836,.754,.041,trim,0,0,0);
      for(const k of [-1,1]){
        for(const j of [-1,1])box(window,.351,.312,.039,j===1?0x88c9e4:0xaed4af,k*.196,j*.174,.032);
        oval(window,k*.412,0,.071,.121,.459,.091,n===1?red:teal);
        oval(window,k*.411,-.103,.072,.124,.043,.095,cream);
      }
      box(window,1.081,.062,.148,brass,0,-.389,.062);
    }
    if(n===1 || n===4 || n===5){
      const clock=polar(g,radius(n)-.34,Math.PI-.423,1.056);
      clock.rotation.y+=Math.PI;
      disk(clock,.214,.061,brass,0).rotation.x=Math.PI/2;
      disk(clock,.178,.072,cream,0).rotation.x=Math.PI/2;
      box(clock,.017,.148,.019,trim,0,.066,.046);
      box(clock,.117,.018,.019,trim,.052,0,.046);
    }
    if(n===2){
      box(g,1.701,.041,.144,brass,0,.382,-2.398);
      box(g,.228,.065,.067,teal,.51,.435,-2.362);
      box(g,.167,.026,.026,cream,.183,.422,-2.365);
    }
    if(n===3){
      box(g,.446,.282,.292,0x985137,-.369,.227,-1.547);
      for(const k of [-1,1])box(g,.038,.29,.308,brass,-.369+k*.121,.227,-1.547);
      disk(g,.023,1.099,trim,.623,.58,-1.664);
      box(g,.467,.039,.046,trim,.58,1.071,-1.664);
    }
    if(n===7){
      const orbit=group(g,0,1.224,-1.604);
      ring(orbit,.656,gold,0).rotation.x=1.227;
      ball(orbit,.066,cream,.646,0,0);
      ball(orbit,.103,gold,0,0,0);
      g.userData.orbit=orbit;
    }
    const back=group(g,-1.314,.082,-1.205);
    if(n===3 || n===4 || n===7){
      oval(back,0,.222,0,.824,.188,.457,n===3?cream:teal);
      oval(back,0,.475,-.264,.819,.349,.188,n===3?0x8eadc1:teal);
      for(const k of [-1,1])oval(back,k*.437,.478,.019,.211,.207,.126,k<0?cream:gold).rotation.z=k*.241;
      if(n===3){
        box(back,.886,.083,.766,0x789aa1,.286,.391,0);
        for(let i=0;i<5;i++)box(back,.033,.086,.77,cream,i*.164,.395,0);
        const guitar=group(g,-2.108,.11,-.544);
        guitar.rotation.z=-.21;
        oval(guitar,0,.243,0,.19,.223,.086,brass);
        ball(guitar,.068,trim,0,.291,.064);
        box(guitar,.072,.694,.059,trim,0,.728,0);
      }
    }else if(n===5){
      for(let j=0;j<4;j++){
        box(back,1.484,.052,.411,trim,0,.31*j,0);
        for(let k=0;k<13;k++)box(back,.093,.196+.026*(k%4),.32,[red,gold,teal,cream][(k+j)%4],-.67+k*.11,j*.31+.144,0);
      }
    }else if(n===1){
      box(back,1.03,.297,.58,0xd78a42,0,.173,0);
      for(let k=0;k<7;k++)box(back,.191,.205,.195,[teal,gold,red][k%3],-.357+(k%4)*.221,.378+Math.floor(k/4)*.2,0).rotation.z=k*.056;
      ball(back,.191,red,.694,.199,.136);
    }else if(n===6){
      plant(back,0,0,0,2.36,red);
      for(let i=0;i<2;i++)oval(g,-1.06+i*.788,.156,1.793,.318,.101,.304,cream);
    }else{
      for(const k of [-1,1]){
        const desk=group(back,k*.425,0,0);
        box(desk,.739,.082,.455,trim,0,.461,0);
        for(const j of [-1,1])box(desk,.052,.44,.346,trim,j*.298,.218,0);
        books(desk,0,.508,0);
      }
    }
    if(n===7){
      const scope=group(g,-1.996,.085,-.317);
      for(let i=0;i<3;i++)disk(polar(scope,.112,i*tau/3),.025,.68,brass,.346).rotation.x=-.32;
      disk(scope,.098,.84,gold,.73).rotation.z=1.04;
      disk(scope,.146,.11,brass,.924,-.338).rotation.z=1.04;
      const horn=mesh(g,new T.ConeGeometry(.226,.384,24),gold,1.961,1.115,-1.412);
      horn.rotation.z=2.34;
    }
    if(n===4 || n===5){
      disk(g,.328,.073,trim,.33,-.84,-.268);
      disk(g,.059,.21,trim,.193,-.84,-.268);
    }
    if(n!==6)for(const k of [-1,1]){
      const seat=group(g,k*1.484,.077,.161);
      disk(seat,.238,.296,trim,.156);
      oval(seat,0,.326,0,.245,.058,.229,p.accent);
      oval(seat,0,.519,-.173,.232,.23,.078,n===5?trim:p.accent);
    }
  }
  function surface(g,r,h,y,color,start=0,length=tau){
    const o=mesh(g,new T.CylinderGeometry(r,r,h,48,1,true,start,length),color,0,y,0);
    o.material.side=T.DoubleSide;
    return o;
  }
  function arch(g,r,a,y){
    const w=polar(g,r,a,y);
    box(w,.422,.42,.068,cream,0,0,0);
    disk(w,.212,.072,cream,.207).rotation.x=Math.PI/2;
    const pane=box(w,.32,.36,.086,gold,0,.012,0);
    pane.material.emissive.set(0xe97a19);
    disk(w,.161,.084,gold,.191).rotation.x=Math.PI/2;
    box(w,.033,.519,.04,brass,0,.091,.051);
    box(w,.343,.033,.04,brass,0,.095,.046);
    box(w,.484,.063,.17,trimColor,0,-.222,.035);
  }
  const trimColor=0x924e32;
  function buildFloor(scene,{floor:n,palette:p,wallStyle}){
    const g=group(scene,0,level(n),0),r=radius(n),h=n===4?3.23:1.55;
    g.userData.floor=n;
    const base=disk(g,r+.114,.158,wood[n-1],0);
    base.material.map=texture(1024,1024,c=>{
      for(let i=0;i<20;i++)for(let j=-1;j<5;j++){
        c.fillStyle=['#ffe6bd','#ffdaae','#fff6d9'][(i+j+3)%3];
        c.fillRect(j*245+i%2*122,i*52,243,50);
      }
    });
    base.material.color.set(0xd79c66);
    const rug=disk(g,1.368,.017,cream,.09,0,.728);
    rug.material.map=texture(512,512,c=>{
      for(let i=255;i>0;i--){
        c.fillStyle=i%23<4?'#fff8de':i%7===0?'#b67144':p.accent;
        c.beginPath();c.arc(256,256,i,0,tau);c.fill();
      }
    });
    const start=1.23,len=tau-start*2;
    const wall=surface(g,r-.242,1.372,.767,0xffffff,start,len);
    wall.material.map=mural(n,wallStyle);
    wall.material.map.repeat.x=-1;wall.material.map.offset.x=1;
    g.userData.art=wall.material.map.image;
    for(const k of [-1,1]){
      const post=polar(g,r-.216,start*k);
      disk(post,.104,1.44,wood[n-1],.764);
      for(const y of [.167,1.353])disk(post,.136,.133,brass,y);
    }
    for(const y of [.157,1.412])surface(g,r-.266,.079,y,wood[n-1],start,len);
    const shell=group(g,0,0,0);
    g.userData.shell=shell;
    const outer=surface(shell,r-.177,h-.17,h/2,p.wall,start,len);
    outer.material.map=texture(1024,256,c=>{
      c.fillStyle='#b38c70';c.fillRect(0,0,1024,256);
      for(let i=0;i<9;i++)for(let j=-1;j<17;j++){
        c.fillStyle=i%3?'#fff6e6':'#f6e5cc';c.fillRect(j*64+i%2*32,i*31,63,30);
      }
    });
    for(let i=0;i<7;i++){
      arch(shell,r-.139,start+.28+i*.542,.826);
      const vine=polar(shell,r-.11,start+.5+i*.48,1.342);
      for(let j=0;j<5;j++)oval(vine,.051*(j%2),-.081*j,0,.061,.081,.041,j%2?0x69a458:0x477859);
    }
    mesh(shell,new T.CylinderGeometry(r+.22,r-.085,.168,48),p.accent,0,-.114,0);
    ring(shell,r+.176,cream,-.059);
    ring(shell,r+.09,wood[n-1],.316);
    for(let i=0;i<44;i++)disk(polar(shell,r+.09,tau*i/44),.019,.306,brass,.161);
    if(n<7){
      const rail=[];
      for(let j=0;j<19;j++){
        const a=1.264+3.75*((n%2)?j:18-j)/18,y=h*j/19;
        const step=polar(shell,r+.298,a,y);
        const tread=new T.Shape();
        tread.absarc(0,0,r+.554,Math.PI/2-.11,Math.PI/2+.11,false);
        tread.absarc(0,0,r+.046,Math.PI/2+.11,Math.PI/2-.11,true);
        mesh(step,new T.ExtrudeGeometry(tread,{depth:.062,bevelEnabled:false,curveSegments:3}),wood[n-1],0,0,-r-.298).rotation.x=Math.PI/2;
        if(j%2===0)disk(step,.022,.313,brass,.161,0,.207);
        rail.push(vec((r+.505)*Math.sin(a),y+.316,(r+.505)*Math.cos(a)));
      }
      tube(shell,rail,.033,gold);
    }
    const light=new T.PointLight(0xffc58c,1.4,4);
    light.position.set(-.75,1.317,.33);g.add(light);
    for(const k of [-1,1]){
      const pendant=group(g,k*1.48,1.177,-.843);
      disk(pendant,.012,.258,brass,.16);
      oval(pendant,0,0,0,.143,.137,.143,n===6?red:gold).material.emissive.set(0xff9c30);
      disk(pendant,.083,.039,brass,.122);
      glow(pendant,0xffdb87,.69);
    }
    furnishing(g,n,p);
    return base;
  }
  function crown(scene){
    const roof=group(scene,0,level(7)+1.48,0);
    roof.userData.floor=7;
    for(let i=0;i<9;i++){
      const r=2.83*Math.pow(1-i/9,1.65),next=2.83*Math.pow(1-(i+1)/9,1.65);
      const tile=mesh(roof,new T.CylinderGeometry(next,r+.081,.203,48),i%2?0x346579:0x375278,0,i*.18,0);
      tile.material.map=texture(512,32,c=>{
        c.fillStyle='#fff';c.fillRect(0,0,512,32);
        for(let j=0;j<512;j+=16){c.fillStyle='#b8c5dc';c.fillRect(j,0,1,32);}
      });
    }
    ring(roof,2.883,gold,0);
    for(let i=0;i<6;i++)arch(roof,1.798,tau*i/6,.41);
    disk(roof,.036,.741,gold,1.767);
    mesh(roof,new T.TorusGeometry(.23,.048,8,36,4.71),gold,0,2.018,0).rotation.z=.73;
    mesh(roof,new T.OctahedronGeometry(.137),cream,.063,2.05,0);
    return roof;
  }
  function island(scene){
    const g=group(scene,0,level(1)-.483,0);
    oval(g,0,-.676,0,4.69,.693,4.72,0x98715c);
    oval(g,0,-.184,0,4.824,.312,4.824,0x8aba64);
    disk(g,4.57,.265,0x749649,-.303);
    for(let i=0;i<3;i++)disk(g,3.47-i*.138,.117,0xd7bca1,.123+i*.102);
    for(let i=0;i<48;i++){
      const p=polar(g,4.02+.243*Math.sin(i*2),i*tau/48,.016);
      oval(p,0,0,0,.194,.078,.151,i%3?0x6f994f:cream);
      if(i%5===2){
        disk(p,.084,.651,trimColor,.29);
        for(let k=-1;k<=1;k++)ball(p,.349,k?0x598953:0x89b74d,k*.214,.82-.206*Math.abs(k),0);
      }else if(i%8===1){
        disk(p,.033,.704,trimColor,.318);
        ball(p,.136,gold,0,.702,0).material.emissive.set(gold);
        glow(group(p,0,.714,0),gold,.652);
      }else ball(p,.047,i%2?gold:cream,.097,.095,0);
    }
    return g;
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
    return sprite;
  }
  function jewel(parent,r,i,count){
    const [x,y,z]=anchors(r.floor)[r.placementSpot];
    const wall=r.placementSpot==='wall';
    const g=group(parent,x+(i-(count-1)/2)*.435,level(r.floor)+y+(wall?0:.18),z);
    if(wall){
      const a=Math.asin(g.position.x/-z);
      g.position.z=z*Math.cos(a);
      g.rotation.y=-a;
    }
    g.userData.record=r;
    g.userData.rest=g.position.y;
    const index=r.floor;
    const step=game.STORY_DATA.events[index].findIndex(e=>e.id===r.eventId);
    const icon=Array.from('🌞⛵🩹💭📜📻🎫✈🍜🔑📁🏡🍵🎐🪞💌📕🍂📘🪁⭐')[(index-1)*3+step] || '✦';
    g.userData.icon=icon;
    g.name=r.propType;
    const type=r.propType;
    if(wall)box(g,.418,.045,.391,brass,0,-.164,0);
    else disk(g,.197,.033,brass,-.164);
    if(/lamp|jar|chime/.test(type))globe(g,0,-.15,0,teal);
    else if(/tea|bowl/.test(type))pot(g,0,-.143,0,red);
    else if(/album|folder/.test(type))books(g,0,-.144,0);
    else if(/bookmark/.test(type))plant(g,0,-.15,0,.751);
    else if(/boat|kite/.test(type)){
      mesh(g,new T.OctahedronGeometry(.195),cream,0,.026,0).scale.z=.339;
      tube(g,[vec(0,-.128,0),vec(.075,-.16,0),vec(.172,-.127,.041)],.013,red);
    }else if(/tin|radio|key/.test(type)){
      box(g,.341,.21,.243,teal,0,-.035,0);
      oval(g,0,.067,0,.174,.072,.125,red);
      for(const x of [-.088,.088])ball(g,.037,gold,x,-.016,.126);
    }else if(/mirror/.test(type)){
      disk(g,.026,.204,brass,-.057);
      oval(g,0,.052,0,.136,.16,.038,0x98dbe2);
      mesh(g,new T.TorusGeometry(.146,.018,6,32),gold,0,.052,0);
    }else if(/letter|pledge/.test(type)){
      box(g,.354,.242,.052,cream,0,-.019,0);
      for(const k of [-1,1])box(g,.192,.018,.026,brass,k*.079,.032,.034).rotation.z=k*.531;
      ball(g,.046,red,0,0,.048);
    }else{
      box(g,.369,.319,.059,trimColor,0,.011,0);
      const face=box(g,.316,.263,.022,cream,0,.011,.034);
      face.material.map=texture(128,128,c=>{
        c.fillStyle='#fff3d3';c.fillRect(0,0,128,128);
        c.font='92px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(icon,64,67);
      });
    }
    glow(g,0xffde76,.651);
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
    const glass=ball(g,.802,0x9de4ff,0,0,0);
    Object.assign(glass.material,{transparent:true,opacity:.32,depthWrite:false,roughness:.14});
    for(const k of [-1,1])disk(g,.018,.53,gold,.694,k*.49);
    g.userData.halo=glow(g,0xff9187,2.46);
    mesh(g,new T.TorusGeometry(.8,.025,8,48),cream,0,0,0,false);
    ball(g,.078,cream,-.424,.411,.516);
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
        this.gl.toneMapping=T.ACESFilmicToneMapping;
        this.gl.toneMappingExposure=1.08;
        this.gl.shadowMap.enabled=true;
        this.gl.shadowMap.type=T.PCFSoftShadowMap;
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
      const to=floor?[-.065,.285,level(floor)+.74,this.fit()]:[.09,.065,1.4,Math.min(.756,1.37*this.w/this.h)];
      this.flight={from,to,start:performance.now()};
      this.draw();
    }
    fit(){return Math.min(4.23,2.31*this.w/this.h);}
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
      if(this.dynamic){
        this.scene.remove(this.dynamic);
        this.dynamic.traverse(o=>{
          if(!o.isSprite)o.geometry?.dispose();
          if(o.material?.map && o.material.map!==glowMap)o.material.map.dispose();
          o.material?.dispose();
        });
      }
      const latest=this.state && state.turn>this.state.turn?state.turn:0;
      this.state=state;this.ready=ready;
      if(!this.scene){
        const world=this.scene=new T.Scene();
        world.add(new T.HemisphereLight(0xfffaf2,0xffbc99,1.05));
        const sun=new T.DirectionalLight(0xffecd1,1.59);
        sun.position.set(-4,8,5);
        sun.castShadow=true;
        Object.assign(sun.shadow.camera,{left:-9,right:9,top:9,bottom:-9});
        sun.shadow.mapSize.set(1024,1024);sun.shadow.normalBias=.018;
        world.add(sun);
        this.bases=floors.map(f=>buildFloor(world,f));
        this.roof=crown(world);
        this.steps=island(world);
        this.heart=chamber(world);
        this.clouds=group(world,0,0,0);
        for(let i=0;i<7;i++)for(let j=-2;j<=2;j++)
          oval(this.clouds,(i%2?1:-1)*(6+i%3)+j*.52,6-i*1.91,-8,1,.79-.238*Math.abs(j),.64,0xfff8e8);
      }
      const scene=this.dynamic=group(this.scene,0,0,0);
      this.gems=Object.values(state.floorRecords).flatMap(rows=>rows.map(r=>{
        const same=rows.filter(other=>other.placementSpot===r.placementSpot);
        const obj=jewel(scene,r,same.indexOf(r),same.length);
        if(r.turn===latest)obj.userData.drop=performance.now();
        return obj;
      }));
      const body=level(state.bodyFloor)+.16,spirit=level(state.spiritFloor)+.16;
      this.people=[figure(scene,-1.66,body,false),figure(scene,1.66,spirit,true)];
      for(const g of this.people){
        const shadow=disk(g,.326,.012,0x553525,-.011);
        shadow.material.transparent=true;shadow.material.opacity=.25;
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
      this.clouds.visible=!room;
      this.clouds.position.x=Math.sin(t*.22);
      this.clouds.rotation.y=this.yaw;
      this.heart.userData.halo.scale.setScalar(2.331+.221*Math.sin(t*2));
      for(const o of [this.steps,this.roof,this.heart,this.thread,this.mist])o.visible=!room;
      this.bases.forEach((base,i)=>{
        if(base.parent.userData.orbit)base.parent.userData.orbit.rotation.y=t*.48;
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
        if(i){
          const age=room || this.state.spiritFloor;
          g.userData.dust.rotation.y=t;
          g.userData.body.material.color.set(floors[age-1].palette.accent);
          for(const o of g.userData.locks)o.material.color.set(age===7?0xdedbd2:age===6?0xa88c78:0x673b31);
        }
        g.rotation.y=this.yaw;
        g.position.set((i?1:-1)*(room ? .52 : 1.66),level(room || (i?this.state.spiritFloor:this.state.bodyFloor))+.1+(active ? .07*Math.abs(Math.sin(t*4)):0),1.51);
        g.scale.setScalar(room && i ? .65+room*.042:.94);
        g.children[0].material.emissive.set(active?0x894b18:0);
      });
      this.gems.forEach(g=>{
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
        const r=radius(i+1)*u;
        const ellipse=(cx,cy,rx,ry,c)=>{
          ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(cx,cy,rx,ry,0,0,tau);ctx.fill();
        };
        if(!i && !this.room){
          ellipse(x,y+.26*u,r*1.49,.55*u,'#96ba64');
          for(const k of [-1,1])ellipse(x+k*r*1.19,y,.31*u,.59*u,'#4c864f');
        }
        ctx.save();
        ctx.beginPath();ctx.roundRect(x-r,y-u*1.686,2*r,u*1.77,[u*.45,u*.45,u*.21,u*.21]);ctx.clip();
        ctx.drawImage(base.parent.userData.art,x-r,y-u*1.686,2*r,u*1.77);
        ctx.restore();
        ellipse(x,y,r,.47*u,this.highlight===i+1?'#ffe981':'#be8451');
        ellipse(x,y,r*.53,.231*u,p.accent);
        for(const [key,[a,b,z]] of Object.entries(anchors(i+1))){
          if(key==='wall')continue;
          const left=x+(a*Math.cos(this.yaw)-z*Math.sin(this.yaw))*u;
          const top=y+u*(z*Math.sin(this.pitch)-b);
          ctx.fillStyle=wood[i];
          for(const off of [-.55,.49])ctx.fillRect(left+off*u,top,.07*u,b*u);
          if(key==='table')ellipse(left,top,.72*u,.168*u,wood[i]);
          else ctx.fillRect(left-.7*u,top,u*1.4,u*.08);
          ctx.font=.32*u+'px sans-serif';
          ctx.fillText(key==='shelf'?'📚 📖 🪴':key==='desk'?'📕 💡':['🍎','🌍','☕','💐','🌳','🫖','🔭'][i],left,top-.173*u);
        }
        ctx.font=.56*u+'px sans-serif';
        ctx.fillText(['🧸','🎒','🎸','🛋️','📚','🏮','🔭'][i],x-1.52*u,y-.98*u);
        if(!this.room && i===6){
          ctx.fillStyle='#365779';ctx.beginPath();ctx.moveTo(x-r,y-u*1.5);ctx.lineTo(x,y-u*3.03);ctx.lineTo(x+r,y-u*1.5);ctx.fill();
          ellipse(x,y-u*1.5,r,.177*u,'#3b647a');
        }
      });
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
