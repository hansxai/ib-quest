// IB Quest app UI
{
const C = window.COURSE, EN = window.ENGINE;
const U1 = C.units[0];
const KEY = 'ibquest.v1';
const DAY = 864e5;
const today = ()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
const esc = s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle = a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const pick = a=>a[Math.floor(Math.random()*a.length)];

// ---------- state ----------
let S;
function fresh(){return {xp:0,days:{},lv:{},srs:{},goal:50,answered:0,correct:0,best:0};}
function load(){try{S=Object.assign(fresh(),JSON.parse(localStorage.getItem(KEY)||'{}'));}catch(e){S=fresh();}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}}
load();

const STATIC = {};
[...U1.lessons].forEach(l=>(l.items||[]).forEach(it=>{STATIC[it.id]=Object.assign({lesson:l.id},it);}));
U1.boss.chains.forEach(c=>{STATIC[c.id]={t:'chain',id:c.id,chain:c,lesson:'aB'};});

function addXP(n){S.xp+=n;const d=today();S.days[d]=(S.days[d]||0)+n;save();hdr();}
function streak(){let n=0,d=new Date();const k=x=>x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0');
  if(!S.days[k(d)])d=new Date(d-DAY);while(S.days[k(d)]){n++;d=new Date(d-DAY);}return n;}
function hdr(){document.getElementById('xp').textContent=S.xp;document.getElementById('streak').textContent=streak();}

const BOX=[0,1,3,7,14,30];
function grade(id,spec,ok){const r=S.srs[id]||{box:0};r.box=ok?Math.min(r.box+1,5):0;r.due=Date.now()+(ok?BOX[r.box]*DAY:0);if(spec)r.spec=spec;S.srs[id]=r;
  S.answered++;if(ok)S.correct++;save();}
function dueList(){const now=Date.now();return Object.entries(S.srs).filter(([id,r])=>r.due<=now&&(r.box<5||r.due<=now)).map(([id,r])=>({id,spec:r.spec}));}

const lv = id=>S.lv[id]||0;
function unlocked(i){return i===0||lv(U1.lessons[i-1].id)>=1;}
const bossOpen = ()=>U1.lessons.every(l=>lv(l.id)>=1);

// ---------- tabs ----------
let tab='path';
const view=document.getElementById('view');
document.querySelectorAll('nav.tabs button').forEach(b=>b.addEventListener('click',()=>{tab=b.dataset.tab;render();}));
function render(){document.querySelectorAll('nav.tabs button').forEach(b=>b.setAttribute('aria-current',b.dataset.tab===tab?'page':'false'));
  hdr();({path:rPath,practice:rPractice,notes:rNotes,me:rMe})[tab]();window.scrollTo(0,0);}

function ring(frac){const r=22,c=2*Math.PI*r;return `<svg class="ring" viewBox="0 0 54 54"><circle cx="27" cy="27" r="${r}" fill="none" stroke="var(--line)" stroke-width="6"/><circle cx="27" cy="27" r="${r}" fill="none" stroke="var(--red)" stroke-width="6" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c*(1-Math.min(1,frac))}" transform="rotate(-90 27 27)"/></svg>`;}

function rPath(){
  const xpToday=S.days[today()]||0;
  const offs=[0,-70,-100,-70,0,70,100,70];
  let cur=U1.lessons.findIndex((l,i)=>unlocked(i)&&lv(l.id)===0);
  let h=`<div class="goal">${ring(xpToday/S.goal)}<div><b>${xpToday} / ${S.goal} XP today</b><span>${xpToday>=S.goal?'Daily goal hit. Keep the streak alive tomorrow.':'Finish a lesson or a review to hit your daily goal.'}</span></div></div>`;
  h+=`<section class="unit"><small>Unit ${U1.n}</small><h2>${U1.title}</h2><p>${U1.sub}</p></section><div class="trail">`;
  U1.lessons.forEach((l,i)=>{const L=lv(l.id),open=unlocked(i);const cls=!open?'lock':(i===cur?'cur':'');
    h+=`<div class="node ${cls}" style="transform:translateX(${offs[i%8]}px)"><button class="disc" data-l="${l.id}" aria-label="${esc(l.title)}">${esc(l.icon)}</button><div class="lbl">${esc(l.title)}</div><div class="pips">${[1,2,3,4,5].map(k=>`<i class="${k<=L?'on':''}"></i>`).join('')}</div></div>`;});
  const bo=bossOpen();
  h+=`<div class="node boss ${bo?(lv('aB')?'':'cur'):'lock'}"><button class="disc" data-l="aB" aria-label="Boss">BOSS</button><div class="lbl">${esc(U1.boss.title)}</div><div class="pips">${[1,2,3,4,5].map(k=>`<i class="${k<=lv('aB')?'on':''}"></i>`).join('')}</div></div></div>`;
  C.units.slice(1).forEach(u=>{h+=`<div class="soon"><b>Unit ${u.n}: ${esc(u.title)}</b>${esc(u.sub)}. Coming next.</div>`;});
  view.innerHTML=h;
  view.querySelectorAll('.disc').forEach(b=>b.addEventListener('click',()=>lessonSheet(b.dataset.l)));
}

function sheet(html,bind){const d=document.createElement('div');d.className='scrim';d.innerHTML=`<div class="sheet" role="dialog" aria-modal="true">${html}</div>`;
  d.addEventListener('click',e=>{if(e.target===d)d.remove();});document.body.appendChild(d);bind&&bind(d);return d;}

function lessonSheet(id){
  if(id==='aB'){const open=bossOpen();
    sheet(`<h3>${esc(U1.boss.title)}</h3><p>${open?'Follow-up chains like a real interviewer: answer out loud, then grade yourself against the key points. Level '+lv('aB')+' of 5.':'Finish every lesson in this unit at least once to unlock the boss.'}</p>${open?'<button class="btn" id="go">Start boss</button>':''}<button class="btn alt" id="cl">Close</button>`,
      d=>{d.querySelector('#cl').onclick=()=>d.remove();const g=d.querySelector('#go');if(g)g.onclick=()=>{d.remove();startBoss();};});return;}
  const i=U1.lessons.findIndex(l=>l.id===id),l=U1.lessons[i],open=unlocked(i);
  sheet(`<h3>${esc(l.title)}</h3><p>${open?`Level ${lv(id)} of 5. ${lv(id)?'Each replay mixes in fresh numbers.':'Starts with short concept cards, then practice.'}`:'Finish the previous lesson to unlock this one.'}</p>
   ${open?'<button class="btn" id="go">'+(lv(id)?'Practice again':'Start lesson')+'</button><button class="btn alt" id="nt">Read the notes</button>':''}<button class="btn alt" id="cl">Close</button>`,
   d=>{d.querySelector('#cl').onclick=()=>d.remove();const g=d.querySelector('#go');if(g){g.onclick=()=>{d.remove();startLesson(l);};d.querySelector('#nt').onclick=()=>{d.remove();tab='notes';render();const el=document.getElementById('n-'+id);if(el){el.open=true;el.scrollIntoView();}};}});
}

// ---------- practice / notes / me ----------
function rPractice(){
  const due=dueList().length;
  const cards=[
   ['rev','Review','Items you missed or that are due for spaced repetition',due,'var(--red)','↻'],
   ['sprint','Mental math sprint','60 seconds of tax, FCF and multiple math. Best: '+S.best,'','#e08a00','60'],
   ['rapid','Rapid fire','10 mixed questions from every lesson you have unlocked','','var(--slate)','10'],
   ['mock','Mock interview','A random follow-up chain from the boss pool','','#121212','?']];
  view.innerHTML=`<div class="pad"><h2 class="sec-h">Practice</h2><p class="sub">Short sessions for the commute. Everything here keeps your streak alive.</p>`+
   cards.map(c=>`<button class="card" data-p="${c[0]}"><span class="ic" style="background:${c[4]}">${c[5]}</span><div><b>${c[1]}</b><span>${esc(c[2])}</span></div>${c[3]!==''?`<span class="n">${c[3]}</span>`:''}</button>`).join('')+`</div>`;
  view.querySelectorAll('.card').forEach(b=>b.onclick=()=>{const p=b.dataset.p;
    if(p==='rev')startReview();if(p==='sprint')startSprint();if(p==='rapid')startRapid();if(p==='mock')startMock();});
}
function rNotes(){
  view.innerHTML=`<div class="pad"><h2 class="sec-h">Notes</h2><p class="sub">Every concept card in one place. Works offline.</p>`+
   U1.lessons.map(l=>`<details class="note" id="n-${l.id}"><summary>${esc(l.title)}</summary><div class="nc">${l.learn.map(c=>`<h4>${esc(c.h)}</h4><p>${c.b}</p>`).join('')}</div></details>`).join('')+`</div>`;
}
function rMe(){
  const done=U1.lessons.filter(l=>lv(l.id)>=1).length,acc=S.answered?Math.round(S.correct/S.answered*100):0;
  view.innerHTML=`<div class="pad"><h2 class="sec-h">Your progress</h2><p class="sub">Saved on this phone.</p>
  <div class="stats"><div class="stat"><b>${S.xp}</b><span>Total XP</span></div><div class="stat"><b>${streak()}</b><span>Day streak</span></div>
  <div class="stat"><b>${done}/${U1.lessons.length}</b><span>Unit 1 lessons done</span></div><div class="stat"><b>${acc}%</b><span>Accuracy (${S.answered} answered)</span></div></div>
  <b>Daily goal</b><div class="seg">${[20,50,100].map(g=>`<button data-g="${g}" aria-pressed="${S.goal===g}">${g} XP</button>`).join('')}</div>
  <b>Back up your progress</b><p class="sub" style="margin:4px 0 8px">Copy this code somewhere safe. Paste it back to restore on a new phone.</p>
  <textarea id="bk" readonly>${esc(btoa(unescape(encodeURIComponent(JSON.stringify(S)))))}</textarea>
  <div class="seg"><button id="cp">Copy</button><button id="im">Restore</button><button id="rs">Reset</button></div></div>`;
  view.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{S.goal=+b.dataset.g;save();rMe();});
  view.querySelector('#cp').onclick=async e=>{try{await navigator.clipboard.writeText(document.getElementById('bk').value);e.target.textContent='Copied';}catch(_){document.getElementById('bk').select();e.target.textContent='Select + copy';}};
  view.querySelector('#im').onclick=()=>sheet(`<h3>Restore progress</h3><p>Paste your backup code. This replaces current progress.</p><textarea id="ri"></textarea><div style="height:12px"></div><button class="btn" id="ok">Restore</button><button class="btn alt" id="cl">Cancel</button>`,
    d=>{d.querySelector('#cl').onclick=()=>d.remove();d.querySelector('#ok').onclick=()=>{try{S=Object.assign(fresh(),JSON.parse(decodeURIComponent(escape(atob(d.querySelector('#ri').value.trim())))));save();d.remove();render();}catch(e){d.querySelector('p').textContent='That code did not work. Check you copied all of it.';}};});
  view.querySelector('#rs').onclick=()=>sheet(`<h3>Reset everything?</h3><p>XP, streak, levels and reviews will be wiped. This cannot be undone.</p><button class="btn no" id="ok">Reset</button><button class="btn alt" id="cl">Cancel</button>`,
    d=>{d.querySelector('#cl').onclick=()=>d.remove();d.querySelector('#ok').onclick=()=>{S=fresh();save();d.remove();render();};});
}

// ---------- building queues ----------
function mk(x){ // x: static item, or {spec}
  if(x.spec){const it=EN.gen(x.spec);it.spec=x.spec;return it;}
  return x;}
function lessonQueue(l,withLearn){
  let ex=[...(l.items||[]).map(mk),...(l.gens||[]).map(s=>mk({spec:s}))];
  ex=shuffle(ex).slice(0,12);
  return [...(withLearn?l.learn.map(c=>({t:'learn',c})):[]),...ex];
}
function startLesson(l){run(lessonQueue(l,lv(l.id)===0),{title:l.title,onDone:r=>{if(r.acc>=0.5){S.lv[l.id]=Math.min(5,lv(l.id)+1);save();}}});}
function startBoss(){const ch=shuffle(U1.boss.chains).slice(0,2);const g=shuffle(U1.boss.gens).map(s=>mk({spec:s}));
  run([{t:'chain',id:ch[0].id,chain:ch[0]},...g.slice(0,3),{t:'chain',id:ch[1].id,chain:ch[1]},...g.slice(3)],{title:'Boss',onDone:r=>{if(r.acc>=0.6){S.lv.aB=Math.min(5,lv('aB')+1);save();}}});}
function startMock(){const c=pick(U1.boss.chains);run([{t:'chain',id:c.id,chain:c}],{title:'Mock interview'});}
function poolUnlocked(){const out=[];U1.lessons.forEach((l,i)=>{if(!unlocked(i))return;(l.items||[]).forEach(it=>out.push(it));(l.gens||[]).forEach(s=>out.push({spec:s}));});return out;}
function startRapid(){run(shuffle(poolUnlocked()).slice(0,10).map(mk),{title:'Rapid fire'});}
function startReview(){let d=dueList();if(!d.length){sheet(`<h3>Nothing due</h3><p>You are all caught up. Here is a rapid-fire set instead.</p><button class="btn" id="go">Start rapid fire</button><button class="btn alt" id="cl">Close</button>`,x=>{x.querySelector('#cl').onclick=()=>x.remove();x.querySelector('#go').onclick=()=>{x.remove();startRapid();};});return;}
  const q=shuffle(d).slice(0,12).map(x=>x.spec?mk({spec:x.spec}):STATIC[x.id]).filter(Boolean);run(q,{title:'Review'});}

// ---------- session runner ----------
const KIND={mcq:'Concept check',dir:'Which way does it move?',order:'Build the answer',error:'Spot the error',num:'Number drill',walk:'3-statement walkthrough',learn:'Learn',chain:'Mock interview'};
let ses=null;
function run(queue,opts){
  if(!queue.length)return;
  ses={q:queue,i:0,total:queue.filter(x=>x.t!=='learn').length,done:0,ok:0,xp:0,retried:new Set(),opts};
  const el=document.createElement('div');el.className='ses';el.innerHTML=`<div class="bar"><button class="x" aria-label="Quit"><svg width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path d="M5 5l14 14M19 5 5 19"/></svg></button><div class="prog"><i style="width:0"></i></div></div><div class="body"></div><div class="foot"><div></div></div>`;
  document.body.appendChild(el);ses.el=el;document.body.style.overflow='hidden';
  el.querySelector('.x').onclick=()=>{if(ses.done===0)return close();sheet(`<h3>Quit this session?</h3><p>XP you earned so far is kept. Lesson progress is not.</p><button class="btn no" id="ok">Quit</button><button class="btn alt" id="cl">Keep going</button>`,d=>{d.querySelector('#cl').onclick=()=>d.remove();d.querySelector('#ok').onclick=()=>{d.remove();close();};});};
  step();
}
function close(){if(ses&&ses.timer)clearInterval(ses.timer);ses.el.remove();ses=null;document.body.style.overflow='';render();}
function setProg(){ses.el.querySelector('.prog i').style.width=(ses.total?ses.done/ses.total*100:0)+'%';}
function foot(html,cls=''){const f=ses.el.querySelector('.foot');f.className='foot '+cls;f.firstElementChild.innerHTML=html;return f;}
function step(){
  setProg();
  if(ses.i>=ses.q.length)return finish();
  const it=ses.q[ses.i];const body=ses.el.querySelector('.body');body.scrollTop=0;
  body.innerHTML=`<div class="kind">${KIND[it.t]||''}</div>`;
  R[it.t](it,body);
}
function next(){ses.i++;step();}
function verdict(it,ok,html,partial){
  if(it.t!=='learn'){ses.done=Math.min(ses.total,ses.done+(ses.retried.has(it)?0:1));
    const first=!ses.retried.has(it);
    if(ok){ses.ok+=first?1:0;const x=partial!=null?Math.round(10*partial):(first?10:5);ses.xp+=x;addXP(x);}
    grade(it.id,it.spec,ok);
    if(!ok&&first&&it.t!=='chain'){const again=it.spec?mk({spec:it.spec}):it;ses.retried.add(again);ses.q.push(again);ses.total+=0;}
  }
  setProg();
  const f=foot(`<div class="fb"><h3>${ok?pick(['Nice work.','Correct.','Exactly right.','Spot on.']):'Not quite.'}</h3>${html||''}</div><button class="btn ${ok?'ok':'no'}" id="nx">Continue</button>`,ok?'ok':'bad');
  f.querySelector('#nx').onclick=next;
}
function checkBtn(enabled,fn,label='Check'){const f=foot(`<button class="btn" id="ck" ${enabled?'':'disabled'}>${label}</button><div class="kbd">Enter to continue &middot; 1 to 9 to pick &middot; Esc to quit</div>`);f.querySelector('#ck').onclick=fn;return f.querySelector('#ck');}

const R={};
R.learn=(it,b)=>{b.innerHTML+=`<div class="learn"><h2>${esc(it.c.h)}</h2><p>${it.c.b}</p></div>`;checkBtn(true,next,'Got it');};
R.mcq=(it,b)=>{
  const order=shuffle(it.opts.map((o,i)=>i));let sel=-1;
  b.innerHTML+=`<p class="q">${esc(it.q)}</p>`+order.map(i=>`<button class="opt" data-i="${i}" aria-pressed="false">${esc(it.opts[i])}</button>`).join('');
  const ck=checkBtn(false,()=>{const ok=sel===it.a;b.querySelectorAll('.opt').forEach(o=>{o.disabled=true;const i=+o.dataset.i;if(i===it.a)o.classList.add('ok');else if(i===sel)o.classList.add('bad');});verdict(it,ok,`<p>${esc(it.why)}</p>`);});
  b.querySelectorAll('.opt').forEach(o=>o.onclick=()=>{sel=+o.dataset.i;b.querySelectorAll('.opt').forEach(x=>x.setAttribute('aria-pressed',x===o));ck.disabled=false;});
};
R.dir=(it,b)=>{
  const ans=it.rows.map(()=>null);const L={up:'Up',down:'Down',same:'Same'};
  b.innerHTML+=`<p class="q">${esc(it.q)}</p>`+it.rows.map((r,i)=>`<div class="drow" data-r="${i}"><b>${esc(r[0])}</b><div class="tri">${['up','down','same'].map(v=>`<button data-v="${v}" aria-pressed="false">${L[v]}</button>`).join('')}</div></div>`).join('');
  const ck=checkBtn(false,()=>{let ok=true;b.querySelectorAll('.drow').forEach((row,i)=>{const good=ans[i]===it.rows[i][1];ok=ok&&good;row.classList.add(good?'ok':'bad');row.querySelectorAll('button').forEach(x=>x.disabled=true);});
    verdict(it,ok,`<p>${it.rows.map(r=>`${esc(r[0])}: <b>${L[r[1]]}</b>`).join(' &middot; ')}</p><p>${esc(it.why)}</p>`);});
  b.querySelectorAll('.drow').forEach((row,i)=>row.querySelectorAll('button').forEach(x=>x.onclick=()=>{ans[i]=x.dataset.v;row.querySelectorAll('button').forEach(y=>y.setAttribute('aria-pressed',y===x));ck.disabled=ans.includes(null);}));
};
R.order=(it,b)=>{
  const bank=shuffle(it.steps.map((s,i)=>i));const picked=[];
  b.innerHTML+=`<p class="q">${esc(it.q)}</p><p class="hint">Tap the steps in order. Tap a placed step to remove it.</p><div class="ans"></div><div class="bank"></div>`;
  let ck;
  const draw=()=>{b.querySelector('.ans').innerHTML=picked.map((i,k)=>`<button class="chipq" data-i="${i}"><em>${k+1}</em>${esc(it.steps[i])}</button>`).join('');
    b.querySelector('.bank').innerHTML=bank.filter(i=>!picked.includes(i)).map(i=>`<button class="chipq" data-i="${i}">${esc(it.steps[i])}</button>`).join('');
    b.querySelectorAll('.ans .chipq').forEach(x=>x.onclick=()=>{picked.splice(picked.indexOf(+x.dataset.i),1);draw();});
    b.querySelectorAll('.bank .chipq').forEach(x=>x.onclick=()=>{picked.push(+x.dataset.i);draw();});
    if(ck)ck.disabled=picked.length!==it.steps.length;};
  ck=checkBtn(false,()=>{const ok=picked.every((v,k)=>v===k);b.querySelectorAll('.chipq').forEach(x=>x.disabled=true);
    verdict(it,ok,ok?`<p>${esc(it.why)}</p>`:`<p><b>Correct order:</b></p><ol style="margin:0 0 6px;padding-left:20px">${it.steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol><p>${esc(it.why)}</p>`);});
  draw();
};
R.error=(it,b)=>{
  let sel=-1;
  b.innerHTML+=`<p class="q">${esc(it.q)}</p>`+it.lines.map((l,i)=>`<button class="opt" data-i="${i}" aria-pressed="false">${esc(l)}</button>`).join('');
  const ck=checkBtn(false,()=>{const ok=sel===it.bad;b.querySelectorAll('.opt').forEach(o=>{o.disabled=true;const i=+o.dataset.i;if(i===it.bad)o.classList.add(ok?'ok':'bad');});verdict(it,ok,`<p>${esc(it.why)}</p>`);});
  b.querySelectorAll('.opt').forEach(o=>o.onclick=()=>{sel=+o.dataset.i;b.querySelectorAll('.opt').forEach(x=>x.setAttribute('aria-pressed',x===o));ck.disabled=false;});
};
function numField(lbl,key,unit,zero){
  return `<div class="fld" data-k="${key}"><label for="f-${key}">${esc(lbl)}</label><div class="numin"><button type="button" class="sg" aria-label="Toggle sign">+</button>${unit==='%'?'':'<span>$</span>'}<input id="f-${key}" inputmode="decimal" autocomplete="off" placeholder="0">${unit==='%'?'<span style="padding-right:12px">%</span>':''}</div>${zero?'<button type="button" class="zero" aria-pressed="false">No change</button>':''}</div>`;
}
function readField(f){const inp=f.querySelector('input'),z=f.querySelector('.zero');if(z&&z.getAttribute('aria-pressed')==='true')return 0;
  const v=parseFloat(inp.value.replace(/[$,\s]/g,''));if(isNaN(v))return null;return f.querySelector('.sg').textContent==='−'?-Math.abs(v):Math.abs(v)*(inp.value.trim().startsWith('-')?-1:1);}
function bindFields(b,onChange){b.querySelectorAll('.fld').forEach(f=>{const sg=f.querySelector('.sg'),inp=f.querySelector('input'),z=f.querySelector('.zero');
  sg.onclick=()=>{sg.textContent=sg.textContent==='+'?'−':'+';onChange();};
  inp.oninput=()=>{if(z)z.setAttribute('aria-pressed','false');onChange();};
  if(z)z.onclick=()=>{const on=z.getAttribute('aria-pressed')!=='true';z.setAttribute('aria-pressed',on);if(on)inp.value='';onChange();};});}
R.num=(it,b)=>{
  b.innerHTML+=`<p class="q">${esc(it.q)}</p>`+numField('Your answer','x',it.unit,false)+`<p class="hint">Use the +/− button for negatives.</p>`;
  const f=b.querySelector('.fld');
  const ck=checkBtn(false,()=>{const v=readField(f);const ok=Math.abs(v-it.a)<=(it.tol||0.01);f.classList.add(ok?'ok':'bad');f.querySelectorAll('input,button').forEach(x=>x.disabled=true);
    verdict(it,ok,`<p>Answer: <b>${it.unit==='%'?it.a+'%':(it.a<0?'-':'')+EN.$(it.a)}</b></p><p>${esc(it.why)}</p>`);});
  bindFields(b,()=>{ck.disabled=readField(f)==null;});
};
R.walk=(it,b)=>{
  const e=it.e;
  b.innerHTML+=`<p class="q">${esc(it.q)}</p><p class="hint">Enter how each line changes. Tap +/− for direction, or "No change".</p>`+it.fields.map(([l,k])=>numField(l,k,'',true)).join('');
  const fs=[...b.querySelectorAll('.fld')];
  const ck=checkBtn(false,()=>{let ok=true;const got=[];fs.forEach((f,i)=>{const k=it.fields[i][1];const v=readField(f);const good=Math.abs(v-e[k])<0.011;ok=ok&&good;got.push(good);f.classList.add(good?'ok':'bad');f.querySelectorAll('input,button').forEach(x=>x.disabled=true);});
    const sv=x=>Math.abs(x)<0.005?'no change':(x>0?'+':'-')+EN.$(x);
    verdict(it,ok,`<p>${it.fields.map(([l,k],i)=>`${l}: <b>${sv(e[k])}</b>${got[i]?'':' ✗'}`).join(' &middot; ')}</p><div class="walk"><div><b>IS</b> ${esc(e.is)}</div><div><b>CFS</b> ${esc(e.cfs)}</div><div><b>BS</b> ${esc(e.bs)}</div><div><b>Intuition</b> ${esc(e.why)}</div></div>`);});
  bindFields(b,()=>{ck.disabled=fs.some(f=>readField(f)==null);});
};
R.chain=(it,b)=>{
  const ch=it.chain;let k=0,hit=0,tot=0;
  const show=()=>{const s=ch.steps[k];
    b.innerHTML=`<div class="kind">Mock interview &middot; ${esc(ch.title)} &middot; ${k+1} of ${ch.steps.length}</div><p class="q">${esc(s.q)}</p><div class="say">Answer out loud as if you are in the room. Then reveal the key points.</div>`;
    checkBtn(true,()=>{b.querySelector('.say').outerHTML=`<p class="hint" style="margin:0 0 10px">Tick every point you actually said.</p><div class="pts">${s.pts.map((p,i)=>`<label><input type="checkbox" data-i="${i}">${esc(p)}</label>`).join('')}</div>`;
      checkBtn(true,()=>{const n=b.querySelectorAll('.pts input:checked').length;hit+=n;tot+=s.pts.length;k++;
        if(k<ch.steps.length){foot(`<div class="fb"><h3>${n===s.pts.length?'Full marks.':n?'Good, keep going.':'Review this one.'}</h3><p>The interviewer follows up...</p></div><button class="btn" id="nx">Next question</button>`).querySelector('#nx').onclick=show;}
        else{const frac=hit/tot;verdict(it,frac>=0.67,`<p>You covered ${hit} of ${tot} key points.</p>`,frac);} },'Done grading');},'Reveal key points');};
  show();
};

function finish(){
  if(ses.timer)clearInterval(ses.timer);
  const acc=ses.total?ses.ok/ses.total:1;const r={acc};ses.opts.onDone&&ses.opts.onDone(r);
  if(acc===1&&ses.total>=5){ses.xp+=5;addXP(5);}
  const body=ses.el.querySelector('.body');ses.el.querySelector('.prog i').style.width='100%';
  body.innerHTML=`<div class="done"><svg class="badge" viewBox="0 0 110 110"><circle cx="55" cy="55" r="50" fill="${acc>=0.5?'#ffb400':'var(--lock)'}"/><circle cx="55" cy="55" r="38" fill="none" stroke="#fff" stroke-width="4" opacity=".6"/><path d="M36 57l13 13 26-28" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg>
  <h2>${acc===1?'Flawless.':acc>=0.8?'Lesson complete.':acc>=0.5?'Done. Solid progress.':'Session done.'}</h2><p class="sub">${ses.opts.title}${acc<0.5?' &middot; score 50% or more on first tries to level up':''}</p>
  <div class="big"><div><b>${ses.xp}</b><span>XP</span></div><div><b>${Math.round(acc*100)}%</b><span>First-try accuracy</span></div><div><b>${streak()}</b><span>Day streak</span></div></div></div>`;
  foot(`<button class="btn" id="nx">Continue</button>`).querySelector('#nx').onclick=close;
}

// ---------- mental math sprint ----------
function startSprint(){
  ses={q:[],i:0,total:0,done:0,ok:0,xp:0,retried:new Set(),opts:{title:'Sprint'}};
  const el=document.createElement('div');el.className='ses';el.innerHTML=`<div class="bar"><button class="x" aria-label="Quit"><svg width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path d="M5 5l14 14M19 5 5 19"/></svg></button><div class="prog"><i style="width:100%"></i></div><span class="timer">60</span></div><div class="body"></div><div class="foot"><div></div></div>`;
  document.body.appendChild(el);ses.el=el;document.body.style.overflow='hidden';el.querySelector('.x').onclick=close;
  const body=el.querySelector('.body');let left=60,score=0,n=0;const end=Date.now()+60000;
  foot(`<p class="hint" style="margin:0;text-align:center">Score: <b id="sc">0</b></p>`);
  const ask=()=>{const s=EN.sprint();body.innerHTML=`<div class="kind">Mental math sprint</div><p class="q">${esc(s.q)}</p>`+s.opts.map((o,i)=>`<button class="opt" data-i="${i}">${esc(o)}</button>`).join('');
    body.querySelectorAll('.opt').forEach(o=>o.onclick=()=>{const ok=+o.dataset.i===s.a;n++;if(ok)score++;o.classList.add(ok?'ok':'bad');
      if(!ok)body.querySelector(`.opt[data-i="${s.a}"]`).classList.add('ok');document.getElementById('sc').textContent=score;body.querySelectorAll('.opt').forEach(x=>x.disabled=true);setTimeout(()=>{if(ses)ask();},ok?250:900);});};
  ask();
  ses.timer=setInterval(()=>{left=Math.max(0,Math.ceil((end-Date.now())/1000));el.querySelector('.timer').textContent=left;el.querySelector('.prog i').style.width=(left/60*100)+'%';
    if(left<=0){clearInterval(ses.timer);ses.timer=null;const xp=score*2;addXP(xp);const best=score>S.best;if(best){S.best=score;save();}
      body.innerHTML=`<div class="done"><h2>${score} correct</h2><p class="sub">${n} answered${best?' &middot; new personal best':' &middot; best '+S.best}</p><div class="big"><div><b>${xp}</b><span>XP</span></div><div><b>${n?Math.round(score/n*100):0}%</b><span>Accuracy</span></div><div><b>${streak()}</b><span>Day streak</span></div></div></div>`;
      foot(`<button class="btn" id="nx">Continue</button>`).querySelector('#nx').onclick=close;}},250);
}

render();

// ---------- offline install + keyboard ----------
if('serviceWorker' in navigator && location.protocol.startsWith('http')){
  window.addEventListener('load',()=>{navigator.serviceWorker.register('sw.js').catch(()=>{});});
  try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist();}catch(e){}
}
document.addEventListener('keydown',e=>{
  if(e.target.tagName==='TEXTAREA'||e.metaKey||e.ctrlKey||e.altKey)return;
  const top=document.querySelector('.scrim .sheet');
  if(e.key==='Escape'){if(top){top.parentNode.remove();return;}const x=document.querySelector('.ses .x');if(x)x.click();return;}
  const s=document.querySelector('.ses');if(!s||top)return;
  if(e.key==='Enter'){const b=s.querySelector('.foot .btn:not([disabled])');if(b){e.preventDefault();b.click();}return;}
  if(e.target.tagName==='INPUT')return;
  if(/^[1-9]$/.test(e.key)){const opts=[...s.querySelectorAll('.body .opt:not([disabled]), .body .bank .chipq')];const o=opts[+e.key-1];if(o){e.preventDefault();o.click();}}
});
}
