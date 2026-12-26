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
let illustrationModel=store.get("uhp_model","man");
if(!["man","woman","mixed"].includes(illustrationModel))illustrationModel="man";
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
function modelFor(ex){return illustrationModel==="mixed"?(ex.id%2?"man":"woman"):illustrationModel}
function poseSVG(ex,side="Both",level=visualLevel(userRatings[ex.id])){return PoseArt.render(ex.id,level,modelFor(ex),side)}
function changeModel(){const value=$("illustrationModelSelect").value;if(!["man","woman","mixed"].includes(value))return;illustrationModel=value;store.set("uhp_model",value);lastVisualKey="";lastNextKey="";renderTimer();renderStandardsList()}
function renderTimer(){const step=holds[currentHold],ex=step.ex,next=nextHold(),key=currentHold+":"+step.side+":"+isWorkPhase+":"+ex.id+":"+illustrationModel+":"+visualLevel(userRatings[ex.id]);
 $("timerCard").classList.toggle("rest",!isWorkPhase);
 $("statusBadge").textContent=isWorkPhase?"Hold":"Recover";
 $("setTracker").textContent="Set "+step.set+"/"+totalSetsConfig+" · "+(step.exerciseIndex+1)+"/"+activeRoutine.length;
 $("sessionProgress").style.width=Math.round((currentHold+(isWorkPhase?0:1))/holds.length*100)+"%";
 $("exTitle").textContent=ex.name;$("sideIndicator").textContent=sideLabel(step)+" · Level "+visualLevel(userRatings[ex.id]);
 $("completedText").textContent="Just finished: "+holdLabel(step);
 if(key!==lastVisualKey){
  $("poseVisual").innerHTML=poseSVG(ex,step.side);
  $("exTarget").textContent=ex.target;
  $("exCue").textContent=ex.cue+" "+romLevels[ex.id-1].desc[visualLevel(userRatings[ex.id])-1];lastVisualKey=key
 }
 const nk=(next?next.ex.id+":"+next.side+":"+next.set+":"+visualLevel(userRatings[next.ex.id]):"finish")+":"+isWorkPhase+":"+illustrationModel;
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
  const rating=userRatings[ex.id],level=visualLevel(rating),locked=ex.category!=="core"&&tier==="core",met=rating===5,L=romLevels[ex.id-1];
  const source=L.source||L.tech||null;
  let html='<article class="stretch-item '+(met?"met ":"")+(locked?"locked":"")+'"><div class="rom-card-heading"><div><div class="eyebrow">'+(met?"✓ Achievement earned":locked?"◇ Unlock foundation first":"Milestone "+ex.id)+'</div><h3>'+ex.name+'</h3><p class="rom-target">'+ex.target+'</p></div><span class="source-badge '+(L.source?"verified":"")+'">'+(L.source?"Public UHP target":"App landmark")+'</span></div>';
  html+='<div class="rom-levels">'+[1,2,3].map(n=>'<button type="button" class="rom-level '+(level===n?"selected":"")+(met&&n===3?" achieved":"")+'" aria-label="'+ex.name+': level '+n+', '+L.names[n-1]+'" aria-pressed="'+(level===n)+'" '+(locked?"disabled ":"")+'onclick="rateStretch('+ex.id+','+ratingForLevel(n)+')"><div class="rom-level-pose">'+poseSVG(ex,"Both",n)+'</div><span class="rom-level-num">'+(n===3?"3 ★":"Level "+n)+'</span><strong>'+L.names[n-1]+'</strong></button>').join("")+'</div>';
  html+='<div class="rom-selected"><span class="eyebrow">'+(locked?"Level 3 goal":met?"Achieved position":"Your current level · "+level)+'</span><p>'+L.desc[locked?2:level-1]+'</p></div>';
  html+='<details class="rom-details"><summary>Enlarge illustrations & compare levels</summary><div class="rom-detail-list">'+L.desc.map((d,i)=>'<div class="rom-detail-level"><div class="rom-full-pose">'+poseSVG(ex,"Both",i+1)+'</div><strong>'+ (i+1)+'. '+L.names[i]+'</strong><p>'+d+'</p></div>').join("")+'</div><p class="source-note">'+(L.detail||"These are app-authored progress markers for the publicly listed position, not official UHP criteria.")+(source?' <a href="'+source[1]+'" target="_blank" rel="noopener">'+source[0]+' ↗</a>':'')+'</p></details>';
  return html+'</article>'
 }).join("")||'<div class="card"><p>No milestones here yet.</p></div>'
}

function rateStretch(id,score){const ex=allStretches[id-1];if(!ex||!Number.isInteger(score)||score<1||score>5||ex.category!=="core"&&getGraduationTier()==="core")return;const old=userRatings[id],before=getGraduationTier();if(old===score)return;if((running||currentHold>0||!isWorkPhase||timeLeft!==holdDuration)&&!confirm("Changing a rating will rebuild and restart the current session. Continue?"))return;userRatings[id]=score;store.set("uhp_ratings",JSON.stringify(userRatings));const after=getGraduationTier();if(after!==before&&score===5)toast(after==="building"?"Foundation complete! Advanced stretches unlocked.":"All 24 milestones met! Maintenance unlocked.");else if(score===5)toast("Achievement earned: "+ex.name);renderStandardsList();buildRoutine();resetTimer()}
function renderSettings(){const tier=getGraduationTier(),select=$("routineModeSelect");select.value=routineMode;select.options[2].disabled=tier==="core";select.options[3].disabled=tier!=="maintenance";
 // If a legacy forced advanced mode is saved but no longer eligible, display Auto instead.
 if(select.selectedOptions[0]?.disabled){select.value="auto"}
 $("illustrationModelSelect").value=illustrationModel;$("holdTimeInput").value=holdDuration;$("restTimeInput").value=restDuration;$("setsInput").value=totalSetsConfig;
 $("modeExplanation").textContent=tier==="core"?"Earn all six foundation milestones to unlock targeted advanced sessions.":tier==="building"?"Targeted 7 prioritizes your lowest rated positions. Full ROM 24 unlocks once all goals are met.":"All milestones met. Auto uses the full ROM 24 flow; targeted 7 remains available."
}
function saveSettings(){const hold=validInt($("holdTimeInput").value,1,86400,null),rest=validInt($("restTimeInput").value,0,86400,null),sets=validInt($("setsInput").value,1,5,null);if(hold===null||rest===null||sets===null){toast("Enter a positive hold, non-negative rest, and 1–5 sets.");renderSettings();return}holdDuration=hold;restDuration=rest;totalSetsConfig=sets;store.set("uhp_hold",hold);store.set("uhp_rest",rest);store.set("uhp_sets",sets);buildRoutine();resetTimer()}
function changeRoutineMode(){const value=$("routineModeSelect").value;if(value==="building"&&getGraduationTier()==="core"||value==="maintenance"&&getGraduationTier()!=="maintenance"){renderSettings();return}routineMode=value;store.set("uhp_mode",value);buildRoutine();resetTimer()}
async function exportData(){const data={version:3,model:illustrationModel,ratings:userRatings,streak:legacyStreak,legacyStreak,history,trackedSince,hold:holdDuration,rest:restDuration,sets:totalSetsConfig,mode:routineMode};const code=btoa(JSON.stringify(data));$("syncDataBox").value=code;try{await navigator.clipboard.writeText(code);toast("Backup copied to clipboard.")}catch{$("syncDataBox").select();toast("Backup ready. Select and copy the code.")}}
function importData(){try{const data=JSON.parse(atob($("syncDataBox").value.trim()));if(!data||typeof data!=="object"||!data.ratings||Array.isArray(data.ratings)||typeof data.ratings!=="object")throw Error();const h=validInt(data.hold,1,86400,null),r=validInt(data.rest,0,86400,null),s=validInt(data.sets,1,5,null);if(h===null||r===null||s===null)throw Error();if(!confirm("Restore this backup? It replaces local ratings, timing, and calendar history."))return;userRatings=normalizeRatings(data.ratings);if(["man","woman","mixed"].includes(data.model))illustrationModel=data.model;legacyStreak=validInt(data.legacyStreak??data.streak,0,1000000,0);history=normalizeHistory(data.history);trackedSince=validDay(data.trackedSince)?data.trackedSince:dayKey();if(history.length&&history[0]<trackedSince)trackedSince=history[0];holdDuration=h;restDuration=r;totalSetsConfig=s;routineMode=["auto","core","building","maintenance"].includes(data.mode)?data.mode:"auto";for(const [key,value] of Object.entries({uhp_ratings:JSON.stringify(userRatings),uhp_streak:streakStats(history).current,uhp_legacy_streak:legacyStreak,uhp_history:JSON.stringify(history),uhp_tracked_since:trackedSince,uhp_hold:h,uhp_rest:r,uhp_sets:s,uhp_mode:routineMode,uhp_model:illustrationModel}))store.set(key,value);buildRoutine();resetTimer();renderCalendar();renderStandardsList();toast("Backup restored.")}catch{toast("Invalid backup code. No changes made.")}}
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&running){tick();if(running)requestWakeLock()}});
buildRoutine();resetTimer();renderCalendar();if("serviceWorker"in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{});
