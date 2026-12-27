const $=s=>document.querySelector(s),repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const stack='Python · JavaScript · SQL Server · Waitress';
const projects=[
['Recorio','Doctors can record instructions and watch a transcript appear as they speak. Each case keeps the audio, editable draft and photos together under the doctor’s name.','Flutter · Python · Speech-to-text · REST APIs · SQL','#09081a','#46247e','#c6aeff',
repeat(106,i=>{let x=i*10-20,h=4+(70*Math.sin(i*.23)**2+108*Math.sin(i*.1)**4)*Math.exp(-((x-510)**2)/99000);return '<path d="M'+x+' '+(227-h)+'v'+2*h+'" stroke="hsl('+(190+i*1.6)+' 96% 75%)" stroke-width="6" stroke-linecap="round"/>'})],
['Implant Component Picker','Lab staff can check stock before choosing a scanbody, analogue or abutment. Each part links to a job card, a report for the doctor and a stock dashboard.',stack,'#101516','#38555a','#aeecf1',
repeat(35,i=>'<ellipse cx="600" cy="'+(70+i*9)+'" rx="'+(i<8?100:i<14?61:94-i*1.2)+'" ry="28" fill="#18383d" stroke="currentColor" stroke-width="4"/>')],
['Client Nest','Teams can follow a CRM case across departments, check its status and see where to follow up.',stack,'#170e0a','#843b22','#ffb46d',
repeat(18,i=>'<rect x="'+(210+i*19)+'" y="'+(70+i*3)+'" width="330" height="250" rx="55" transform="rotate('+(-15+i*2)+' 500 210)" fill="#542010" stroke="currentColor" stroke-width="4"/>')],
['EM Tracker','HR teams can track section changes, long leave and satellite transfers. I connected the Employee Master module to a Kotlin app so staff could access records on mobile.',stack+' · Kotlin','#06162f','#194c91','#87c4ff',
repeat(4,i=>'<g transform="translate('+(190+110*i)+' '+(48+20*i)+')"><rect width="300" height="208" rx="23" fill="#12366a" stroke="currentColor" stroke-width="4"/><circle cx="78" cy="78" r="32" fill="currentColor"/><path d="M27 161a51 44 0 0 1 102 0M160 77h106m-106 42h75" stroke="currentColor" stroke-width="10" fill="none"/></g>')],
['M Flow','The tracker flags jobs that exceed a section’s turnaround time. It keeps a history so teams can investigate recurring delays.',stack,'#041c17','#065646','#66f9be',
repeat(32,i=>'<path d="M-20 '+(285+i*3)+' C300 '+(300-i*10)+' 400 '+(10+i*17)+' 610 '+(100+i*6)+' S850 '+(350-i*12)+' 1040 20" stroke="currentColor" opacity=".75" fill="none" stroke-width="3"/>')],
['RAG Document Q&A','Ask a question about a document and trace the answer back to its source. The demo splits documents into passages and retrieves relevant text for a language model.','Python · scikit-learn · LLMs','#100b11','#64203c','#ff94b9',
repeat(26,i=>'<rect x="450" y="105" width="190" height="240" rx="8" transform="rotate('+(i*4-52)+' 545 330)" fill="#40142b" stroke="currentColor" stroke-width="3"/>')]
];
const art=([name,,,base,glow,tint,drawing])=>'<div class="art" aria-hidden="true" style="--base:'+base+';--glow:'+glow+';--tint:'+tint+'"><svg viewBox="0 0 1000 500">'+drawing+'</svg><b>'+name+'</b></div>';
const info=([name,desc,tech])=>'<h3>'+name+'</h3><p>'+desc+'</p><small>'+tech+'</small>';
$('#projects').innerHTML=projects.map(p=>'<article>'+art(p)+info(p)+'</article>').join('');
const menu=$('#menu'),toggle=open=>{menu.setAttribute('aria-expanded',open);menu.textContent=open?'Close':'Menu'};
menu.onclick=()=>toggle(menu.getAttribute('aria-expanded')!=='true');$('nav').onclick=()=>toggle(false);
const motion=matchMedia('(prefers-reduced-motion: no-preference)');
const clamp=x=>Math.max(0,Math.min(1,x)), ease=x=>(x=clamp(x),x*x*(3-2*x)), mix=(a,b,p)=>a+(b-a)*p;
const all=s=>Array.from(document.querySelectorAll(s));
const hero=$('.hero'),shot=$('.shot'),intro=$('.intro'),mark=$('.mark'),gem=$('.traveler'),about=$('#about'),portrait=$('.portrait img');
const headings=all('h2'),rows=all('.row'),artworks=all('article .art'),dividers=all('.divider');
headings.forEach(h=>{
 const title=h.textContent;h.setAttribute('aria-label',title);h.replaceChildren(...Array.from(title,ch=>{const span=document.createElement('span');span.textContent=ch===' '?'\u00a0':ch;span.setAttribute('aria-hidden','true');return span}))
});
let origin,stops,hold,scheduled=false;
function measure(){
 document.documentElement.classList.toggle('motion',motion.matches);
 if(!motion.matches)return;
 shot.style.setProperty('--hero-height',hero.offsetHeight+'px');
 hold=shot.offsetHeight-hero.offsetHeight;
 mark.style.transform="none";
 const k=mark.clientWidth/1267;
 origin={x:mark.getBoundingClientRect().left+191*k,y:mark.getBoundingClientRect().top-hero.getBoundingClientRect().top+51*k,size:72*k};
 const W=document.documentElement.clientWidth,H=innerHeight;
 stops=[[0,origin.x,origin.y,origin.size],[hold,W*.50,H*.46,26],[shot.offsetHeight-Math.min(.42*H,.34*W),W*.027,H*.34,10]];
 for(const section of all('main>section,footer')){
  const rect=section.getBoundingClientRect(),top=rect.top+scrollY;
  if(section.id==='work')continue;
  const right=['about','education','contact'].includes(section.id);
  stops.push([top-H*.82,stops.at(-1)[1],H*.67,9],[top-H*.28,W*(right?.973:.027),H*.32,11]);
 }
 stops.sort((a,b)=>a[0]-b[0]);paint()
}
function paint(){
 scheduled=false;if(!motion.matches)return;
 const y=Math.max(0,scrollY),H=innerHeight,W=document.documentElement.clientWidth,t=ease(y/hold);
 const a=stops.findLastIndex(s=>s[0]<=y),from=stops[a],to=stops[a+1]||from;
 const p=ease((y-from[0])/(to[0]-from[0]||1)),x=mix(from[1],to[1],p),v=mix(from[2],to[2],p),size=mix(from[3],to[3],p);
 gem.style.transform='translate3d('+(x-.5)+'px,'+(v-.5)+'px,0) rotate('+(45+y*.18)+'deg) scale('+size+')';
 gem.style.opacity=1-ease((y+H-document.documentElement.scrollHeight+100)/100);
 if(y<hero.offsetHeight+hold+H){
  intro.style.transform='translate3d('+t*14+'vw,'+(-t*20)+'vh,0) scale('+(1-.18*t)+')';
  intro.style.opacity=1-ease(t/.78);
  mark.style.transform='translate3d('+(x-origin.x)+'px,'+(v-origin.y)+'px,0) rotate('+(-t*24)+'deg) scale('+(1+3*t)+')';
  mark.style.opacity=1-.85*ease((t-.18)/.82);
  hero.style.opacity=1-ease((y-hold)/(stops[2][0]-hold));intro.style.pointerEvents=t>.78?"none":"auto"
 }
 const progress=(el,span=.32)=>ease((.97-el.getBoundingClientRect().top/H)/span);
 for(const h of headings){
  const r=h.getBoundingClientRect();if(r.bottom<0||r.top>H+100)continue;
  const f=(.99-r.top/H)/.34;
  [...h.children].forEach((c,i)=>{const q=1-ease((f-i/h.children.length*.43)/.57);c.style.transform='translateY('+q*.6+'em) rotateX('+q*75+'deg)';c.style.opacity=1-q});
 }
 for(const d of dividers)d.style.setProperty('--draw',1620*(1-progress(d,.42)));
 for(const art of artworks){
  const r=art.getBoundingClientRect();if(r.bottom<0||r.top>H+100)continue;
  const n=(H-r.top)/(H+r.height),q=1-progress(art,.38);
  art.style.transform='perspective(1400px) translateY('+q*44+'px) rotateX('+q*9+'deg) scale('+(1-.08*q)+')';
  art.style.opacity=1-q;
  art.style.setProperty('--zoom',1.09+.25*q);art.style.setProperty('--drift',(n-.5)*8+'%');
 }
 const b=about.getBoundingClientRect(),u=clamp((H-b.top)/(H+b.height)),q=1-progress(about,.44);
 about.style.clipPath='polygon(0 0,'+(94-38*q)+'% 0,100% calc(6vw + '+q*55+'%),100% 100%,0 100%)';
 portrait.style.transform='scale('+(.92+.08*u)+')';
 for(const row of rows){
  const q=1-progress(row,.23);
  for(const child of row.children){child.style.opacity=1-q;child.style.transform='translateY('+q*32+'px)'}
 }
}
function queue(){if(!scheduled){scheduled=true;requestAnimationFrame(paint)}}
addEventListener('scroll',queue,{passive:true});addEventListener('resize',measure);
motion.addEventListener('change',()=>location.reload());
measure();document.fonts.ready.then(measure);addEventListener('load',measure);
const dialog=$('dialog'),ring=$('#ring'),camera=$('.camera'),reel=$('.reel'),count=projects.length;
let step=1,current=-1,drag=null;
ring.innerHTML=projects.map(art).join('');
[...ring.children].forEach((el,i)=>el.style.transform='rotateY('+60*i+'deg) translateZ(var(--radius))');
const snaps=projects.map(()=>{const stop=document.createElement('i');stop.className='stop';reel.append(stop);return stop});
function frame(){
 const pos=clamp(dialog.scrollTop/(step*(count-1)))*(count-1),index=Math.round(pos);
 const z=motion.matches?pos:index,between=Math.sin(Math.PI*z)**2;
 ring.style.transform='translateZ(calc(-1 * var(--radius) - '+between*9+'vw)) rotateX('+(between*6)+'deg) rotateY('+(-60*z)+'deg)';
 camera.style.setProperty('--offset',100*z+'%');
 if(current!==index){
  current=index;$('#caption').innerHTML=info(projects[index]);
  $('#prev').disabled=index===0;$('#next').disabled=index===count-1;
  $('.hint').textContent=index===count-1?'Scroll back to revisit':'Scroll to explore';
 }
 $('#caption').style.opacity=1-.85*between;
}
function layoutReel(){
 if(!dialog.open)return;
 step=Math.round(dialog.clientHeight*.78);
 reel.style.height=(dialog.clientHeight+step*(count-1))+'px';
 snaps.forEach((s,i)=>s.style.top=i*step+'px');
 dialog.scrollTop=Math.max(0,current)*step;frame()
}
function go(n){dialog.scrollTo({top:Math.round(clamp(n/(count-1))*(count-1))*step,behavior:motion.matches?'smooth':'instant'})}
$('#view').onclick=()=>location.href='index.html';
$('#close').onclick=()=>dialog.close();
$('#next').onclick=()=>go(current+1);$('#prev').onclick=()=>go(current-1);
dialog.addEventListener('scroll',frame,{passive:true});addEventListener('resize',layoutReel);
document.onkeydown=e=>{
 if(e.key==='Escape')toggle(false);
 if(!dialog.open)return;
 const move={ArrowRight:1,ArrowDown:1,PageDown:1,ArrowLeft:-1,ArrowUp:-1,PageUp:-1,Home:-count,End:count}[e.key];
 if(move){e.preventDefault();go(current+move)}
};
ring.onpointerdown=e=>{drag=[e.clientX,dialog.scrollTop];ring.setPointerCapture(e.pointerId)};
ring.onpointermove=e=>{if(drag)dialog.scrollTop=drag[1]+(drag[0]-e.clientX)*step/(ring.clientWidth*.64)};
ring.onpointerup=e=>{if(drag){const dx=drag[0]-e.clientX;go(Math.abs(dx)>32&&Math.abs(dx)<ring.clientWidth*.32?Math.round(drag[1]/step)+Math.sign(dx):current);drag=null}};
ring.onpointercancel=()=>drag=null;
