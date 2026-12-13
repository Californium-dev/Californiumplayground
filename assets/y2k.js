// Calcerium shared chrome: ticker, sparkles, clock. Include at the end of <body>.
{
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tick='*~* WELCOME TO CALCERIUM *~* ELEMENT 252 *~* FOOD IS TEMPORARY *~* PLASTICS ARE FOREVER *~* SMALL THINGS, BUILT ANYWHERE <3 *~* SITE UNDER CONSTRUCTION ';
const tk=esc(tick).replace(/\*~\*/g,'<b>*~*</b>').replace(/&lt;3/g,'<b>&lt;3</b>');
const t1=document.getElementById('t1'),t2=document.getElementById('t2');
if(t1&&t2)t1.innerHTML=t2.innerHTML=tk+tk;
const star='<svg viewBox="0 0 20 20"><path fill="#f7b733" d="M10 0c.6 5.4 4 8.8 10 10-6 1.2-9.4 4.6-10 10-.6-5.4-4-8.8-10-10C6 8.8 9.4 5.4 10 0z"/></svg>';
[[6,18],[88,14],[14,70],[93,55],[50,8],[72,88],[30,92],[4,45]].forEach(([x,y],i)=>{
  const s=document.createElement('div');s.className='spark';s.innerHTML=star;
  s.style.left=x+'vw';s.style.top=y+'vh';s.style.animationDelay=(i*.45)+'s';s.style.width=s.style.height=(12+(i%3)*6)+'px';
  document.body.appendChild(s);
});
const c=document.getElementById('clock');
if(c){const pad=n=>String(n).padStart(2,'0');const f=()=>{const d=new Date();c.textContent=pad(d.getHours())+':'+pad(d.getMinutes())};f();setInterval(f,10000)}
}
