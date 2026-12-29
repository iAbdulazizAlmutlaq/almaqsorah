/* The requests board. The private key is the part of the address after #. */
(function(){
const DOORS=JSON.parse(document.getElementById('mq-board').textContent),STAGES={new:'جديد',doing:'قيد المتابعة',done:'تم',off:'ملغي'};
const $=s=>document.querySelector(s),cols=$('#cols'),tabs=$('#tabs'),sheet=$('#sheet'),scrim=$('#scrim'),toast=$('#toast');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const svg=(d,w=22)=>`<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICON={doing:svg('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'),done:svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
 call:svg('<path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>'),wa:svg('<path d="M4 20l1.3-4A8.3 8.3 0 1 1 8.300 18.800z"/>'),mail:svg('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/>')};
let line=Promise.resolve(),offline=false,list=[],asked=0,saving=0,shown='',opened=null,from=null,closed=false,dragging=false;

/* talking to the site */
async function ask(extra){
 for(const url of DOORS){
  const stop=new AbortController(),t=setTimeout(()=>stop.abort(),20000);
  try{const r=await(await fetch(url,{method:'POST',body:new URLSearchParams(Object.assign({action:'mq_board',key:location.hash.slice(1)},extra)),credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer',signal:stop.signal})).json();if(r&&r.mq===1)return r}catch(_){}
  finally{clearTimeout(t)}
 }
 return{ok:false};
}
async function load(){
 if(closed||saving||dragging||document.hidden)return;
 const n=++asked,r=await ask();if(n!=asked||saving||dragging)return;
 if(r.why=='key'){closed=true;close();tabs.hidden=true;tabs.style.display='none';cols.innerHTML='<p class="shut">الرابط لم يعد يعمل</p>';return}
 if(r.ok){if(offline){offline=false;hush()}cols.classList.remove('wait');list=r.list;draw()}else if(!offline){offline=true;say('لا يوجد اتصال',null,true)}}

/* the arches */
cols.innerHTML=Object.entries(STAGES).map(([k,t])=>`<section class="col" data-s="${k}" style="--tint:var(--${k})" aria-label="${t}"><div><h2>${t}</h2><div class="list"></div></div></section>`).join('');
cols.classList.add('wait');
tabs.innerHTML=Object.entries(STAGES).map(([k,t],i)=>`<button data-tab="${k}"${i?'':' aria-current="true"'}>${t}</button>`).join('');
const next=s=>s=='new'?'doing':s=='doing'?'done':'';
const find=id=>list.find(r=>r.id==id);
let known=new Set();
function draw(){
 const now=JSON.stringify(list);if(now==shown)return;const first=!shown;shown=now;
 const at=document.activeElement,keep=at&&at.closest('.card')?[at.closest('.card').dataset.id,at.className]:null,seen=new Set();
 for(const k in STAGES){const box=cols.querySelector(`[data-s=${k}] .list`),y=box.scrollTop;
  box.innerHTML=list.filter(r=>r.status==k).map((r,i)=>{const id=r.id+k,n=next(k);seen.add(id);
   return `<div class="card${known.has(id)?'':' in'}" data-id="${r.id}"${first?` style="animation-delay:${Math.min(i,8)*60}ms"`:''}><button class="open"><b>${esc(r.name)}</b><small>${esc(r.line)}</small></button>${n?`<button class="move" data-to="${n}" aria-label="${STAGES[n]}">${ICON[n]}</button>`:''}</div>`}).join('');box.scrollTop=y}
 known=seen;
 if(keep){const c=cols.querySelector(`[data-id="${keep[0]}"]`);c&&(c.querySelector('.'+keep[1])||c.querySelector('.open')).focus({preventScroll:true})}
 if(opened!==null){const r=find(opened);r?stage(r.status):close()}
}

/* one click moves a request; it can be undone. Saves go one after another, so the last click always wins */
function move(id,to,undo){
 const r=find(id);if(!r||r.status==to)return;const was=r.status;
 saving++;asked++;r.status=to;draw();
 if(undo)hush();else say(r.name+' · '+STAGES[to],()=>move(id,was,true));
 line=line.then(async()=>{
  const a=await ask({id,status:to,was});saving--;
  if(a.list&&!saving){list=a.list;if(a.ok&&!find(id))list.push(r);draw()}
  if(a.ok)return;
  if(a.why=='changed')return say('سبقك زميل وغيّر حالته');
  const c=find(id);if(c&&c.status==to){c.status=was;draw()}
  if(a.why)load();say('ما تم الحفظ. حاول مرة ثانية.')});
}
let timer=0;
function say(text,undo,stay){clearTimeout(timer);toast.innerHTML=`<span>${esc(text)}</span>`;if(undo){const b=document.createElement('button');b.textContent='تراجع';b.onclick=undo;toast.append(b)}toast.classList.add('on');if(!stay)timer=setTimeout(hush,6000)}
function hush(){clearTimeout(timer);toast.classList.remove('on')}

/* one request, opened */
function open(id,el){
 const r=find(id);if(!r)return;opened=id;from=id;
 const intl='966'+r.value.slice(1),href=r.contact=='mail'?'mailto:'+r.value:r.contact=='wa'?'https://wa.me/'+intl:'tel:+'+intl;
 sheet.innerHTML=`<h2 id="who">${esc(r.name)}</h2><a class="reach" href="${esc(href)}"${r.contact=='wa'?' target="_blank" rel="noopener noreferrer"':''} aria-label="${{call:'مكالمة',wa:'واتساب',mail:'بريد إلكتروني'}[r.contact]} ${esc(r.value)}">${ICON[r.contact]}<bdi dir="ltr">${esc(r.value)}</bdi></a><dl>${r.rows.map(([k,v])=>`<dt>${esc(k)}</dt><dd><bdi>${esc(v)}</bdi></dd>`).join('')}</dl><div class="stage">${Object.entries(STAGES).map(([k,t])=>`<button data-set="${k}">${t}</button>`).join('')}</div>`;
 stage(r.status);sheet.scrollTop=0;sheet.inert=false;sheet.classList.add('on');scrim.classList.add('on');sheet.querySelector('.reach').focus({preventScroll:true});
}
const stage=s=>sheet.querySelectorAll('[data-set]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.set==s));
function close(){if(opened===null)return;opened=null;sheet.classList.remove('on');scrim.classList.remove('on');sheet.inert=true;const c=cols.querySelector(`[data-id="${from}"] .open`);c&&c.focus({preventScroll:true})}
scrim.onclick=close;
sheet.onclick=e=>{const b=e.target.closest('[data-set]');if(b){const id=opened;close();move(id,b.dataset.set)}};
addEventListener('keydown',e=>{
 if(e.key=='Escape')close();
 if(e.key=='Tab'&&opened!==null){const f=[...sheet.querySelectorAll('a,button')],i=f.indexOf(document.activeElement);e.preventDefault();f[(i+(e.shiftKey?-1:1)+f.length)%f.length].focus()}
});

/* clicks, and dragging with a mouse */
/* phone: a long press on the round button shows its name */
let hold=0;const untip=()=>{clearTimeout(hold);const t=cols.querySelector('.tip');t&&setTimeout(()=>t.classList.remove('tip'),900)};
cols.addEventListener('pointerdown',e=>{const m=e.pointerType!='mouse'&&e.target.closest('.move');if(m)hold=setTimeout(()=>{m.classList.add('tip');skip=true},450)});
['pointerup','pointercancel'].forEach(t=>addEventListener(t,untip));cols.addEventListener('contextmenu',e=>{if(e.target.closest('.move'))e.preventDefault()});
let press=null,skip=false,calm=0;/* a double click must not also move the request that slides into the same place */
cols.addEventListener('click',e=>{if(skip){skip=false;return}const c=e.target.closest('.card');if(!c)return;const m=e.target.closest('.move');if(m&&e.timeStamp<calm)return;if(m)calm=e.timeStamp+450;m?move(+c.dataset.id,m.dataset.to):open(+c.dataset.id)});
cols.addEventListener('pointerdown',e=>{skip=false;const c=e.target.closest('.card');if(c&&e.pointerType=='mouse'&&e.button==0&&!e.target.closest('.move'))press={c,id:+c.dataset.id,x:e.clientX,y:e.clientY}});
addEventListener('pointermove',e=>{
 if(!press)return;const dx=e.clientX-press.x,dy=e.clientY-press.y;
 if(!press.g){if(Math.hypot(dx,dy)<4)return;const r=press.c.getBoundingClientRect(),g=press.g=press.c.cloneNode(true);g.classList.remove('in');g.classList.add('ghost');g.style.cssText=`left:${r.left}px;top:${r.top}px;width:${r.width}px`;document.body.append(g);press.c.classList.add('away');document.body.classList.add('drag');dragging=true}
 press.g.style.transform=`translate(${dx}px,${dy}px)`;
 const over=document.elementFromPoint(e.clientX,e.clientY),col=over&&over.closest('.col');cols.querySelectorAll('.col').forEach(x=>x.classList.toggle('over',x==col));press.to=col&&col.dataset.s;
});
const drop=e=>{if(!press)return;const p=press;press=null;if(!p.g)return;p.g.remove();p.c.classList.remove('away');document.body.classList.remove('drag');cols.querySelectorAll('.over').forEach(x=>x.classList.remove('over'));dragging=false;
 if(e.type=='pointerup'){skip=true;setTimeout(()=>skip=false,0);if(p.to)move(p.id,p.to)}};
addEventListener('pointerup',drop);addEventListener('pointercancel',drop);

/* phone: swipe between the arches, or tap below */
tabs.onclick=e=>{const b=e.target.closest('[data-tab]');if(b)cols.querySelector(`[data-s=${b.dataset.tab}]`).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',inline:'center',block:'nearest'})};
cols.addEventListener('scroll',()=>{const i=Math.round(Math.abs(cols.scrollLeft)/cols.clientWidth);[...tabs.children].forEach((b,j)=>j==i?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'))},{passive:true});

/* new requests appear by themselves */
load();setInterval(load,30000);document.addEventListener('visibilitychange',load);addEventListener('online',load);addEventListener('hashchange',()=>location.reload());
})();
