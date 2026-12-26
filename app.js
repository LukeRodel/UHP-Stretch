"use strict";
const allStretches = [
  {
    "id": 1,
    "name": "Sit Cross Lean (SXL)",
    "category": "core",
    "unilateral": false,
    "target": "Spinal erectors · glutes · hips",
    "cue": "Sit cross-legged and ease forward from the hips.",
    "goal": "Comfortably fold forward with relaxed shoulders."
  },
  {
    "id": 2,
    "name": "Lie Back Quad Stretch",
    "category": "core",
    "unilateral": false,
    "target": "Quadriceps · hip flexors",
    "cue": "Start kneeling; use support behind you as you recline only as tolerated.",
    "goal": "Recline with supported back and comfortable knees."
  },
  {
    "id": 3,
    "name": "Sit Groin Lean (SGL)",
    "category": "core",
    "unilateral": false,
    "target": "Hip adductors · lower back",
    "cue": "Bring soles together, relax the knees and gently lean forward.",
    "goal": "Fold toward feet without forcing the knees down."
  },
  {
    "id": 4,
    "name": "Lie Leg Over",
    "category": "core",
    "unilateral": true,
    "target": "Glutes · lower back · QL",
    "cue": "Lie on your back and let one bent leg move across the body.",
    "goal": "Allow a comfortable cross-body rotation with shoulders supported."
  },
  {
    "id": 5,
    "name": "Hands Behind & Up",
    "category": "core",
    "unilateral": false,
    "target": "Biceps · anterior deltoids",
    "cue": "Bring hands behind your back, lift gently without shrugging.",
    "goal": "Reach behind and lift with a relaxed chest."
  },
  {
    "id": 6,
    "name": "Arm Across",
    "category": "core",
    "unilateral": true,
    "target": "Posterior deltoid · upper back",
    "cue": "Guide one arm across your chest with the other arm.",
    "goal": "Move across the chest without pulling the shoulder into pain."
  },
  {
    "id": 7,
    "name": "Stand Calves Lean",
    "category": "rom24",
    "unilateral": true,
    "target": "Gastrocnemius · soleus · Achilles region",
    "cue": "Face a wall, step one leg back and lean in with the back heel supported.",
    "goal": "Maintain a comfortable back-leg calf stretch, heel down."
  },
  {
    "id": 8,
    "name": "Sit Cross Lean Side (SXLS)",
    "category": "rom24",
    "unilateral": true,
    "target": "Obliques · QL · hips",
    "cue": "From cross-legged sitting, lean diagonally toward one knee.",
    "goal": "Reach diagonally while keeping your sitting base supported."
  },
  {
    "id": 9,
    "name": "Windshield Wiper",
    "category": "rom24",
    "unilateral": true,
    "target": "Hip rotators · lateral hip",
    "cue": "Sit or lie supported with knees bent; let both knees move gently to one side.",
    "goal": "Rotate both hips together without twisting the knees."
  },
  {
    "id": 10,
    "name": "Lie Arch Up",
    "category": "rom24",
    "unilateral": false,
    "target": "Abdominals · anterior hip",
    "cue": "Lie face down and press up onto forearms or hands as comfortable.",
    "goal": "Open the front of the torso without compressing the low back."
  },
  {
    "id": 11,
    "name": "Lunge Front",
    "category": "rom24",
    "unilateral": true,
    "target": "Hip flexors · quadriceps · calf",
    "cue": "Use a supported half-kneeling lunge; gently move your hips forward.",
    "goal": "Feel the front of the rear hip with the trunk upright."
  },
  {
    "id": 12,
    "name": "Lunge Side",
    "category": "rom24",
    "unilateral": true,
    "target": "Adductors · glutes · hip muscles",
    "cue": "Take a wide stance and shift toward one bent knee.",
    "goal": "Shift laterally with the opposite leg extended comfortably."
  },
  {
    "id": 13,
    "name": "Lunge Groin",
    "category": "rom24",
    "unilateral": true,
    "target": "Adductors · hips · QL",
    "cue": "With hands supported, ease into a wide low lunge.",
    "goal": "Lower toward the inside of the bent leg without forcing depth."
  },
  {
    "id": 14,
    "name": "Frog Squat Lean",
    "category": "rom24",
    "unilateral": false,
    "target": "Glutes · lower back · calves",
    "cue": "Use a supported squat with knees tracking over feet; ease forward.",
    "goal": "Hold a comfortable squat with heels supported."
  },
  {
    "id": 15,
    "name": "Stand Hams Front",
    "category": "rom24",
    "unilateral": false,
    "target": "Hamstrings · glutes",
    "cue": "Stand tall, then hinge forward with soft knees.",
    "goal": "Reach down with a comfortable hip hinge."
  },
  {
    "id": 16,
    "name": "Stand Hams Spread",
    "category": "rom24",
    "unilateral": false,
    "target": "Inner hamstrings · adductors",
    "cue": "Take a wide stance and hinge forward with support if needed.",
    "goal": "Reach toward the floor from a wide hip hinge."
  },
  {
    "id": 17,
    "name": "Stand Side Bends",
    "category": "rom24",
    "unilateral": true,
    "target": "Obliques · lats · QL",
    "cue": "Stand tall and slowly reach one arm overhead as you bend sideways.",
    "goal": "Lengthen the side of the torso without rotating."
  },
  {
    "id": 18,
    "name": "Hands Out Back",
    "category": "rom24",
    "unilateral": false,
    "target": "Pectorals · anterior deltoids · biceps",
    "cue": "Reach both arms outward and slightly behind the torso.",
    "goal": "Open the chest with relaxed shoulders."
  },
  {
    "id": 19,
    "name": "Arm Up and Back",
    "category": "rom24",
    "unilateral": true,
    "target": "Triceps · lats",
    "cue": "Raise an arm and bend the elbow, gently guide it with the other hand.",
    "goal": "Reach behind the head within comfortable shoulder mobility."
  },
  {
    "id": 20,
    "name": "Fingers Forearms",
    "category": "rom24",
    "unilateral": false,
    "target": "Forearm flexors · wrist region",
    "cue": "Support hands on a surface and gently extend the wrists.",
    "goal": "Keep pressure light and wrists comfortable."
  },
  {
    "id": 21,
    "name": "Forearms Down Fist",
    "category": "rom24",
    "unilateral": false,
    "target": "Forearm extensors",
    "cue": "Gently flex a wrist with the other hand or use a supported position.",
    "goal": "Feel a mild stretch on the back of the forearm."
  },
  {
    "id": 22,
    "name": "Neck Hang Back",
    "category": "rom24",
    "unilateral": false,
    "target": "Anterior neck region",
    "cue": "Sit upright and make a small, slow upward head tilt.",
    "goal": "Use a comfortable small tilt, without letting the head drop."
  },
  {
    "id": 23,
    "name": "Neck Hang Side",
    "category": "rom24",
    "unilateral": true,
    "target": "Upper trapezius · lateral neck",
    "cue": "Sit tall and gently incline one ear toward the shoulder.",
    "goal": "Tilt sideways while keeping the shoulders relaxed."
  },
  {
    "id": 24,
    "name": "Neck Rotate Side",
    "category": "rom24",
    "unilateral": true,
    "target": "Neck rotators",
    "cue": "Sit tall and turn the head slowly toward one shoulder.",
    "goal": "Turn comfortably without adding pressure."
  }
];
const frames = [
  [
    "70,39 70,52 70,80 56,64 46,83 84,64 94,83 48,92 80,101 92,92 60,101",
    "91,80 84,83 62,87 94,90 108,103 79,96 99,108 44,96 76,108 84,97 54,108",
    "1 6 8",
    ""
  ],
  [
    "70,25 70,40 70,72 57,54 59,71 84,54 82,71 55,99 88,105 83,99 100,105",
    "113,65 102,70 68,83 111,85 120,96 92,84 104,101 43,101 67,109 57,98 88,109",
    "6 8",
    ""
  ],
  [
    "70,37 70,50 70,77 55,65 66,94 85,65 74,94 41,90 70,105 99,90 70,105",
    "88,80 80,83 66,87 86,93 71,106 72,94 72,106 38,96 70,108 102,96 70,108",
    "1 6 8",
    ""
  ],
  [
    "27,80 43,85 76,88 35,70 24,65 40,99 24,105 102,72 117,100 111,89 134,89",
    "27,80 43,85 76,88 35,70 24,65 40,99 24,105 93,57 113,76 111,89 134,89",
    "1 6",
    ""
  ],
  [
    "70,24 70,38 70,72 60,55 58,72 80,55 83,72 60,91 58,111 80,91 83,111",
    "70,24 70,38 70,72 57,48 38,39 64,48 42,39 60,91 58,111 80,91 83,111",
    "2 3 4 5",
    ""
  ],
  [
    "70,24 70,38 70,72 50,56 43,73 89,56 97,73 60,91 58,111 80,91 83,111",
    "70,24 70,38 70,72 51,43 39,48 55,41 32,39 60,91 58,111 80,91 83,111",
    "4 5",
    ""
  ],
  [
    "61,25 61,38 61,72 84,49 104,52 83,53 104,56 51,89 42,110 76,92 80,110",
    "77,27 69,41 55,72 90,50 114,49 89,55 114,55 35,89 13,110 86,91 91,110",
    "7",
    "wall"
  ],
  [
    "70,37 70,50 70,80 52,65 45,84 89,65 97,84 43,93 75,105 97,93 64,105",
    "42,80 49,83 70,87 34,96 18,106 63,96 38,108 43,96 75,108 97,96 64,108",
    "1 6",
    ""
  ],
  [
    "27,80 43,85 75,88 35,70 22,66 40,98 23,105 95,57 111,100 108,58 124,100",
    "27,80 43,85 75,88 35,70 22,66 40,98 23,105 106,79 118,101 118,82 132,102",
    "6 8",
    ""
  ],
  [
    "24,91 41,95 75,102 48,100 26,110 49,104 39,110 101,104 131,109 104,100 131,105",
    "35,43 49,56 75,102 49,84 39,109 61,82 52,109 101,104 131,109 104,100 131,105",
    "1",
    ""
  ],
  [
    "70,22 70,37 70,71 58,53 55,73 82,53 85,73 54,92 28,108 95,87 95,109",
    "77,22 77,37 77,71 65,53 63,74 91,53 93,74 43,100 20,109 105,84 109,110",
    "6",
    ""
  ],
  [
    "70,24 70,38 70,72 52,55 45,70 88,55 95,70 44,91 24,110 96,91 116,110",
    "104,33 101,47 94,77 85,64 89,88 112,63 115,83 56,95 17,110 115,91 125,110",
    "6 8",
    ""
  ],
  [
    "74,23 74,38 74,71 60,57 56,78 88,57 91,78 46,91 23,110 99,92 117,110",
    "105,73 91,76 70,85 99,93 106,109 78,98 88,109 40,96 16,110 109,91 125,110",
    "6 8",
    ""
  ],
  [
    "70,25 70,39 70,75 52,56 54,77 88,56 86,77 43,91 27,110 97,91 113,110",
    "86,76 79,81 65,86 91,91 91,109 69,93 69,109 44,88 30,109 97,88 111,109",
    "1 6 8",
    ""
  ],
  [
    "70,22 70,37 70,72 59,52 59,73 81,52 81,73 64,91 63,110 76,91 77,110",
    "108,78 95,71 64,69 101,88 94,109 88,88 82,109 61,91 60,110 75,91 76,110",
    "6 8",
    ""
  ],
  [
    "70,22 70,37 70,70 56,55 56,73 84,55 84,73 39,92 17,110 101,92 123,110",
    "70,79 70,67 70,59 56,86 52,109 84,86 88,109 39,88 17,110 101,88 123,110",
    "6 8",
    ""
  ],
  [
    "70,22 70,37 70,72 49,51 39,66 89,51 99,66 60,91 58,111 80,91 82,111",
    "42,30 51,43 70,72 42,67 32,81 66,24 47,11 60,91 58,111 80,91 82,111",
    "1 4",
    ""
  ],
  [
    "70,22 70,37 70,72 54,53 50,69 86,53 90,69 60,91 58,111 80,91 82,111",
    "70,22 70,37 70,72 39,45 14,44 101,45 126,44 60,91 58,111 80,91 82,111",
    "2 4",
    ""
  ],
  [
    "70,22 70,37 70,72 50,51 39,65 90,51 101,65 60,91 58,111 80,91 82,111",
    "70,25 70,40 70,72 50,20 65,45 89,21 53,18 60,91 58,111 80,91 82,111",
    "2 3",
    ""
  ],
  [
    "43,41 53,55 71,80 75,67 98,80 64,72 87,80 54,101 84,109 85,101 113,109",
    "47,46 57,58 71,80 78,77 97,105 68,78 83,105 54,101 84,109 85,101 113,109",
    "3 5",
    ""
  ],
  [
    "70,24 70,38 70,73 52,57 37,66 89,57 104,65 60,92 58,111 80,92 82,111",
    "70,24 70,38 70,73 54,50 29,58 60,52 29,69 60,92 58,111 80,92 82,111",
    "3",
    ""
  ],
  [
    "70,26 70,39 70,76 56,54 58,76 84,54 82,76 47,86 48,111 93,86 92,111",
    "62,23 70,39 70,76 56,54 58,76 84,54 82,76 47,86 48,111 93,86 92,111",
    "0",
    ""
  ],
  [
    "70,24 70,39 70,76 56,54 58,76 84,54 82,76 47,86 48,111 93,86 92,111",
    "57,27 70,39 70,76 56,54 58,76 84,54 82,76 47,86 48,111 93,86 92,111",
    "0",
    ""
  ],
  [
    "70,24 70,39 70,76 56,55 58,76 84,55 82,76 47,86 48,111 93,86 92,111",
    "70,24 70,39 70,76 56,55 58,76 84,55 82,76 47,86 48,111 93,86 92,111",
    "0",
    "rotate"
  ]
];
const $=id=>document.getElementById(id);
const order=[7,1,8,3,9,4,10,2,11,12,13,14,15,16,17,5,18,6,19,20,21,22,23,24];
const store={get(k,f){try{const v=localStorage.getItem(k);return v===null?f:v}catch{return f}},set(k,v){try{localStorage.setItem(k,String(v))}catch{toast("Storage unavailable. Copy a backup to preserve progress.")}}};
function readJSON(key,fallback){try{return JSON.parse(store.get(key,JSON.stringify(fallback)))}catch{return fallback}}
function validInt(value,min,max,fallback){const n=Number(value);return value!==null&&value!==undefined&&typeof value!=="boolean"&&String(value).trim()!==""&&Number.isSafeInteger(n)&&n>=min&&n<=max?n:fallback}
function normalizeRatings(raw){const result={};for(const ex of allStretches)result[ex.id]=validInt(raw?.[ex.id],1,5,1);return result}
function dayKey(date=new Date()){return [date.getFullYear(),String(date.getMonth()+1).padStart(2,"0"),String(date.getDate()).padStart(2,"0")].join("-")}
function fromKey(key){const [y,m,d]=key.split("-").map(Number);return new Date(y,m-1,d,12)}
function shiftDay(key,delta){const d=fromKey(key);d.setDate(d.getDate()+delta);return dayKey(d)}
function validDay(k){return typeof k==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(k)&&dayKey(fromKey(k))===k&&k<=dayKey()}
function normalizeHistory(raw){return [...new Set(Array.isArray(raw)?raw.filter(validDay):[])].sort()}
let userRatings=normalizeRatings(readJSON("uhp_ratings",{}));
let legacyStreak=validInt(store.get("uhp_legacy_streak",store.get("uhp_streak","0")),0,1000000,0);
let history=normalizeHistory(readJSON("uhp_history",[]));
let trackedSince=store.get("uhp_tracked_since",dayKey());
if(!validDay(trackedSince))trackedSince=dayKey();
if(history.length&&history[0]<trackedSince)trackedSince=history[0];
store.set("uhp_tracked_since",trackedSince);store.set("uhp_legacy_streak",legacyStreak);
let routineMode=store.get("uhp_mode","auto");
if(!["auto","core","building","maintenance"].includes(routineMode))routineMode="auto";
let holdDuration=validInt(store.get("uhp_hold","120"),1,86400,120);
let restDuration=validInt(store.get("uhp_rest","60"),0,86400,60);
let totalSetsConfig=validInt(store.get("uhp_sets","3"),1,5,3);
let activeRoutine=[],holds=[],currentHold=0,isWorkPhase=true,timeLeft=holdDuration,running=false,deadline=0,timerInterval=null,wakeLock=null,wakeToken=0,completedHolds=new Set(),filter="all",lastVisualKey="",lastNextKey="",toastTimeout=null;
let calendarView=new Date();calendarView.setDate(1);
function toast(message){const el=$("toast");el.textContent=message;el.hidden=false;clearTimeout(toastTimeout);toastTimeout=setTimeout(()=>el.hidden=true,3800)}
function speak(message){try{if("speechSynthesis"in window){window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(message);u.rate=.95;window.speechSynthesis.speak(u)}}catch{}}
async function requestWakeLock(){const token=++wakeToken;if(!("wakeLock"in navigator))return;try{const lock=await navigator.wakeLock.request("screen");if(!running||token!==wakeToken){await lock.release();return}if(wakeLock)await wakeLock.release();wakeLock=lock}catch{}}
function releaseWakeLock(){wakeToken++;const lock=wakeLock;wakeLock=null;if(lock)lock.release().catch(()=>{})}
function metCount(items=allStretches){return items.filter(ex=>userRatings[ex.id]===5).length}
function getGraduationTier(){return metCount()===24?"maintenance":metCount(allStretches.slice(0,6))===6?"building":"core"}
function effectiveMode(){const tier=getGraduationTier();if(routineMode==="core"||tier==="core")return "core";if(routineMode==="building"||tier==="building")return "building";return "maintenance"}
function buildHolds(routine,sets){return routine.flatMap((ex,exerciseIndex)=>Array.from({length:sets},(_,i)=>ex.unilateral?[{ex,exerciseIndex,set:i+1,side:"Right"},{ex,exerciseIndex,set:i+1,side:"Left"}]:[{ex,exerciseIndex,set:i+1,side:"Both"}]).flat())}
function buildRoutine(){const mode=effectiveMode();if(mode==="core")activeRoutine=allStretches.slice(0,6);else if(mode==="building"){activeRoutine=[...allStretches].sort((a,b)=>userRatings[a.id]-userRatings[b.id]||order.indexOf(a.id)-order.indexOf(b.id)).slice(0,7).sort((a,b)=>order.indexOf(a.id)-order.indexOf(b.id))}else activeRoutine=order.map(id=>allStretches[id-1]);holds=buildHolds(activeRoutine,totalSetsConfig);$("routineDescription").textContent=({core:"Foundation 6",building:"Targeted 7 · lowest-rated positions",maintenance:"Full ROM 24 · maintenance flow"})[mode]+" · "+holds.length+" holds";renderSettings()}
function nextHold(){return holds[currentHold+1]||null}
function sideLabel(step){return step.side==="Both"?"Bilateral hold":step.side+" side"}
function holdLabel(step){return step.ex.name+(step.side==="Both"?"":" · "+step.side)}
function poseSVG(ex,side="Both",animate=false){
 const frame=frames[ex.id-1],start=frame[0].split(" ").map(p=>p.split(",").map(Number)),end=frame[1].split(" ").map(p=>p.split(",").map(Number)),high=frame[2].split(" ").map(Number),support=frame[3];
 const motion=animate&&!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
 const edges=[[0,1],[1,2],[1,3],[3,4],[1,5],[5,6],[2,7],[7,8],[2,9],[9,10]];
 const line=(pair,index,highlight=false)=>{
   const [a,b]=pair,d0="M"+start[a].join(" ")+" L"+start[b].join(" "),d1="M"+end[a].join(" ")+" L"+end[b].join(" ");
   return '<path d="'+(motion?d0:d1)+'" stroke="'+(highlight?'#ffad70':index===1?'#c0cfca':'#aebfbd')+'" stroke-width="'+(highlight?index===1?5:3.7:index===1?12:7)+'" stroke-linecap="round" fill="none">'+(motion?'<animate attributeName="d" values="'+d0+';'+d1+'" dur="1.8s" fill="freeze" calcMode="spline" keyTimes="0;1" keySplines=".25 .1 .25 1"/>':'')+'</path>';
 };
 const point=(i,r,fill)=>'<circle cx="'+(motion?start[i][0]:end[i][0])+'" cy="'+(motion?start[i][1]:end[i][1])+'" r="'+r+'" fill="'+fill+'">'+(motion?'<animate attributeName="cx" from="'+start[i][0]+'" to="'+end[i][0]+'" dur="1.8s" fill="freeze"/><animate attributeName="cy" from="'+start[i][1]+'" to="'+end[i][1]+'" dur="1.8s" fill="freeze"/>':'')+'</circle>';
 const mirrored=side==="Left"?' transform="translate(140 0) scale(-1 1)"':"";
 const nose=support==="rotate"?'<path d="M71 23 L76 27" stroke="#ffad70" stroke-width="2.6" stroke-linecap="round">'+(motion?'<animate attributeName="d" values="M70 23 L70 28;M71 23 L76 27" dur="1.8s" fill="freeze"/>':'')+'</path>':'';
 return '<svg viewBox="0 0 140 120" role="img" aria-label="'+ex.name+' schematic pose"><rect width="140" height="120" fill="#122127"/><g'+mirrored+'><path d="M8 112H132" stroke="#55706e" stroke-width="1.5" stroke-linecap="round"/><path d="M12 113H128" stroke="#263b3e" stroke-width="3" stroke-linecap="round"/>'+(support==="wall"?'<path d="M115 16V112" stroke="#526e70" stroke-width="3" stroke-dasharray="3 3"/>':'')+edges.map((pair,i)=>line(pair,i)).join("")+[1,2,3,5,7,9].map(i=>point(i,2.9,"#d4dfd8")).join("")+high.map(i=>line(edges[i],i,true)).join("")+point(0,8,"#e0e6d9")+nose+'</g></svg>';
}
function renderTimer(){const step=holds[currentHold],ex=step.ex,next=nextHold(),key=currentHold+":"+step.side+":"+isWorkPhase+":"+ex.id;
 $("timerCard").classList.toggle("rest",!isWorkPhase);
 $("statusBadge").textContent=isWorkPhase?"Hold":"Recover";
 $("setTracker").textContent="Set "+step.set+"/"+totalSetsConfig+" · "+(step.exerciseIndex+1)+"/"+activeRoutine.length;
 $("sessionProgress").style.width=Math.round((currentHold+(isWorkPhase?0:1))/holds.length*100)+"%";
 $("exTitle").textContent=ex.name;$("sideIndicator").textContent=sideLabel(step);
 $("completedText").textContent="Just finished: "+holdLabel(step);
 if(key!==lastVisualKey){
  $("poseVisual").innerHTML=poseSVG(ex,step.side,isWorkPhase);
  $("exTarget").innerHTML=ex.target.split(" · ").map(t=>'<span class="target">'+t+'</span>').join("");
  $("exCue").textContent=ex.cue;lastVisualKey=key
 }
 const nk=(next?next.ex.id+":"+next.side+":"+next.set:"finish")+":"+isWorkPhase;
 if(nk!==lastNextKey){
  $("upNextLabel").textContent=isWorkPhase?"After this hold":"Up next";
  $("upNextTitle").textContent=next?holdLabel(next):"Session complete";
  $("upNextTarget").textContent=next?"Set "+next.set+"/"+totalSetsConfig+" · "+next.ex.target:isWorkPhase?"Final recovery comes next.":"Finish this recovery to log the session.";
  $("upNextPose").innerHTML=next?poseSVG(next.ex,next.side):'<svg viewBox="0 0 100 90" role="img" aria-label="Finish"><circle cx="50" cy="45" r="30" fill="#254b40" stroke="#91e2c2" stroke-width="2"/><path d="M36 45l10 10 19-22" fill="none" stroke="#91e2c2" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  lastNextKey=nk
 }
 $("timeDisplay").textContent=String(Math.floor(timeLeft/60)).padStart(2,"0")+":"+String(timeLeft%60).padStart(2,"0");
 $("timerFace").style.setProperty("--remaining",Math.min(100,Math.max(0,timeLeft/(isWorkPhase?holdDuration:restDuration||1)*100))+"%");
 $("timerCaption").textContent=isWorkPhase?"Hold remaining":"Rest remaining";
 $("startBtn").textContent=running?"Pause":timeLeft===(isWorkPhase?holdDuration:restDuration)?(isWorkPhase?"Start hold":"Start rest"):"Resume"
}
function stopClock(){running=false;clearInterval(timerInterval);timerInterval=null;releaseWakeLock()}
function beginClock(){if(timeLeft<=0){advancePhase(true);return}running=true;deadline=Date.now()+timeLeft*1000;clearInterval(timerInterval);timerInterval=setInterval(tick,200);requestWakeLock();renderTimer()}
function tick(){if(!running)return;const prior=timeLeft;timeLeft=Math.max(0,Math.ceil((deadline-Date.now())/1000));if(timeLeft===0){advancePhase(true);return}if(prior!==timeLeft){if(isWorkPhase&&prior>10&&timeLeft<=10)speak("Ten seconds.");renderTimer()}}
function toggleTimer(){if(running){timeLeft=Math.max(0,Math.ceil((deadline-Date.now())/1000));if(timeLeft===0){advancePhase(true);return}stopClock();renderTimer()}else{if(timeLeft=== (isWorkPhase?holdDuration:restDuration))speak(isWorkPhase?holdLabel(holds[currentHold])+". Begin hold.":"Recover.");beginClock()}}
function advancePhase(natural=false){
 const wasRunning=running;stopClock();
 if(isWorkPhase){
  if(natural)completedHolds.add(currentHold);
  isWorkPhase=false;timeLeft=restDuration;
  if(restDuration===0){advanceRest(wasRunning);return}
  speak("Recover. "+(nextHold()?"Next, "+holdLabel(nextHold())+".":"Final recovery."));
 }else{advanceRest(wasRunning);return}
 renderTimer();if(wasRunning)beginClock()
}
function advanceRest(wasRunning){
 if(!nextHold()){finishSession();return}
 currentHold++;isWorkPhase=true;timeLeft=holdDuration;speak(holdLabel(holds[currentHold])+". Begin hold.");renderTimer();if(wasRunning)beginClock()
}
function skipStep(){advancePhase(false)}
function prevStep(){stopClock();if(isWorkPhase&&currentHold>0)currentHold--;completedHolds.delete(currentHold);isWorkPhase=true;timeLeft=holdDuration;lastVisualKey="";renderTimer()}
function resetTimer(){stopClock();currentHold=0;isWorkPhase=true;timeLeft=holdDuration;completedHolds=new Set();lastVisualKey="";lastNextKey="";renderTimer()}
function finishSession(){const complete=completedHolds.size===holds.length;if(complete){const today=dayKey();history=normalizeHistory([...history,today]);store.set("uhp_history",JSON.stringify(history));store.set("uhp_streak",streakStats(history,today).current);speak("Session complete. Great work.");toast("Session complete! Today's workout is logged.")}else toast("Session ended with skipped holds. Not counted as a completed day.");resetTimer();renderCalendar()}
function streakStats(dates,today=dayKey()){const unique=normalizeHistory(dates),days=new Set(unique);let current=0,best=0,run=0,last=null;for(const d of unique){run=last&&shiftDay(last,1)===d?run+1:1;best=Math.max(best,run);last=d}let d=days.has(today)?today:shiftDay(today,-1);while(days.has(d)){current++;d=shiftDay(d,-1)}return{current,best}}
function renderCalendar(){
 const now=new Date(),today=dayKey(now),y=calendarView.getFullYear(),m=calendarView.getMonth(),days=new Date(y,m+1,0).getDate(),offset=new Date(y,m,1).getDay(),done=new Set(history),stats=streakStats(history,today);
 $("calendarMonth").textContent=calendarView.toLocaleDateString(undefined,{month:"long",year:"numeric"});
 $("nextMonth").disabled=y===now.getFullYear()&&m===now.getMonth();
 let html=["S","M","T","W","T","F","S"].map(d=>'<div class="weekday">'+d+'</div>').join("");
 for(let i=0;i<offset;i++)html+='<div class="day blank" aria-hidden="true"></div>';
 for(let d=1;d<=days;d++){const k=dayKey(new Date(y,m,d,12)),state=done.has(k)?"done":k>today?"future":k>=trackedSince&&k<today?"missed":"",label=done.has(k)?"Completed":state==="missed"?"Missed":k===today?"Today, not yet completed":"Not tracked";html+='<div class="day '+state+(k===today?" today":"")+'" title="'+k+' · '+label+'" aria-label="'+k+' '+label+'">'+d+'</div>'}
 $("calendar").innerHTML=html;$("streakDisplay").textContent=stats.current;$("bestStreak").textContent=stats.best;$("completedCount").textContent=history.length;
 $("legacyStreak").textContent=legacyStreak?"Previous app recorded "+legacyStreak+" completions, without dates. Kept separately; no historical days fabricated.":"Your calendar starts tracking from "+trackedSince+"."
}
function changeMonth(delta){calendarView=new Date(calendarView.getFullYear(),calendarView.getMonth()+delta,1);const now=new Date();if(calendarView>new Date(now.getFullYear(),now.getMonth(),1))calendarView=new Date(now.getFullYear(),now.getMonth(),1);renderCalendar()}
function switchTab(tab){document.querySelectorAll(".tab-content").forEach(el=>el.classList.toggle("active",el.id==="tab-"+tab));document.querySelectorAll(".nav-btn").forEach(el=>{el.classList.toggle("active",el.dataset.tab===tab);el.setAttribute("aria-current",el.dataset.tab===tab?"page":"false")});if(tab==="standards")renderStandardsList();if(tab==="progress")renderCalendar();if(tab==="settings")renderSettings();window.scrollTo(0,0)}
function setFilter(value,btn){filter=value;document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b===btn));renderStandardsList()}
function renderStandardsList(){const tier=getGraduationTier(),core=metCount(allStretches.slice(0,6)),all=metCount();
 $("gradBannerTitle").textContent=tier==="core"?"Foundation":tier==="building"?"Advanced unlocked":"Maintenance unlocked";
 $("standardsScore").textContent=all+" / 24";
 $("gradBannerDesc").textContent=tier==="core"?(6-core)+" foundation milestone"+(6-core===1?"":"s")+" left until advanced stretches unlock.":tier==="building"?(24-all)+" ROM milestones left until full maintenance unlocks.":"All 24 personal goals achieved. Full ROM flow is available.";
 $("unlockProgress").style.width=(tier==="core"?core/6:all/24)*100+"%";
 $("roadmap").innerHTML=[["Foundation",core+"/6 met",true,core===6],["Building",tier==="core"?"Locked":"Unlocked",tier!=="core",all===24],["Maintenance",tier==="maintenance"?"Unlocked":"Locked",tier==="maintenance",tier==="maintenance"]].map(([name,detail,on,done])=>'<div class="road-step '+(on?"on":"")+'">'+(done?"✓":on?"◉":"◇")+'<strong>'+name+'</strong>'+detail+'</div>').join("");
 $("stretchList").innerHTML=allStretches.filter(ex=>filter==="all"||(filter==="met"?userRatings[ex.id]===5:ex.category===filter)).map(ex=>{
  const rating=userRatings[ex.id],locked=ex.category!=="core"&&tier==="core",met=rating===5;
  return '<article class="stretch-item '+(met?"met ":"")+(locked?"locked":"")+'"><div class="stretch-item-header"><div class="pose milestone-pose">'+poseSVG(ex)+'</div><div><div class="eyebrow">'+(met?"✓ Achievement earned":locked?"◇ Unlock foundation first":"Milestone "+ex.id)+'</div><h3>'+ex.name+'</h3><p>'+ex.goal+'</p></div></div><div class="progress-track"><div style="width:'+rating*20+'%;background:'+(met?"var(--mint)":"var(--accent)")+'"></div></div><div class="rating-buttons">'+[1,2,3,4,5].map(n=>'<button class="rate-btn '+(rating===n?n===5?"standard-reached":"active":"")+'" aria-label="Rate '+ex.name+' '+n+' out of 5" aria-pressed="'+(rating===n)+'" '+(locked?"disabled ":"")+'onclick="rateStretch('+ex.id+','+n+')">'+(n===5?"5 ★":n)+'</button>').join("")+'</div></article>'
 }).join("")||'<div class="card"><p>No milestones here yet.</p></div>'
}
function rateStretch(id,score){const ex=allStretches[id-1];if(!ex||!Number.isInteger(score)||score<1||score>5||ex.category!=="core"&&getGraduationTier()==="core")return;const old=userRatings[id],before=getGraduationTier();if(old===score)return;if((running||currentHold>0||!isWorkPhase||timeLeft!==holdDuration)&&!confirm("Changing a rating will rebuild and restart the current session. Continue?"))return;userRatings[id]=score;store.set("uhp_ratings",JSON.stringify(userRatings));const after=getGraduationTier();if(after!==before&&score===5)toast(after==="building"?"Foundation complete! Advanced stretches unlocked.":"All 24 milestones met! Maintenance unlocked.");else if(score===5)toast("Achievement earned: "+ex.name);renderStandardsList();buildRoutine();resetTimer()}
function renderSettings(){const tier=getGraduationTier(),select=$("routineModeSelect");select.value=routineMode;select.options[2].disabled=tier==="core";select.options[3].disabled=tier!=="maintenance";
 // If a legacy forced advanced mode is saved but no longer eligible, display Auto instead.
 if(select.selectedOptions[0]?.disabled){select.value="auto"}
 $("holdTimeInput").value=holdDuration;$("restTimeInput").value=restDuration;$("setsInput").value=totalSetsConfig;
 $("modeExplanation").textContent=tier==="core"?"Earn all six foundation milestones to unlock targeted advanced sessions.":tier==="building"?"Targeted 7 prioritizes your lowest rated positions. Full ROM 24 unlocks once all goals are met.":"All milestones met. Auto uses the full ROM 24 flow; targeted 7 remains available."
}
function saveSettings(){const hold=validInt($("holdTimeInput").value,1,86400,null),rest=validInt($("restTimeInput").value,0,86400,null),sets=validInt($("setsInput").value,1,5,null);if(hold===null||rest===null||sets===null){toast("Enter a positive hold, non-negative rest, and 1–5 sets.");renderSettings();return}holdDuration=hold;restDuration=rest;totalSetsConfig=sets;store.set("uhp_hold",hold);store.set("uhp_rest",rest);store.set("uhp_sets",sets);buildRoutine();resetTimer()}
function changeRoutineMode(){const value=$("routineModeSelect").value;if(value==="building"&&getGraduationTier()==="core"||value==="maintenance"&&getGraduationTier()!=="maintenance"){renderSettings();return}routineMode=value;store.set("uhp_mode",value);buildRoutine();resetTimer()}
async function exportData(){const data={version:2,ratings:userRatings,streak:legacyStreak,legacyStreak,history,trackedSince,hold:holdDuration,rest:restDuration,sets:totalSetsConfig,mode:routineMode};const code=btoa(JSON.stringify(data));$("syncDataBox").value=code;try{await navigator.clipboard.writeText(code);toast("Backup copied to clipboard.")}catch{$("syncDataBox").select();toast("Backup ready. Select and copy the code.")}}
function importData(){try{const data=JSON.parse(atob($("syncDataBox").value.trim()));if(!data||typeof data!=="object"||!data.ratings||Array.isArray(data.ratings)||typeof data.ratings!=="object")throw Error();const h=validInt(data.hold,1,86400,null),r=validInt(data.rest,0,86400,null),s=validInt(data.sets,1,5,null);if(h===null||r===null||s===null)throw Error();if(!confirm("Restore this backup? It replaces local ratings, timing, and calendar history."))return;userRatings=normalizeRatings(data.ratings);legacyStreak=validInt(data.legacyStreak??data.streak,0,1000000,0);history=normalizeHistory(data.history);trackedSince=validDay(data.trackedSince)?data.trackedSince:dayKey();if(history.length&&history[0]<trackedSince)trackedSince=history[0];holdDuration=h;restDuration=r;totalSetsConfig=s;routineMode=["auto","core","building","maintenance"].includes(data.mode)?data.mode:"auto";for(const [key,value] of Object.entries({uhp_ratings:JSON.stringify(userRatings),uhp_streak:streakStats(history).current,uhp_legacy_streak:legacyStreak,uhp_history:JSON.stringify(history),uhp_tracked_since:trackedSince,uhp_hold:h,uhp_rest:r,uhp_sets:s,uhp_mode:routineMode}))store.set(key,value);buildRoutine();resetTimer();renderCalendar();renderStandardsList();toast("Backup restored.")}catch{toast("Invalid backup code. No changes made.")}}
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&running){tick();if(running)requestWakeLock()}});
buildRoutine();resetTimer();renderCalendar();if("serviceWorker"in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{});
