// Start menu + built-in apps for the Calcerium desktop.
// Needs window.desk.openWin(id) from the page, and the app windows in the HTML.
{
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const px=(fill,paths)=>`<svg class="ico" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">${paths}</svg>`;
const ICON={
  sweep:px(0,'<path fill="#cbc4c2" d="M1 1h14v14H1z"/><path fill="#000" d="M7 3h2v1H7zM5 4h6v1H5zM4 5h8v6H4zM5 11h6v1H5zM7 12h2v1H7zM3 7h1v2H3zM12 7h1v2h-1zM7 2h2v1H7zM7 13h2v1H7z"/><path fill="#fff" d="M6 6h2v2H6z"/><path fill="#ec6a6a" d="M1 1h14v1H1z"/>'),
  doodle:px(0,'<path fill="#efe6d2" d="M2 4h9l3 3v5l-3 2H4L2 12z"/><path fill="#000" d="M2 3h9v1H2zM1 4h1v8H1zM11 4h1v1h-1zM12 5h1v1h-1zM13 6h1v6h-1zM2 12h1v1H2zM3 13h8v1H3zM11 12h1v1h-1z"/><path fill="#ec6a6a" d="M4 6h2v2H4z"/><path fill="#f7b733" d="M7 6h2v2H7z"/><path fill="#57c4c7" d="M4 9h2v2H4z"/><path fill="#7a1f2b" d="M8 9h3v2H8z"/>'),
  tunes:px(0,'<path fill="#000" d="M6 2h8v2H6zM6 4h1v8H6zM13 4h1v6h-1zM3 11h4v3H3zM10 9h4v3h-4z"/><path fill="#ec6a6a" d="M4 12h2v1H4zM11 10h2v1h-2z"/>'),
  bin:px(0,'<path fill="#cbc4c2" d="M2 4h12v2H2z"/><path fill="#fff" d="M3 4h10v1H3z"/><path fill="#a9a2a0" d="M4 7h8v7H4z"/><path fill="#e2dcda" d="M4 7h2v7H4z"/><path fill="#6b6463" d="M7 8h1v5H7zM10 8h1v5h-1z"/><path fill="#000" d="M6 1h4v1H6zM5 2h1v1H5zM10 2h1v1h-1zM2 3h12v1H2zM1 4h1v2H1zM14 4h1v2h-1zM2 6h12v1H2zM3 7h1v7H3zM12 7h1v7h-1zM4 14h8v1H4z"/>'),
  power:px(0,'<path fill="#7a1f2b" d="M7 1h2v7H7z"/><path fill="#7a1f2b" d="M4 4h2v1H4zM3 5h1v6H3zM4 11h1v1H4zM5 12h6v1H5zM11 11h1v1h-1zM12 5h1v6h-1zM10 4h2v1h-2z"/>'),
  folder:px(0,'<path fill="#f7b733" d="M1 3h5l1 1h8v10H1z"/><path fill="#000" d="M1 3h5v1H1zM6 3h1v1H6zM7 4h8v1H7zM0 4h1v10H0zM15 4h1v10h-1zM1 14h14v1H1z"/>'),
  exe:px(0,'<path fill="#cbc4c2" d="M1 2h14v12H1z"/><path fill="#ec6a6a" d="M2 3h12v2H2z"/><path fill="#fff" d="M2 6h12v7H2z"/><path fill="#000" d="M1 2h14v1H1zM0 3h1v11H0zM15 3h1v11h-1zM1 14h14v1H1z"/>')
};
window.APP_ICONS=ICON;
const open=id=>window.desk&&window.desk.openWin(id);

/* ---------------- Start menu ---------------- */
const menu=document.createElement('div');
menu.id='smenu';menu.className='bevel';menu.setAttribute('role','menu');
menu.innerHTML=`<div class="side"><b>Calcerium</b></div><ul>
<li><button data-app="w-sweep">${ICON.sweep}Sweeper</button></li>
<li><button data-app="w-doodle">${ICON.doodle}Doodle</button></li>
<li><hr></li>
<li><button data-app="w-main">${ICON.exe}calcerium.exe</button></li>
<li><button data-app="w-bin">${ICON.bin}Recycle Bin</button></li>
<li><hr></li>
<li><button data-bye>${ICON.power}Shut Down…</button></li></ul>`;
document.body.appendChild(menu);
const bye=document.createElement('div');bye.id='bye';
bye.innerHTML='It is now safe to close this tab.<br><br><small style="font-size:20px;color:#a56b25">(or tap anywhere to change your mind)</small>';
document.body.appendChild(bye);
const startBtn=$('start');
startBtn.onclick=e=>{e.stopPropagation();menu.classList.toggle('open')};
menu.addEventListener('click',e=>{
  const a=e.target.closest('[data-app]');if(a){menu.classList.remove('open');open(a.dataset.app);if(a.dataset.app==='w-sweep')sweep.ensure();return}
  if(e.target.closest('[data-bye]')){menu.classList.remove('open');bye.classList.add('open');tunes.stop()}
});
document.addEventListener('pointerdown',e=>{if(!e.target.closest('#smenu')&&!e.target.closest('#start'))menu.classList.remove('open')});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu.classList.remove('open')});
bye.onclick=()=>bye.classList.remove('open');

/* ---------------- Sweeper ---------------- */
const sweep=(()=>{
  const N=9,M=10,root=$('sw');if(!root)return{ensure(){}};
  root.innerHTML=`<div class="sw-top sunk"><div class="sw-led" id="sw-left">010</div><button class="sw-face bevel" id="sw-face" aria-label="New game"><svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true" style="width:100%;height:100%;display:block"><path fill="#000" d="M7 2h2v1H7zM5 3h6v1H5zM4 4h8v8H4zM5 12h6v1H5zM7 13h2v1H7zM2 7h2v2H2zM12 7h2v2h-2zM3 3h1v1H3zM12 3h1v1h-1zM3 12h1v1H3zM12 12h1v1h-1z"/><path fill="#fff" d="M6 5h2v2H6z"/></svg></button><div class="sw-led" id="sw-time">000</div></div>
  <div class="sw-grid sunk" id="sw-grid"></div>
  <div class="sw-mode"><button class="btn bevel" id="sw-flag">Flag: off</button><span>or long-press / right-click</span></div>`;
  let cells,started,over,flagMode=false,t0=0,tick=null,built=false;
  const grid=$('sw-grid');
  const pad=n=>String(Math.max(0,Math.min(999,n))).padStart(3,'0');
  function face(s){const f=$('sw-face');f.style.background=s==='lose'?'#ff2a3d':s==='win'?'#f7b733':'';f.setAttribute('aria-label',s==='lose'?'Boom! New game':s==='win'?'You won! New game':'New game')}
  function reset(){
    cells=Array.from({length:N*N},()=>({m:false,o:false,f:false,n:0}));started=false;over=false;clearInterval(tick);
    $('sw-time').textContent='000';$('sw-left').textContent=pad(M);face('ok');
    grid.innerHTML=cells.map((_,i)=>`<button class="bevel" data-i="${i}" aria-label="cell"></button>`).join('');built=true;
  }
  const nb=i=>{const r=Math.floor(i/N),c=i%N,o=[];for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++){if(!dr&&!dc)continue;const R=r+dr,C=c+dc;if(R>=0&&R<N&&C>=0&&C<N)o.push(R*N+C)}return o};
  function plant(safe){
    const ban=new Set([safe,...nb(safe)]);let k=0;
    while(k<M){const i=Math.floor(Math.random()*N*N);if(ban.has(i)||cells[i].m)continue;cells[i].m=true;k++}
    cells.forEach((c,i)=>c.n=nb(i).filter(j=>cells[j].m).length);
    started=true;t0=Date.now();tick=setInterval(()=>$('sw-time').textContent=pad(Math.floor((Date.now()-t0)/1000)),500);
  }
  function draw(i){
    const c=cells[i],b=grid.children[i];
    b.className=c.o?'open'+(c.m?' boom':''):'bevel';
    b.innerHTML=c.o?(c.m?'✱':(c.n?`<span class="n${c.n}">${c.n}</span>`:'')):(c.f?'<span style="color:#c81e1e">⚑</span>':'');
  }
  function reveal(i){
    const st=[i];
    while(st.length){const j=st.pop(),c=cells[j];if(c.o||c.f)continue;c.o=true;draw(j);if(!c.m&&!c.n)nb(j).forEach(k=>{if(!cells[k].o)st.push(k)})}
  }
  function left(){$('sw-left').textContent=pad(M-cells.filter(c=>c.f).length)}
  function act(i,flag){
    if(over)return;const c=cells[i];
    if(flag){if(c.o)return;c.f=!c.f;draw(i);left();return}
    if(c.f)return;
    if(!started)plant(i);
    if(c.o&&c.n){ // chord: open neighbours when flags match
      const ns=nb(i);if(ns.filter(j=>cells[j].f).length===c.n)ns.forEach(j=>{if(!cells[j].f&&!cells[j].o){if(cells[j].m)lose(j);else reveal(j)}});
    }else if(c.m){lose(i);return}else reveal(i);
    if(!over&&cells.every(c=>c.m||c.o)){over=true;clearInterval(tick);face('win');cells.forEach((c,j)=>{if(c.m&&!c.f){c.f=true;draw(j)}});left()}
  }
  function lose(i){over=true;clearInterval(tick);face('lose');cells.forEach((c,j)=>{if(c.m){c.o=true;draw(j)}});grid.children[i].classList.add('boom')}
  let lp=null,lpFired=false;
  grid.addEventListener('pointerdown',e=>{const b=e.target.closest('button');if(!b)return;lpFired=false;if(e.pointerType!=='mouse'){lp=setTimeout(()=>{lpFired=true;act(+b.dataset.i,true);try{navigator.vibrate&&navigator.vibrate(20)}catch(_){}} ,450)}});
  ['pointerup','pointercancel','pointerleave'].forEach(ev=>grid.addEventListener(ev,()=>clearTimeout(lp)));
  grid.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||lpFired)return;act(+b.dataset.i,flagMode)});
  grid.addEventListener('contextmenu',e=>{const b=e.target.closest('button');if(!b)return;e.preventDefault();act(+b.dataset.i,true)});
  $('sw-face').onclick=reset;
  $('sw-flag').onclick=()=>{flagMode=!flagMode;$('sw-flag').textContent='Flag: '+(flagMode?'on':'off');$('sw-flag').classList.toggle('on',flagMode)};
  return{ensure(){if(!built)reset()}};
})();
sweep.ensure();

/* ---------------- Doodle ---------------- */
(()=>{
  const root=$('dd');if(!root)return;
  const COLS=['#0b0b0b','#ffffff','#8a8a8e','#ec6a6a','#7a1f2b','#f7b733','#57c4c7','#efe6d2','#15803d','#1a4fd1'];
  root.innerHTML=`<div class="dd-tools">${COLS.map((c,i)=>`<button class="dd-sw${i?'':' on'}" style="background:${c}" data-c="${c}" aria-label="colour ${c}"></button>`).join('')}</div>
  <div class="dd-tools"><button class="btn bevel" data-s="3">S</button><button class="btn bevel on" data-s="8">M</button><button class="btn bevel" data-s="18">L</button><button class="btn bevel" id="dd-er">Eraser</button><button class="btn bevel" id="dd-undo">Undo</button><button class="btn bevel" id="dd-clr">Clear</button><button class="btn bevel" id="dd-save">Save</button></div>
  <canvas class="dd-canvas sunk" id="dd-cv" width="800" height="600"></canvas>`;
  const cv=$('dd-cv'),ctx=cv.getContext('2d');let col=COLS[0],size=8,er=false,drawing=false,last=null;const hist=[];
  ctx.fillStyle='#fff';ctx.fillRect(0,0,800,600);ctx.lineCap='round';ctx.lineJoin='round';
  const pos=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*800/r.width,(e.clientY-r.top)*600/r.height]};
  function seg(a,b){ctx.strokeStyle=er?'#fff':col;ctx.lineWidth=size*(er?2:1);ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke()}
  cv.addEventListener('pointerdown',e=>{e.preventDefault();cv.setPointerCapture(e.pointerId);hist.push(ctx.getImageData(0,0,800,600));if(hist.length>20)hist.shift();drawing=true;last=pos(e);seg(last,[last[0]+.1,last[1]+.1])});
  cv.addEventListener('pointermove',e=>{if(!drawing)return;const evs=e.getCoalescedEvents?e.getCoalescedEvents():[e];for(const ev of evs){const p=pos(ev);seg(last,p);last=p}});
  ['pointerup','pointercancel'].forEach(ev=>cv.addEventListener(ev,()=>drawing=false));
  root.addEventListener('click',e=>{
    const s=e.target.closest('[data-c]');if(s){col=s.dataset.c;er=false;$('dd-er').classList.remove('on');root.querySelectorAll('.dd-sw').forEach(x=>x.classList.toggle('on',x===s));return}
    const z=e.target.closest('[data-s]');if(z){size=+z.dataset.s;root.querySelectorAll('[data-s]').forEach(x=>x.classList.toggle('on',x===z))}
  });
  $('dd-er').onclick=()=>{er=!er;$('dd-er').classList.toggle('on',er)};
  $('dd-undo').onclick=()=>{const h=hist.pop();if(h)ctx.putImageData(h,0,0)};
  $('dd-clr').onclick=()=>{hist.push(ctx.getImageData(0,0,800,600));ctx.fillStyle='#fff';ctx.fillRect(0,0,800,600)};
  $('dd-save').onclick=()=>{const a=document.createElement('a');a.href=cv.toDataURL('image/png');a.download='doodle.png';document.body.appendChild(a);a.click();a.remove()};
})();

/* ---------------- Tunes: original chiptune loops made in WebAudio ---------------- */
const tunes=(()=>{
  const root=$('tn');if(!root)return{stop(){}};
  const mtof=m=>440*Math.pow(2,(m-69)/12);
  const MIN=[0,3,7],MAJ=[0,4,7];
  // each track: chord progression (root midi + chord), lead style, drums, swing
  const TRACKS=[
    {name:'Element 252',bpm:128,prog:[[57,MIN],[53,MAJ],[60,MAJ],[55,MAJ]],lead:'arp',drums:'k.h.s.h.k.k.s.h.',swing:0},
    {name:'Ragoon Shuffle',bpm:104,prog:[[50,MIN],[55,MAJ],[50,MIN],[57,MIN]],lead:'walk',drums:'k..hs.h.k.h.s..h',swing:.18,seed:252},
    {name:'Plastics Forever',bpm:146,prog:[[52,MIN],[48,MAJ],[55,MAJ],[50,MAJ]],lead:'stab',drums:'k.h.s.hkk.h.s.h.',swing:0,seed:98}
  ];
  function rng(seed){let s=seed>>>0;return()=>((s=(s*1664525+1013904223)>>>0)/4294967296)}
  function build(t){ // -> arrays of 64 steps (4 bars x 16)
    const lead=[],bass=[],r=rng(t.seed||1);let walk=0;
    t.prog.forEach(([root,ch])=>{
      const tones=ch.map(x=>root+12+x).concat([root+24]);
      for(let s=0;s<16;s++){
        bass.push(s%4===0||s%4===2&&s>7?root-12:null);
        if(t.lead==='arp'){const seq=[0,1,2,3,2,1,0,1];lead.push(s%2===0?tones[seq[(s/2)%8]]:(s%4===3?tones[2]+12:null))}
        else if(t.lead==='walk'){if(s%2){lead.push(null);continue}walk=Math.max(0,Math.min(tones.length-1,walk+Math.floor(r()*3)-1));lead.push(r()<.15?null:tones[walk]+(s===14?2:0))}
        else{lead.push(s%4===2?tones[1]+12:(s%8===0?tones[0]+12:(s===13||s===15?tones[2]+12:null)))}
      }
    });
    return{lead,bass};
  }
  root.innerHTML=`<div class="tn-lcd sunk"><span id="tn-title">tunes.exe ready</span><small id="tn-time">press play · original chiptune loops</small></div>
  <canvas class="tn-vis sunk" id="tn-vis" width="320" height="70"></canvas>
  <div class="tn-ctl"><button class="btn bevel" id="tn-prev" aria-label="Previous">⏮</button><button class="btn bevel" id="tn-play" aria-label="Play">▶</button><button class="btn bevel" id="tn-stop" aria-label="Stop">■</button><button class="btn bevel" id="tn-next" aria-label="Next">⏭</button></div>
  <div class="tn-vol">vol <input type="range" id="tn-vol" min="0" max="1" step="0.01" value="0.5" aria-label="Volume"></div>
  <ul class="tn-list sunk" id="tn-list">${TRACKS.map((t,i)=>`<li><button data-t="${i}"><span>${String(i+1).padStart(2,'0')}. ${esc(t.name)}</span><span>${t.bpm} bpm</span></button></li>`).join('')}</ul>`;
  let ac=null,master,an,noise,cur=0,playing=false,step=0,next=0,timer=null,startAt=0,song=null,raf=0;
  function init(){
    if(ac)return;ac=new (window.AudioContext||window.webkitAudioContext)();
    master=ac.createGain();master.gain.value=+$('tn-vol').value*.5;an=ac.createAnalyser();an.fftSize=128;master.connect(an);an.connect(ac.destination);
    const b=ac.createBuffer(1,ac.sampleRate*.5,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;noise=b;
  }
  function tone(type,f,t,dur,vol){const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(master);o.start(t);o.stop(t+dur+.02)}
  function kick(t){const o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(140,t);o.frequency.exponentialRampToValueAtTime(40,t+.12);g.gain.setValueAtTime(.9,t);g.gain.exponentialRampToValueAtTime(.001,t+.18);o.connect(g);g.connect(master);o.start(t);o.stop(t+.2)}
  function hiss(t,dur,vol,hp){const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=noise;f.type='highpass';f.frequency.value=hp;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(f);f.connect(g);g.connect(master);s.start(t);s.stop(t+dur+.02)}
  function sched(){
    const t=TRACKS[cur],sp=60/t.bpm/4;
    while(next<ac.currentTime+.12){
      const i=step%64,sw=(step%2?t.swing*sp:0),at=next+sw;
      if(song.lead[i]!=null)tone('square',mtof(song.lead[i]),at,sp*1.8,.13);
      if(song.bass[i]!=null)tone('triangle',mtof(song.bass[i]),at,sp*1.9,.35);
      const d=t.drums[step%16];if(d==='k')kick(at);else if(d==='s')hiss(at,.12,.35,1200);else if(d==='h')hiss(at,.03,.12,7000);
      next+=sp;step++;
    }
  }
  function lcd(){const t=TRACKS[cur],s=playing?Math.floor(ac.currentTime-startAt):0;$('tn-title').textContent=(playing?'▶ ':'■ ')+String(cur+1).padStart(2,'0')+'. '+t.name;$('tn-time').textContent=String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')+' · '+t.bpm+' bpm · loop'}
  const vis=$('tn-vis'),vx=vis.getContext('2d');
  function drawVis(){
    vx.fillStyle='#000';vx.fillRect(0,0,320,70);
    if(an&&playing){const a=new Uint8Array(an.frequencyBinCount);an.getByteFrequencyData(a);const n=24,w=320/n;for(let i=0;i<n;i++){const v=a[Math.floor(i*a.length/n/1.4)]/255,h=Math.max(2,v*66);vx.fillStyle=v>.75?'#ec6a6a':v>.45?'#f7b733':'#7cf2a0';for(let y=70-h;y<70;y+=4)vx.fillRect(i*w+1,y,w-2,3)}}
    lcd();raf=playing?requestAnimationFrame(drawVis):0;
  }
  function play(i){
    init();if(ac.state==='suspended')ac.resume();
    if(i!=null&&i!==cur){cur=i;playing&&halt()}
    if(playing)return;song=build(TRACKS[cur]);step=0;next=ac.currentTime+.05;startAt=next;playing=true;timer=setInterval(sched,25);sched();
    $('tn-play').textContent='❚❚';$('tn-play').setAttribute('aria-label','Pause');mark();cancelAnimationFrame(raf);drawVis();
  }
  function halt(){clearInterval(timer);playing=false;$('tn-play').textContent='▶';$('tn-play').setAttribute('aria-label','Play');}
  function stop(){if(!ac)return;halt();master.gain.cancelScheduledValues(ac.currentTime);const v=master.gain.value;master.gain.setValueAtTime(0,ac.currentTime);setTimeout(()=>master.gain.setValueAtTime(+$('tn-vol').value*.5,ac.currentTime),150);drawVis()}
  function mark(){root.querySelectorAll('#tn-list button').forEach(b=>b.classList.toggle('on',+b.dataset.t===cur))}
  $('tn-play').onclick=()=>playing?stop():play();
  $('tn-stop').onclick=stop;
  $('tn-next').onclick=()=>{const was=playing;stop();cur=(cur+1)%TRACKS.length;mark();if(was)setTimeout(()=>play(),160);else lcd()};
  $('tn-prev').onclick=()=>{const was=playing;stop();cur=(cur+TRACKS.length-1)%TRACKS.length;mark();if(was)setTimeout(()=>play(),160);else lcd()};
  $('tn-list').addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(!b)return;stop();cur=+b.dataset.t;mark();setTimeout(()=>play(),160)});
  $('tn-vol').oninput=e=>{if(master)master.gain.value=+e.target.value*.5};
  mark();drawVis();
  return{stop};
})();

/* ---------------- Recycle Bin ---------------- */
(()=>{
  const root=$('rb');if(!root)return;
  const ITEMS=[
    ['motivation_final_v2.exe','Not responding since 2019','12 KB'],
    ['free_time.zip','Archive is empty','0 KB'],
    ['sleep_schedule.ini','File is corrupted','1 KB'],
    ['website_but_blue.css','Too blue','4 KB'],
    ['half_finished_project_47.zip','One of many','312 MB'],
    ['todo_2019.txt','Still relevant','2 KB'],
    ['ragoon_not_smug.png','Could not be found. Never existed.','0 KB'],
    ['new_text_document(3).txt','It just says "hi"','1 KB']
  ];
  const doc=window.APP_ICONS?'<svg class="ico" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path fill="#fff" d="M3 1h7l3 3v11H3z"/><path fill="#000" d="M3 1h7v1H3zM2 2h1v13H2zM3 15h10v1H3zM13 4h1v11h-1zM10 2h1v1h-1zM11 3h1v1h-1zM12 4h1v1h-1zM5 6h6v1H5zM5 8h6v1H5zM5 10h4v1H5z"/></svg>':'';
  function render(list){
    root.innerHTML=`<ul class="rb-list sunk">${list.length?list.map(([n,d,s])=>`<li>${doc}<span style="flex:1"><b>${esc(n)}</b><small>${esc(d)}</small></span><small>${esc(s)}</small></li>`).join(''):'<li><span style="flex:1;color:#666">The Recycle Bin is empty. For now.</span></li>'}</ul>
    <div class="rb-bar"><span>${list.length} object${list.length===1?'':'s'}</span><button class="btn bevel" id="rb-empty"${list.length?'':' disabled'}>Empty Recycle Bin</button></div>`;
    const b=$('rb-empty');if(b)b.onclick=ask;
  }
  const dlg=document.createElement('div');dlg.className='dlg';
  dlg.innerHTML=`<section class="window bevel" role="dialog" aria-modal="true" aria-labelledby="rbq"><div class="bar"><span>Confirm Delete</span></div><div class="msg"><div class="q" aria-hidden="true">?</div><div id="rbq">Are you sure you want to permanently delete these 8 items? Some of them have sentimental value.</div></div><div class="row"><button class="btn bevel" id="rb-yes">Yes</button><button class="btn bevel" id="rb-no">No</button></div></section>`;
  document.body.appendChild(dlg);
  function ask(){dlg.classList.add('open');$('rb-yes').focus()}
  $('rb-no').onclick=()=>dlg.classList.remove('open');
  $('rb-yes').onclick=()=>{dlg.classList.remove('open');render([]);setTimeout(()=>{render(ITEMS);const q=$('rbq');q.textContent='8 items have restored themselves. They did not want to go.';$('rb-yes').hidden=true;$('rb-no').textContent='OK';dlg.classList.add('open');$('rb-no').onclick=()=>{dlg.classList.remove('open');$('rb-yes').hidden=false;$('rb-no').textContent='No';$('rb-no').onclick=()=>dlg.classList.remove('open');q.textContent='Are you sure you want to permanently delete these 8 items? Some of them have sentimental value.'}},1800)};
  render(ITEMS);
})();
}
