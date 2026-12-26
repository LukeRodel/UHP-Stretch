/* Original static fitness illustrations. A shared three-dimensional joint rig
   keeps bone lengths, clothing, faces, and viewpoints consistent across levels.
   The projected figures are explanatory drawings, not measured ROM tests. */
const PoseArt=(()=>{
 const add=(a,b)=>a.map((v,i)=>v+b[i]), sub=(a,b)=>a.map((v,i)=>v-b[i]), mul=(a,n)=>a.map(v=>v*n), dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0), mag=a=>Math.hypot(...a), unit=a=>mag(a)>1e-6?mul(a,1/mag(a)):[0,1,0], cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]], lerp=(a,b,t)=>add(a,mul(sub(b,a),t)), rad=n=>n*Math.PI/180, clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
 const X=[1,0,0],Y=[0,1,0],Z=[0,0,1];
 const turn=(v,degrees)=>{const c=Math.cos(rad(degrees)),s=Math.sin(rad(degrees));return [v[0]*c+v[2]*s,v[1],v[2]*c-v[0]*s]};
 const mix=(a,b,t)=>a+(b-a)*t;
 // Two-bone inverse kinematics. The target is clamped to reachable distance.
 function chain(root,target,guide,a,b){
   let dir=unit(sub(target,root)),d=clamp(mag(sub(target,root)),Math.abs(a-b)+.05,a+b-.05);
   const end=add(root,mul(dir,d)),mid=(a*a-b*b+d*d)/(2*d);
   let v=sub(sub(guide,root),mul(dir,dot(sub(guide,root),dir)));
   if(mag(v)<.01)v=cross(dir,Math.abs(dir[1])>.85?X:Y);
   const joint=add(add(root,mul(dir,mid)),mul(unit(v),Math.sqrt(Math.max(0,a*a-mid*mid))));
   return [root,joint,end]
 }
 function direct(root,knee,ankle,a,b){const joint=add(root,mul(unit(sub(knee,root)),a));return[root,joint,add(joint,mul(unit(sub(ankle,joint)),b))]}
 const limb=(target,guide,foot=[0,0,1],mode="ik")=>({target,guide,foot,mode});
 function crossLegs(){return [limb([11,4,31],[-45,9,22],[1,0,0]),limb([-11,5,35],[45,11,23],[-1,0,0])]}
 function standLegs(width=13,front=0){return [limb([-width,5,front],[-width,47,front+4]),limb([width,5,front],[width,47,front+4])]}
 function flatLegs(back=false){const z=back?-1:1;return [limb([-13,4,z*85],[-13,7,z*42],[0,0,z]),limb([13,4,z*85],[13,7,z*42],[0,0,z])]}
 function seatedLegs(){return[limb([-25,4,30],[-43,10,15],[1,0,0]),limb([25,4,30],[43,10,15],[-1,0,0])]}
 function make(id,l){
   const t=l-1, level=a=>a[t],p={hip:[0,87,0],pitch:0,yaw:0,roll:0,camera:45,elev:8,legs:standLegs(),arms:null,mat:true,props:[],headPitch:0,headRoll:0,headYaw:0,close:false};
   const arms=(a,b)=>{p.arms=[a,b]};
   const A=(end,elbow,dir=null,mode="ik")=>({end,elbow,dir,mode});
   if(id===1){p.hip=[0,16,0];p.pitch=level([24,57,92]);p.camera=62;p.elev=13;p.legs=crossLegs();arms(A([-18,level([27,6,5]),level([54,65,89])],[-27,level([45,14,6]),level([32,44,66])],[0,0,1]),A([18,level([27,6,5]),level([54,65,89])],[27,level([45,14,6]),level([32,44,66])],[0,0,1]));if(t===0)p.props.push({type:"cushion",c:[0,15,52],size:[45,24,34]})}
   if(id===2){p.hip=[0,level([19,15,10]),0];p.pitch=level([-26,-58,-94]);p.camera=78;p.elev=9;p.legs=[limb([-15,5,-5],[-12,5,42],[0,0,-1],"direct"),limb([15,5,-5],[12,5,42],[0,0,-1],"direct")];arms(A([-24,level([12,9,4]),level([-19,-34,-48])],[-24,level([21,13,6]),-19],[0,0,-1]),A([24,level([12,9,4]),level([-19,-34,-48])],[24,level([21,13,6]),-19],[0,0,-1]));if(t<2)p.props.push({type:"cushion",c:[0,level([35,14,0]),level([-23,-39,0])],size:[43,level([43,23,0]),47]})}
   if(id===3){p.hip=[0,14,0];p.pitch=level([12,44,72]);p.camera=35;p.elev=19;p.legs=[limb([-4,5,39],[-41,level([28,13,6]),20],[0,0,1]),limb([4,5,39],[41,level([28,13,6]),20],[0,0,1])];arms(A([-7,10,39],[-32,level([30,17,7]),29]),A([7,10,39],[32,level([30,17,7]),29]))}
   if(id===4){p.hip=[0,11,0];p.pitch=-90;p.camera=43;p.elev=32;const angle=rad(level([20,61,98])),kn=[-9+42*Math.sin(angle),11+42*Math.cos(angle),2];p.legs=[limb([kn[0],Math.max(5,kn[1]-9),42],kn,[0,0,1],"direct"),limb([13,4,85],[13,5,43],[0,0,1])];arms(A([-65,5,-48],[-39,6,-44],[-1,0,0]),A([65,5,-48],[39,6,-44],[1,0,0]));if(t===0)p.props.push({type:"cushion",c:[29,8,26],size:[32,12,34]})}
   if(id===5){p.hip=[0,87,0];p.pitch=level([3,14,27]);p.camera=78;p.elev=6;p.legs=standLegs();const z=level([-27,-47,-54]),y=level([100,118,136]);arms(A([-19,y,z],[-20,y+1,z+24],[0,0,-1]),A([19,y,z],[20,y+1,z+24],[0,0,-1]));p.props.push({type:"table",c:[0,y-4,z-14],size:[63,4,36]})}
   if(id===6){p.camera=15;p.elev=4;const y=level([125,127,134]),x=level([18,30,38]);arms(A([x,y,19],[-2,level([123,130,137]),27],[1,0,0]),A([level([2,12,18]),level([124,139,150]),22],[37,level([111,119,128]),21],[-1,0,0]))}
   if(id===7){p.hip=[0,level([77,72,65]),level([0,5,9])];p.pitch=level([5,13,20]);p.camera=80;p.elev=7;const rear=level([-32,-40,-46]);p.legs=[limb([-11,5,rear],[-11,44,rear+26],[0,0,1]),limb([13,5,28],[13,44,38],[0,0,1])];arms(A([-21,123,65],[-22,112,44],[0,1,0]),A([21,123,65],[22,112,44],[0,1,0]));p.props.push({type:"wall",c:[0,0,68],size:[62,157,4]})}
   if(id===8){p.hip=[0,16,0];p.pitch=level([20,45,76]);p.yaw=35;p.camera=48;p.elev=18;p.legs=crossLegs();arms(A([22,level([25,10,4]),42],[20,level([37,19,8]),29],[0,0,1]),A([48,level([24,9,4]),39],[43,level([37,19,8]),20],[0,0,1]))}
   if(id===9){p.hip=[0,11,0];p.pitch=-90;p.camera=48;p.elev=36;const sx=level([5,22,42]),ky=level([49,34,12]);p.legs=[limb([-3+sx,5,49],[-11+sx,ky,26],[0,0,1]),limb([22+sx,5,48],[16+sx,ky,27],[0,0,1])];arms(A([-60,5,-46],[-38,5,-46],[-1,0,0]),A([60,5,-46],[38,5,-46],[1,0,0]))}
   if(id===10){p.hip=[0,11,0];p.pitch=level([70,49,29]);p.camera=76;p.elev=10;p.legs=flatLegs(true);arms(A([-18,5,level([62,49,41])],[-23,level([9,25,34]),level([38,33,23])],[0,0,1]),A([18,5,level([62,49,41])],[23,level([9,25,34]),level([38,33,23])],[0,0,1]));p.headPitch=-12}
   if(id===11){p.hip=[0,level([45,41,35]),level([0,6,13])];p.camera=75;p.elev=8;const kz=p.hip[2]-Math.sqrt(42*42-(p.hip[1]-5)**2);p.legs=[limb([-9,5,kz-42],[-9,5,kz],[0,0,-1],"direct"),limb([12,5,level([35,40,44])],[12,level([43,41,36]),level([33,40,44])],[0,0,1])];arms(A([-16,level([41,37,32]),28],[-22,70,10],[0,-1,0]),A([15,level([43,41,36]),40],[25,70,18],[0,0,1]));p.props.push({type:"pad",c:[-9,1,kz],size:[36,3,31]})}
   if(id===12||id===13){const low=id===13;p.hip=[level([13,25,34]),level(low?[60,44,34]:[70,53,40]),0];p.pitch=level(low?[25,48,65]:[9,19,28]);p.camera=24;p.elev=12;p.legs=[limb([-62,5,0],[-36,34,0],[-.35,0,1]),limb([61,5,2],[57,level([42,40,32]),15],[.35,0,1])];arms(A([level([5,18,23]),level(low?[45,19,5]:[56,46,38]),level(low?[34,38,48]:[25,28,29])],[7,63,10],[0,-1,0]),A([level([48,48,49]),level(low?[42,17,5]:[49,43,33]),level(low?[30,37,48]:[20,25,28])],[55,65,11],[0,-1,0]));if(low&&t===0)p.props.push({type:"cushion",c:[25,17,37],size:[35,31,27]})}
   if(id===14){p.hip=[0,level([58,38,23]),-7];p.pitch=level([17,39,64]);p.camera=30;p.elev=13;p.legs=[limb([-34,5,9],[-38,level([43,34,23]),23],[-.3,0,1]),limb([34,5,9],[38,level([43,34,23]),23],[.3,0,1])];arms(A([-16,level([54,30,5]),level([39,43,49])],[-25,level([70,54,21]),27],[0,0,1]),A([16,level([54,30,5]),level([39,43,49])],[25,level([70,54,21]),27],[0,0,1]));if(t===0)p.props.push({type:"cushion",c:[0,37,41],size:[38,41,26]})}
   if(id===15||id===16){const wide=id===16;p.hip=[0,wide?78:87,0];p.pitch=level(wide?[48,85,125]:[38,79,131]);p.camera=wide?31:76;p.elev=8;p.legs=wide?[limb([-49,5,0],[-30,36,0],[-.3,0,1]),limb([49,5,0],[30,36,0],[.3,0,1])]:standLegs(11);const y=level(wide?[47,22,4]:[52,28,4]),z=level(wide?[12,27,22]:[6,10,15]);arms(A([-18,y,z],[-22,y+25,z+18],[0,-1,0]),A([18,y,z],[22,y+25,z+18],[0,-1,0]))}
   if(id===17){p.camera=10;p.elev=4;p.roll=level([12,24,39]);arms(A([level([15,32,48]),level([180,172,157]),4],[level([-8,7,23]),level([159,155,141]),3],[.8,.5,0]),A([32,level([66,59,53]),2],[28,99,0],[0,-1,0]))}
   if(id===18){p.camera=42;p.elev=7;const y=level([111,127,136]),z=level([-12,-24,-39]);arms(A([-level([64,68,65]),y,z],[-44,level([126,132,136]),z/2],[-1,0,0]),A([level([64,68,65]),y,z],[44,level([126,132,136]),z/2],[1,0,0]))}
   if(id===19){p.camera=65;p.elev=6;arms(A([-12,level([167,149,133]),-20],[-18,161,-7],[0,-1,0],"direct"),A([-18,level([161,166,168]),-1],[30,167,6],[-1,0,0]))}
   if(id===20||id===21){p.hip=[0,level([32,29,26]),-12];p.pitch=level([20,36,52]);p.camera=51;p.elev=22;const kz=p.hip[2]+Math.sqrt(42*42-(p.hip[1]-5)**2);p.legs=[limb([-9,5,kz-42],[-9,5,kz],[0,0,-1],"direct"),limb([9,5,kz-42],[9,5,kz],[0,0,-1],"direct")];const h=level([20,9,5]),z=level([32,43,48]);arms(A([-19,h,z],[-23,level([42,29,24]),24],[0,0,-1]),A([19,h,z],[23,level([42,29,24]),24],[0,0,-1]));if(t<2)p.props.push({type:"cushion",c:[0,h/2,z],size:[43,h,26]});p.fist=id===21}
   if(id>=22){p.hip=[0,87,0];p.close=true;p.camera=id===22?75:id===23?3:22;p.elev=3;if(id===22)p.headPitch=level([-9,-20,-32]);if(id===23)p.headRoll=level([9,20,32]);if(id===24)p.headYaw=level([15,38,62]);}
   return p
 }
 function build(p){
   const right=turn(X,p.yaw),front=turn(Z,p.yaw),pitch=rad(p.pitch),roll=rad(p.roll);
   const u=unit(add(add(mul(Y,Math.cos(pitch)*Math.cos(roll)),mul(front,Math.sin(pitch))),mul(right,Math.sin(roll))));
   const r=unit(sub(right,mul(u,dot(right,u)))),f=unit(cross(r,u));
   const hip=p.hip,waist=add(hip,mul(u,16)),chest=add(hip,mul(u,37)),shoulders=add(hip,mul(u,43));
   const ss=[add(shoulders,mul(r,-18)),add(shoulders,mul(r,18))],hs=[add(hip,mul(r,-9)),add(hip,mul(r,9))];
   // independent cervical tilt and rotation, using the same head shape
   let hu=unit(add(add(mul(u,Math.cos(rad(p.headPitch))*Math.cos(rad(p.headRoll))),mul(f,Math.sin(rad(p.headPitch)))),mul(r,Math.sin(rad(p.headRoll)))));
   let hr=unit(sub(r,mul(hu,dot(r,hu)))),hf=unit(cross(hr,hu));hf=unit(add(mul(hf,Math.cos(rad(p.headYaw))),mul(hr,Math.sin(rad(p.headYaw)))));
   const neck=add(shoulders,mul(u,5)),head=add(neck,mul(hu,14));
   const legs=p.legs.map((a,i)=>{let c=a.mode==="direct"?direct(hs[i],a.guide,a.target,42,42):chain(hs[i],a.target,a.guide,42,42);let foot=unit(a.foot);return {c,foot,toe:add(c[2],mul(foot,15))}});
   const defaults=ss.map((s,i)=>({end:add(add(s,mul(u,-52)),mul(r,i===0?-3:3)),elbow:add(add(s,mul(u,-28)),mul(r,i===0?-3:3))}));
   const arms=(p.arms||defaults).map((a,i)=>{const c=a.mode==="direct"?direct(ss[i],a.elbow,a.end,30,26):chain(ss[i],a.end,a.elbow,30,26);let dir=a.dir?unit(a.dir):unit(sub(c[2],c[1]));return {c,dir,tip:add(c[2],mul(dir,9))}});
   return {hip,waist,chest,shoulders,ss,hs,neck,head,hu,hf,r,f,u,legs,arms,p}
 }
 function projector(p){
   const a=rad(p.camera),e=rad(p.elev),right=[Math.cos(a),0,Math.sin(a)],depth=[-Math.sin(a),0,Math.cos(a)];
   const v=q=>[dot(q,right),-(q[1]*Math.cos(e)-dot(q,depth)*Math.sin(e)),dot(q,depth)*Math.cos(e)+q[1]*Math.sin(e)];
   return {v,right,depth}
 }
 const round=n=>Math.round(n*100)/100, point=p=>p.slice(0,2).map(round).join(" "), lerp2=(a,b,t)=>a.map((v,i)=>mix(v,b[i],t));
 function capsule(a,b,ra,rb,color,outline="none"){
   let dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1,n=[-dy/d,dx/d],t=[dx/d,dy/d];
   let a1=[a[0]+n[0]*ra,a[1]+n[1]*ra],a2=[a[0]-n[0]*ra,a[1]-n[1]*ra],b1=[b[0]+n[0]*rb,b[1]+n[1]*rb],b2=[b[0]-n[0]*rb,b[1]-n[1]*rb];
   let ac=[a[0]-t[0]*ra,a[1]-t[1]*ra],bc=[b[0]+t[0]*rb,b[1]+t[1]*rb];
   return '<path d="M '+point(a1)+' L '+point(b1)+' Q '+point(bc)+' '+point(b2)+' L '+point(a2)+' Q '+point(ac)+' '+point(a1)+'Z" fill="'+color+'" stroke="'+outline+'" stroke-width=".35" stroke-linejoin="round"/>';
 }
 function ell(p,rx,ry,c,angle=0){return '<ellipse cx="'+round(p[0])+'" cy="'+round(p[1])+'" rx="'+rx+'" ry="'+ry+'" transform="rotate('+round(angle)+' '+point(p)+')" fill="'+c+'"/>'}
 function polygon(ps,c,stroke="none"){return '<polygon points="'+ps.map(p=>point(p)).join(" ")+'" fill="'+c+'" stroke="'+stroke+'" stroke-width=".6" stroke-linejoin="round"/>'}
 function propDraw(prop,P,back=true){const [x,y,z]=prop.c,[w,h,d]=prop.size;const q=(X,Y,Z)=>P([X,Y,Z]);
   if(prop.type==="wall"){const ps=[q(x-w/2,0,z),q(x+w/2,0,z),q(x+w/2,h,z),q(x-w/2,h,z)];return polygon(ps,"#d6dfde","#acbec0")}
   if(prop.type==="table"){const top=y,bot=0,a=q(x-w/2,top,z-d/2),b=q(x+w/2,top,z-d/2),c=q(x+w/2,top,z+d/2),dd=q(x-w/2,top,z+d/2);return capsule(a,q(x-w/2,bot,z-d/2),2,2,"#a7b6b3")+capsule(b,q(x+w/2,bot,z-d/2),2,2,"#a7b6b3")+polygon([a,b,c,dd],"#a8bdb9","#859f9b")}
   const bottom=y-h/2,top=y+h/2,ps=[q(x-w/2,top,z-d/2),q(x+w/2,top,z-d/2),q(x+w/2,top,z+d/2),q(x-w/2,top,z+d/2)],base=ps.map((_,i)=>q(x+[-1,1,1,-1][i]*w/2,bottom,z+[-1,-1,1,1][i]*d/2));return polygon([base[0],base[1],ps[1],ps[0]],"#aecdc6")+polygon([base[0],base[3],ps[3],ps[0]],"#91bdb3")+polygon(ps,"#c6e2d9","#a2c7bd")
 }
 function palette(model){return model==="woman"?{shirt:"#c46650",shirtShade:"#ab5546",pants:"#3f4055",pantsDark:"#313445",skin:"#e5ad85",skinDark:"#cc9270",hair:"#453030",face:"#754f43",female:true}:{shirt:"#257d7b",shirtShade:"#1d6565",pants:"#374b5a",pantsDark:"#2a3b46",skin:"#d9a27c",skinDark:"#bf8968",hair:"#40332d",face:"#684739",female:false}}
 function geometry(id,level){const p=make(id,level),b=build(p),pr=projector(p);return {p,b,pr}}
 function rawBounds(g){const {p,b,pr}=g,P=pr.v;const pts=p.close?[b.shoulders,b.neck,b.head,add(b.shoulders,[-20,-25,0]),add(b.shoulders,[20,-25,0])]:[b.hip,b.waist,b.chest,b.shoulders,b.neck,b.head,...b.ss,...b.hs,...b.arms.flatMap(a=>[...a.c,a.tip]),...b.legs.flatMap(a=>[...a.c,a.toe]),...p.props.flatMap(pr=>[add(pr.c,mul(pr.size,.5)),sub(pr.c,mul(pr.size,.5))])];const q=pts.map(P);return [Math.min(...q.map(v=>v[0]))-17,Math.min(...q.map(v=>v[1]))-18,Math.max(...q.map(v=>v[0]))+17,Math.max(...q.map(v=>v[1]))+16]}
 const boundsCache={};function box(id){if(boundsCache[id])return boundsCache[id];const a=[1,2,3].map(l=>rawBounds(geometry(id,l))),x=Math.min(...a.map(b=>b[0])),y=Math.min(...a.map(b=>b[1])),x2=Math.max(...a.map(b=>b[2])),y2=Math.max(...a.map(b=>b[3]));let w=x2-x,h=y2-y;const aspect=1.50;if(w/h<aspect){const d=h*aspect-w;return boundsCache[id]=[x-d/2,y,w+d,h]}else{const d=w/aspect-h;return boundsCache[id]=[x,y-d/2,w,h+d]}}
 function art(id,level=2,model="man",side="Both"){
   level=clamp(+level||2,1,3);const {p,b,pr}=geometry(id,level),P=pr.v,c=palette(model),q=box(id),[vx,vy,vw,vh]=q,projected=b.legs.map(a=>a.c.map(P)),floorPts=[...b.legs.flatMap(a=>[a.c[1],a.c[2],a.toe]),...b.arms.flatMap(a=>[a.c[2],a.tip]),b.hip,b.head].filter(a=>a[1]<24),floorMinX=Math.min(-30,...floorPts.map(a=>a[0]))-10,floorMaxX=Math.max(30,...floorPts.map(a=>a[0]))+10,floorMinZ=Math.min(-27,...floorPts.map(a=>a[2]),p.hip[2]-15)-11,floorMaxZ=Math.max(27,...floorPts.map(a=>a[2]),p.hip[2]+15)+11;
   const matZ0=Math.min(floorMinZ,[2,4,9].includes(id)?-78:-30),matZ1=Math.max(floorMaxZ,[1,3,8].includes(id)?75:38);
   let floor=p.close?"":polygon([P([floorMinX,0,matZ0]),P([floorMaxX,0,matZ0]),P([floorMaxX,0,matZ1]),P([floorMinX,0,matZ1])],"#c5e0d8","#a9d0c6");
   const skin=c.skin,shadow=c.skinDark;
   const depth=(a)=>a.reduce((s,v)=>s+P(v)[2],0)/a.length;
   const legParts=b.legs.map(a=>{
      const [h,k,an]=a.c.map(P),ankle=P(a.c[2]),toe=P(a.toe),far=depth(a.c)<depth(b.legs[1-b.legs.indexOf(a)].c),pants=far?c.pantsDark:c.pants,flesh=far?shadow:skin;
      const calfEnd=lerp2(k,ankle,.9);return {d:depth(a.c),html:capsule(h,k,8.7,5.9,pants)+ell(k,5.8,5.8,pants)+capsule(k,calfEnd,5.95,3.6,pants)+capsule(calfEnd,ankle,3.6,3.25,flesh)+capsule(ankle,toe,3.8,3.1,flesh)+ell(ankle,3.5,3.5,flesh)};
   });
   const armParts=b.arms.map((a,i)=>{
     const [s,e,w]=a.c.map(P),tip=P(a.tip),near=depth(a.c)>depth(b.arms[1-i].c),flesh=near?skin:shadow,shirt=near?c.shirt:c.shirtShade;
     const sleeve=lerp2(s,e,c.female?.09:.28);
     return {d:depth(a.c),html:capsule(s,e,5.3,3.7,flesh)+ell(e,3.7,3.7,flesh)+capsule(e,w,3.9,2.6,flesh)+(c.female?"":capsule(s,sleeve,6,5.1,shirt))+capsule(w,p.fist?lerp2(w,tip,.53):tip,2.8,p.fist?4.2:2.4,flesh)};
   });
   const hip=P(b.hip),waist=P(b.waist),chest=P(b.chest),shoulder=P(b.shoulders),neck=P(b.neck),head=P(b.head),torsoDepth=P(b.chest)[2];
   const silhouetteWidth=(w,thick)=>Math.sqrt((w*dot(b.r,pr.right))**2+(thick*dot(b.f,pr.right))**2);
   const shoulderW=silhouetteWidth(c.female?17:20,10.5),waistW=silhouetteWidth(c.female?10:12,8.5),hipW=silhouetteWidth(c.female?16:14,10.5),chestW=silhouetteWidth(c.female?16:18,11);
   // Waist, chest and pelvis are continuous filled contours rather than joint markers.
   const torso=capsule(hip,waist,hipW,waistW,c.pants)+capsule(lerp2(hip,waist,.42),waist,waistW+1,waistW,c.shirt)+capsule(waist,chest,waistW,chestW,c.shirt)+capsule(chest,shoulder,chestW,shoulderW*.86,c.shirt)+capsule(shoulder,neck,7.2,5,skin);
   let H=unit(sub(P(add(b.head,b.hu)),head)),forward=P(add(b.head,b.hf)),v=[head[0]-forward[0],head[1]-forward[1]],angle=Math.atan2(H[0],-H[1])*180/Math.PI,localX=[Math.cos(rad(angle)),Math.sin(rad(angle))],faceSide=((forward[0]-head[0])*localX[0]+(forward[1]-head[1])*localX[1])>0?1:-1,frontness=Math.abs(dot(b.hf,pr.depth)),faceRx=frontness>.8?9.8:mix(8.3,9.8,frontness);
   const pony=c.female?'<path d="M -5 -10 Q -19 -12 -14 2 Q -10 7 -18 15 Q -7 14 -7 3Z" fill="'+c.hair+'"/>':"";
   let face='<g transform="translate('+point(head)+') rotate('+round(angle)+') scale('+faceSide+' 1)">'+pony+'<ellipse cx="0" cy="1" rx="'+faceRx+'" ry="12.2" fill="'+skin+'"/>';
   if(frontness>.83)face+='<path d="M-9.2 1 Q-13 -9 -4 -12 Q5 -16 10 -7 L10 -1 Q5 -5 -1 -5 L-9 1Z" fill="'+c.hair+'"/><circle cx="-3.5" cy="1" r=".9" fill="'+c.face+'"/><circle cx="3.5" cy="1" r=".9" fill="'+c.face+'"/><path d="M0 2l1.2 3h-1.5M-2 7Q0 8 2 7" stroke="'+c.face+'" stroke-width=".65" fill="none" stroke-linecap="round"/>';
   else face+='<path d="M-9 3Q-12 -7 -6 -11Q3 -15 9 -8L7 -3Q1 -6 -4 -3L-7 3L-6 9Q-10 6 -9 3Z" fill="'+c.hair+'"/><path d="M7 -1Q9 1 11 3L8.2 4.5Q9 9 4 11.5" fill="'+skin+'" stroke="none"/><circle cx="5" cy="1.2" r=".85" fill="'+c.face+'"/><path d="M5.5 6.6q1.5 .7 2.8 0" stroke="'+c.face+'" stroke-width=".6" fill="none"/><ellipse cx="-4.2" cy="3.4" rx="2.5" ry="3.1" fill="'+shadow+'"/>';
   face+='</g>';
   // Separate rear and foreground limbs by camera depth. Cross-body foreground arms are deliberately above the shirt.
   const pieces=[...legParts,...armParts],far=pieces.filter(a=>a.d<torsoDepth).sort((a,b)=>a.d-b.d).map(a=>a.html).join(""),near=pieces.filter(a=>a.d>=torsoDepth).sort((a,b)=>a.d-b.d).map(a=>a.html).join("");
   const m=side==="Left"?' transform="translate('+round(2*vx+vw)+' 0) scale(-1 1)"':"";
   return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+q.map(round).join(" ")+'" role="img" aria-label="Illustrated stretch position, level '+level+'" preserveAspectRatio="xMidYMid meet"><rect x="'+round(vx)+'" y="'+round(vy)+'" width="'+round(vw)+'" height="'+round(vh)+'" rx="5" fill="#eff4f0"/><g'+m+'>'+floor+p.props.map(o=>propDraw(o,P)).join("")+far+torso+near+face+'</g></svg>'
 }
 return {render:art,geometry,box}
})();