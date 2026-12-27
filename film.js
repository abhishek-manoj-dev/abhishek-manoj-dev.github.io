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
const all=s=>[...document.querySelectorAll(s)],cl=x=>Math.min(1,Math.max(0,x)),mix=(a,b,t)=>a+(b-a)*t,s=(a,b,t)=>{let x=cl((t-a)/(b-a));return x*x*(3-2*x)}
const dark='#0e1014',paper='#dee5eb',red='#f0223c',path='M310 187V150L377 83V331Q377 399 445 399H460V466H445Q367 466 331 415Q281 466 191 466C83 466 4 397 4 303S83 140 191 140Q267 140 310 187ZM310 303C310 243 259 205 192 205S72 243 72 303 125 401 192 401 310 363 310 303Z',letter=new Path2D(path)
all('.logo').forEach(el=>el.innerHTML='<svg viewBox="0 0 460 466" fill="currentColor"><path fill-rule="evenodd" d="'+path+'"/><path d="M191 0l51 51-51 51-51-51Z" fill="none" stroke="currentColor" stroke-width="3"/></svg>')
$('.links').innerHTML='<a href="mailto:abhishekedasseriyil@gmail.com">Email</a><a href="https://www.linkedin.com/in/abhishek-manoj-918495448/">LinkedIn</a><a href="https://github.com/abhishek-manoj-dev">GitHub</a><a href="abhishek-manoj-resume.pdf">Résumé</a>'
function clock(){ $('#clock').textContent=$('footer span').textContent='Kerala '+new Date().toLocaleTimeString('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit'})}
clock();setInterval(clock,10000)
const cv=$('#world'),ctx=cv.getContext('2d'),main=$('main'),ruby=$('#ruby'),card=$('#card'),tip=$('#tip'),nav=$('#nav'),project=$('#project')
let W,H,D,mob,t=0,idx=-1,dirty=true,images=[],len=0
const short=['A doctor’s voice, saved with the case.','Check stock and select a part.','Follow a case across departments.','Employee records on web and mobile.','Find the jobs running late.','Answers linked to the source.']
function textures(){
projects.forEach(([name,,,base,glow,tint,shape],i)=>{
 const img=new Image()
 img.onload=()=>{
 let a=document.createElement('canvas');a.width=1600;a.height=800
 let c=a.getContext('2d');c.fillStyle=paper;c.fillRect(0,0,1600,800);c.fillStyle=dark;c.font='700 88px Geo'
 let words=['Recorio','Implant|Picker','Client|Nest','EM|Tracker','M Flow','Document|Q&A'][i].split('|')
 words.forEach((w,k)=>c.fillText(w,42,124+93*k,365));c.font='500 28px Geo';c.fillText('0'+(i+1)+'   /   06',42,748)
 const g=c.createRadialGradient(1000,400,0,1000,400,710);g.addColorStop(0,glow);g.addColorStop(1,base);c.fillStyle=g;c.fillRect(446,40,1114,720);c.drawImage(img,446,120,1114,557)
 c.fillStyle='white';c.font='600 43px Geo';c.fillText(name,490,117);c.font='400 24px Geo';c.fillText(projects[i][2],490,714,990)
 c.fillStyle='#81858b';c.fillRect(0,0,2,800);images[i]=a;dirty=true
 }
 img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 500" width="1200" height="600" color="'+tint+'">'+shape+'</svg>')
})
}
document.fonts.ready.then(textures)
function resize(){W=main.clientWidth;H=main.clientHeight;mob=W<=H;D=Math.min(devicePixelRatio,2,2100/W);cv.width=W*D;cv.height=H*D;len=document.body.scrollHeight-innerHeight;dirty=true}
resize();addEventListener('resize',resize)
function ribbon(){
 let pan=s(.02,1.22,t),push=s(.86,1.78,t),exit=s(6.75,7.3,t),size=(mob?.62:.295)*W/460
 let ax=(.06-1.02*pan)*W,ay=(mob?.815:.805)*H-size*33-pan*.28*H
 ctx.save();ctx.translate(ax,ay-433*size);ctx.scale(size,size)
 for(let k=14;k>=0;k-=2){ctx.fillStyle=k?'rgb('+(168-k*6)+','+(173-k*6)+','+(179-k*6)+')':paper;ctx.fill(letter,'evenodd');ctx.translate(-2,0)}
 ctx.restore()
 let start=ax+size*430,span=mix(.96,mob?1.25:.95,push)*W,first=W*(1.95-1.38*pan)-span*(.54*push+Math.max(0,t-1.78)),amp=mix(.57,mob?.36:.75,push)*H
 function edge(x){
 let u=(x-first)/span,phase=u*4.35+t*1.75,blend=s(first-W*.78,first-W*.15,x)
 let z=1/(1+.16*Math.sin(phase)+.075*Math.cos(u*2.1)),curl=s(5.86,6.15,u)
 let height=mix(size*(67+99*s(first-W*1.18,first-W*.73,x)),amp*z,blend)*(1-.75*curl)
 let y=mix(ay,H*((mob?.441:.5)+.068*Math.sin(phase*.91)+.042*Math.cos(u*2)),blend)
 let tilt=blend*height*(.085*Math.sin(phase*.79)+.057*Math.cos(t*3)+.32*curl)
 return [x-tilt,y-height/2,x+tilt,y+height/2,z,u]
 }
 ctx.save();ctx.translate(W*.5,H*.5);ctx.rotate(-.13*push*Math.sin(t*2.4)+exit*.22);ctx.scale(1+exit,1+exit);ctx.translate(-W*.5,-H*.5)
 let step=Math.max(2,W/285)
 for(let x=Math.max(start,-.36*W);x<1.36*W;x+=step){
 let [a,b,c,d,z,u]=edge(x),[e,f,g,h]=edge(x+step)
 if(u>6.13)break
 let j=Math.floor(u),v=images[j],sh=cl((1.19-z)*.84)
 ctx.save();ctx.transform((e-a+.85)/step,(f-b)/step,(c-a)/800,(d-b)/800,a,b)
 if(v)ctx.drawImage(v,Math.min(1599,(u-j)*1600),0,Math.min(1600*step/span+1,1600-(u-j)*1600),800,0,0,step,800)
 else{ctx.fillStyle=paper;ctx.fillRect(0,0,step,800)}
 ctx.fillStyle='rgba(7,10,15,'+sh*s(-.6,0,u)+')';ctx.fillRect(0,0,step,800);ctx.restore()
 }
 ctx.restore()
}
function diamond(x,y,w){ruby.style.cssText='left:'+x+'%;top:'+y+'%;font-size:'+w+'vw'}
function shot(sel,show,transform='',opacity=1){
 let el=$(sel);el.style.visibility=show?'visible':'hidden'
 if(show){el.style.transform=transform;el.style.opacity=opacity}
}
function draw(){
 const work=t>1.19&&t<7.13,light=t>=7.42&&t<8.75||t>=9.78&&t<10.86||t>=11.83&&t<13.95||t>=15.1
 let col=light?dark:paper
 main.style.color=col;main.style.background=light?paper:dark
 $('#clock').hidden=t>.45;$('header .logo').hidden=t<=.45
 $('#chapter').textContent=t<1?'':t<7.42?'Work':t<8.75?'About':t<12.85?'Thinking':t<13.95?'People':t<15.1?'Experience':''
 shot('#tab',t<.55,'translate(-50%,'+(-s(0,.55,t)*110)+'%)')
 shot('#home',t<1,'translateY('+s(.2,1,t)*17+'%)',1-s(.42,.96,t))
 shot('#scroll',t<.23,'translateX(-50%)',1-s(0,.23,t))
 shot('#world',t<8.08)
 ctx.setTransform(D,0,0,D,0,0);ctx.clearRect(0,0,W,H)
 if(t<7.42)ribbon()
 if(work){
 let n=Math.min(5,Math.max(0,Math.round(t-1.78)))
 if(n!==idx){idx=n;card.innerHTML='<small>'+(idx+1)+' of 6</small><b>'+projects[idx][0]+'</b>'+short[idx]+'<br><span class="line">Open　◆</span>';tip.textContent='Open '+projects[idx][0]+' ◆'}
 card.style.transform='translateY('+100*(1-s(1.19,1.57,t)+s(6.8,7.13,t))+'%)'
 }
 card.style.display=$('#track').style.display=work?'block':'none'
 if(!work)tip.style.display='none'
 let zoom=s(7.42,8.08,t)
 shot('#about',t>=7.42&&t<8.75,'scale('+(0.32+.68*zoom)+')')
 if(t>=7.42&&t<8.08){
 cv.style.zIndex=3
 ctx.translate(W*(.5-.1*zoom),H*.5);let k=(.44*W+zoom**3*W*3.7)/380;ctx.scale(k,k);ctx.translate(-191,-303)
 for(let i=20;i>=0;i--){ctx.fillStyle=i?'hsl(220 8% '+(63-i*1.8)+'%)':dark;ctx.fill(letter,'evenodd');ctx.translate(-1,0)}
 }else cv.style.zIndex=''
 shot('#thinking',t>=8.75&&t<9.78,'scale('+(.7+.3*s(8.75,9.09,t)+1.5*s(9.42,9.82,t))+')')
 shot('#stock',t>=9.78&&t<10.86,'translateX('+((1-s(9.78,10.14,t))*-18)+'%) scale('+(1+s(10.46,10.86,t)*1.6)+')')
 shot('#delay',t>=10.86&&t<11.83,'scale('+(.75+.25*s(10.86,11.12,t)+s(11.45,11.83,t))+')')
 shot('#case',t>=11.83&&t<12.85,'translateX('+(-110*s(12.41,12.85,t))+'%)')
 shot('#people',t>=12.41&&t<13.95,'translateX('+(110*(1-s(12.41,12.85,t)))+'%)')
 shot('#experience',t>=13.95&&t<15.1,'translateY('+(25*(1-s(13.95,14.38,t)))+'%)')
 shot('#contact',t>=15.1,'scale('+(1.45-.45*s(15.1,15.63,t))+')')
 $('#contact').classList.toggle('sign',t>15.55)
 ruby.style.display='none'
 if(t<.78)diamond((mob?31.7:18.1)-102*s(.02,1.22,t),(mob?81.5:80.5)-(mob?.62:.295)*W/H*91,mob?9.6:4.55)
 if(t>=.78&&t<7.42)diamond(mix(50,(mob?6:33)+(mob?89:62)*cl((t-1.35)/5.65),s(.78,1.5,t)),99,mob?4:2)
 if(t>=7.42&&t<8.75)diamond(84,14,mob?5:4)
 for(let [time,x,y] of [[7.42,96,99],[8.75,84,14],[9.78,37,71],[10.86,69,60],[11.83,48,58],[13.95,69,39],[15.1,54,45]]){
 let d=t-time
 if(Math.abs(d)<.32){
 let u=s(0,.32,Math.abs(d)),v=1-u
 diamond(mix(50,x,u),mix(50,y,u),Math.max(1,H/W)*180*v*v+3);ruby.style.background='radial-gradient(ellipse at 14% 22%,#661224,transparent 28%),radial-gradient(ellipse at 85% 84%,#95152d,transparent 29%),#ef203c'
 }
 }
}
let lastFrame=0,settle
addEventListener('scroll',()=>{
 clearTimeout(settle)
 settle=setTimeout(()=>{
 let v=scrollY*16/len
 for(let cut of [7.42,8.75,9.78,10.86,11.83,13.95,15.1]){
 if(Math.abs(v-cut)<.27)go(cut+(v<cut?-.33:.33))
 }
 },300)
},{passive:true})
function frame(now=0){let delta=Math.max(1,Math.min(125,now-lastFrame));lastFrame=now;let target=16*scrollY/len;if(Math.abs(t-target)>.0001||dirty){t+=(target-t)*(1-Math.exp(-delta/128));dirty=false;draw()}requestAnimationFrame(frame)}
frame()
function go(n){all('dialog[open]').forEach(d=>d.close());scrollTo(0,len*n/16)}
document.addEventListener('click',e=>{
 let b=e.target.closest('[data-to]');if(b)go(+b.dataset.to)
 if(e.target.matches('.close'))e.target.closest('dialog').close()
})
function openProject(n){nav.close();$('article').innerHTML=art(projects[n])+info(projects[n]);$('#next').onclick=()=>openProject((n+1)%6);if(!project.open)project.showModal();project.scrollTop=0}
card.onclick=()=>openProject(idx)
function hit(e){return t>1.36&&t<7.06&&e.target===main&&e.clientY>H*.17&&e.clientY<H*.8}
main.onpointermove=e=>{tip.style.display=hit(e)?'block':'none';tip.style.left=Math.min(W-tip.offsetWidth-10,e.clientX+10)+'px';tip.style.top=e.clientY+10+'px';main.style.cursor=hit(e)?'pointer':''}
main.onclick=e=>{if(hit(e))openProject(idx)}
const names=['Work','About','Thinking','People','Experience','Contact'],stops=[1.78,8.21,9.17,13.22,14.45,16]
$('nav').innerHTML=names.map((n,i)=>'<button data-to="'+stops[i]+'">'+n+'</button>').join('')
$('nav').insertAdjacentHTML('afterend','<svg viewBox="0 0 1200 54" fill="none" stroke="currentColor" stroke-width="3"><path d="M0 45Q20 45 31 22T61 22T91 22T121 22T151 45H255C307 45 304 3 275 3S245 45 282 45H459L483 6H528L506 45H690L707 10L725 45H1200M867 34H1060L1074 45M867 23H1047L1061 34M867 12H1035L1048 23"/></svg>')
function select(i){all('nav button').forEach((b,k)=>b.classList.toggle('active',k===i))
 let links=[projects.map((p,k)=>[p[0],1.78+k]),[['Who I am',8.2],['How I think',9.17]],[['Before I build, I ask.',9.17],['What’s in stock?',10.22],['Which job is late?',11.25],['One job card',12.25]],[['Recorio · Voice feedback',13.2]],[['DentCare Dental Lab',14.4],['Jaibharath College',14.45],['Futura Labs',14.5]]]
 $('#items').innerHTML=i===5?$('.links').innerHTML:links[i].map(([n,p])=>'<button data-to="'+p+'">'+n+'</button>').join('')
 $('#preview').innerHTML=i?'<img src="abhishek-studio.png" alt="">':art(projects[0])
 if(!i)all('#items button').forEach((b,k)=>b.onmouseenter=()=>$('#preview').innerHTML=art(projects[k]))
}
all('nav button').forEach((b,k)=>{b.onmouseenter=b.onfocus=()=>select(k)})
$('#menu').onclick=()=>{nav.showModal();select(Math.max(0,names.indexOf($('#chapter').textContent)))}
$('input').oninput=()=>{let n=+$('input').value;$('output').textContent=n+' hours';$('#rows').innerHTML=[9,7,4,2].map((v,i)=>'<div style="color:'+(v>n?red:paper)+'">Job 0'+(i+1)+'<span>'+v+' h '+(v>n?'◆':'')+'</span></div>').join('')}
$('input').oninput()
const draft=$('#draft');draft.textContent='Please check the shade before dispatch.'
$('#edit').onclick=()=>{let edit=!draft.isContentEditable;draft.contentEditable=edit;$('#label').textContent=edit?'Editing sample':'Draft updated';$('#edit').textContent=edit?'Finish editing ◆':'Edit draft ◆';if(edit)draft.focus()}
const game=$('#game'),screen=$('#game canvas'),g=screen.getContext('2d')
let x,y,vy,highest,cam,aim,running,keys={},prev,plats
function start(){
 if(!game.open)game.showModal()
 screen.width=innerWidth;screen.height=innerHeight
 $('#game>div').hidden=true;highest=cam=0;aim=x=.5;y=.22;vy=.018;keys={};running=true;prev=performance.now()
 plats=Array.from({length:41},(_,i)=>.5+.32*Math.sin(i*1.58))
 requestAnimationFrame(jump)
}
$('#play').onclick=$('#again').onclick=start
game.onclose=()=>running=false
screen.onpointermove=screen.onpointerdown=e=>aim=e.clientX/innerWidth
onkeydown=e=>{if(game.open){keys[e.key]=true;if(e.key.startsWith('Arrow'))e.preventDefault()}}
onkeyup=e=>keys[e.key]=false
function jump(now){
 if(!running)return
 let dt=Math.min(2,(now-prev)/16.67);prev=now
 let w=screen.width,h=screen.height
 if(keys.ArrowLeft||keys.ArrowRight)aim=x+(keys.ArrowLeft?-.13:.13)
 x=cl(x+(aim-x)*.135*dt)
 let before=y;vy-=.00064*dt;y+=vy*dt;cam=Math.max(cam+.00062*dt,y-.59)
 g.fillStyle=dark;g.fillRect(0,0,w,h);g.fillStyle=paper
 plats.forEach((a,i)=>{
 let b=.22+i*.167,q=(1-b+cam)*h
 if(before>=b&&y<=b&&Math.abs(x-a)<.107){vy=.018;y=b;highest=Math.max(highest,i)}
 g.beginPath();g.moveTo((a-.09)*w,q);g.lineTo((a+.09)*w,q);g.lineTo((a+.09)*w-9,q+10);g.lineTo((a-.09)*w-9,q+10);g.fill()
 })
 g.fillStyle=red;g.save();g.translate(x*w,(1-y+cam)*h-13);g.rotate(Math.PI/4);g.fillRect(-10,-10,20,20);g.restore()
 g.beginPath();g.moveTo(0,h);for(let i=0;i<=w+20;i+=10)g.lineTo(i,h*.935+i%20+6*Math.sin(now/240+i/50));g.lineTo(w,h);g.fill()
 $('#score').textContent=highest+' of 40'
 if(y-cam<.06||highest===40){running=false;$('#game>div').hidden=false;$('#game h2').textContent=highest===40?'You reached the top.':'The red caught you on '+highest+'.'}else requestAnimationFrame(jump)
}
