const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)]
const icons={
sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4',
moon:'M21 14A9 9 0 0 1 10 3 9.3 9.3 0 1 0 21 14Z',
file:'M14 2H5v20h14V7l-5-5v6h5M8 12h8m-8 4h6',
mail:'M4 4h16q2 0 2 2v12q0 2-2 2H4q-2 0-2-2V6q0-2 2-2ZM2 6l10 7L22 6',
layers:'M2 7l10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5',
rotate:'M8 8C-4 10 2 17 12 17c13 0 13-8 2-9m3-3-3 3 3 3M12 15v4',
menu:'M3 6h18M3 12h18M3 18h18',
copy:'M8 8h13v13H8ZM4 16H3V3h13v1',
github:'M9 22v-3.5c-3.5 1.1-4.2-1.4-4.2-1.4-.6-1.5-1.6-1.9-1.6-1.9M15 22v-3.6c0-1-.2-1.6-.8-2.2 3.1-.35 6.3-1.5 6.3-6.7 0-1.45-.5-2.6-1.4-3.5.15-.4.6-1.8-.16-3.6 0 0-1.15-.36-3.92 1.38a14 14 0 0 0-6 0C6.2 2 5.1 2.4 5.1 2.4 4.3 4.2 4.8 5.6 5 6a5.1 5.1 0 0 0-1.4 3.5c0 5.2 3.1 6.35 6.25 6.7-.52.48-.85 1.15-.85 2.3',
linkedin:'M3 9h4v12H3ZM5 3a1.85 1.85 0 1 1 0 3.7A1.85 1.85 0 1 1 5 3ZM11 9h3.5v1.7C17 7.2 21.5 8.6 21.5 13v8H18v-7q0-2.2-1.7-2.2-1.8 0-1.8 2.3V21H11Z',
heart:'M2 11C-1 3 8 0 12 6c5-7 14-2 9 6l-9 9-6-6M1 12h6l2-3 3 6 2-4h4',
shield:'M12 2 3 6v6q1 6 9 10 8-4 9-10V6ZM8 12l3 3 5-6',
spark:'M10 3Q10 12 1 12q9 0 9 10 0-10 10-10-10 0-10-9ZM19 1v6m-3-3h6M19 17v5m-2.5-2.5h5',
chart:'M3 3v18h18M7 17v-4m5 4v-7m5 7V7M6 8l5-4 3 1 5-3'
}
const icon=n=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[n]+'"/></svg>'
all('[data-icon]').forEach(el=>el.insertAdjacentHTML('afterbegin',icon(el.dataset.icon)))
all('.socials').forEach(el=>el.innerHTML=[['github','GitHub','https://github.com/amrrish27'],['linkedin','LinkedIn','https://www.linkedin.com/in/m-amrrish-roshan-701172381/'],['mail','Email','mailto:amrrishroshan27@gmail.com']].map(([i,name,url])=>'<a aria-label="'+name+'" href="'+url+'" target="_blank">'+icon(i)+'</a>').join(''))
const projects=[
['Aurex','Aura-Health','React · TypeScript · Supabase','I wanted to see how a rough night’s sleep lined up with energy the next day. Aurex brings Google Fit activity and heart rate data together with personal mood and fatigue check-ins.'],
['ShadowTrace','ShadowTrace','FastAPI · React · PostgreSQL','Which API routes are missing from the docs? I built ShadowTrace during my HackHalt internship to compare documented routes with those found in app files and show the evidence behind each finding.'],
['ROSE-OV','ROSE-OV','Electron · Gemini · Windows','I built a floating assistant so I could ask questions about the code on my screen without switching windows. A keyboard shortcut brings it up, and Gemini streams the answer over my workspace.'],
['FounderFlow','Founder-Flow','Python · FastAPI · Random Forest','I wanted to know what influenced a startup exit prediction. FounderFlow lets me inspect the model’s most important features and check its performance alongside the prediction.']]
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
for(const [name,repo,stack,desc] of projects){
 const node=document.createElement('article')
 node.className='card'
 node.innerHTML='<div><h3>'+name+'</h3><small>'+stack+'</small></div><p>'+desc+'</p><a target="_blank" href="https://github.com/amrrish27/'+repo+'">View on GitHub</a>'
 $('#work').append(node)
}
let skills=['Python|I use Python for API development, automation and machine learning.','C|Working with pointers and memory taught me how data is stored.','C++|I use C++ for data structures and algorithm practice.','Java|Object-oriented programming and problem solving.','JavaScript|I use JavaScript for browser interactions and server-side logic.','SQL|Writing queries and designing relational databases.','HTML|Structuring pages and forms for the web.','CSS|Responsive layouts, transitions and interactive designs.','React|I built the ShadowTrace dashboard with React and TypeScript.','Node.js|I use Node.js and Express to build backend services.','FastAPI|FastAPI powers ShadowTrace and FounderFlow’s prediction API.','Django|Building Python web applications with models and views.','Flask|Lightweight Python services and prototypes.','MongoDB|Working with document-based application data.','Git|Tracking changes and collaborating through GitHub.','Linux|My environment for CTF practice and command-line tools.','Burp Suite|Inspecting HTTP traffic in security labs.','Docker|Packaging services and running local development environments.']
const keys='QWERTYASDFGHZXCVBN'
function choose(i){
 all('#board button').forEach((el,j)=>{el.classList.toggle('on',i===j);el.setAttribute('aria-pressed',i===j)})
 const [name,desc]=skills[i].split('|')
 $('#skill').innerHTML='<h3>'+name+'</h3><p>'+desc+'</p>'
}
skills.forEach((s,i)=>{let key=document.createElement('button');key.innerHTML='<small>'+keys[i]+'</small>'+s.split('|')[0];key.onclick=key.onfocus=key.onpointerenter=()=>choose(i);$('#board').append(key)})
choose(0)
onkeydown=e=>{
 if(e.key==='Escape')toggle(false)
 if(e.target.closest('input,textarea')||e.ctrlKey||e.altKey||e.metaKey||e.key.length!==1)return
 const r=$('#board').getBoundingClientRect(),k=keys.indexOf(e.key.toUpperCase())
 if(r.top<innerHeight&&r.bottom>0&&k>=0)choose(k)
}
function toggle(open){$('nav').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open)}
$('#menu').onclick=()=>toggle(!$('nav').classList.contains('open'))
all('a').forEach(a=>a.addEventListener('click',()=>toggle(false)))
$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText('amrrishroshan27@gmail.com');$('#copy').textContent='✓';setTimeout(()=>$('#copy').innerHTML=icon('copy'),1800)}catch{prompt('Copy email','amrrishroshan27@gmail.com')}}
const sections=all('section'),links=all('nav a')
function scrollUpdate(){
 $('header').classList.toggle('stuck',scrollY>20)
 let idx=sections.findLastIndex(s=>s.getBoundingClientRect().top<innerHeight*.38)
 if(scrollY+innerHeight>=document.documentElement.scrollHeight-3)idx=5
 links.forEach((a,i)=>a.classList.toggle('active',i===idx))
}
onscroll=scrollUpdate;scrollUpdate()
const observer=new IntersectionObserver(rows=>rows.forEach(r=>{if(r.isIntersecting)r.target.classList.add('show')}))
all('.reveal').forEach(el=>observer.observe(el))
const desk=$('#studio'),frames={},picture=$('#studio img')
let angle=24,hold=0,start=null,last=24
function loadFrame(n){let im=new Image();im.src='rig/'+n+'.webp';frames[n]=im}
const display=document.createElement('canvas')
display.width=900;display.height=710
const screen2d=display.getContext('2d')
let ready=false,prevTime=0
function preload(){
 for(let d=0;d<=42;d++){loadFrame(24-d);if(d>0&&d<=24)loadFrame(24+d)}
}
if(!reduced)preload()
function turn(n){
 angle=Math.max(-18,Math.min(48,n))
 const a=Math.floor(angle),b=Math.ceil(angle),v=Math.round(angle)
 if(reduced){picture.src='rig/'+v+'.webp'}
 else{
  if(!frames[a]?.naturalWidth||!frames[b]?.naturalWidth)return
  if(!ready){picture.replaceWith(display);ready=true}
  screen2d.clearRect(0,0,900,710)
  screen2d.globalAlpha=1-(angle-a)
  screen2d.drawImage(frames[a],0,0)
  if(b!==a){
   screen2d.globalCompositeOperation='lighter'
   screen2d.globalAlpha=angle-a
   screen2d.drawImage(frames[b],0,0)
   screen2d.globalCompositeOperation='source-over'
  }
 }
 if(last!==v){desk.setAttribute('aria-valuenow',v);last=v}
}
desk.onpointerdown=e=>{desk.setPointerCapture(e.pointerId);start=[e.clientX,angle];hold=Infinity}
desk.onpointermove=e=>{if(start)turn(start[1]+(e.clientX-start[0])*92/desk.clientWidth)}
desk.onlostpointercapture=()=>{start=null;hold=performance.now()+4500}
desk.onkeydown=e=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();turn(e.key==='Home'?-18:e.key==='End'?48:angle+(e.key==='ArrowLeft'?-4:4));hold=performance.now()+6000}}
let x=innerWidth/2,y=innerHeight/2,xx=x,yy=y
const cursor=$('#cursor'),dot=$('#dot')
let follow=()=>{}
if(!reduced&&matchMedia('(pointer:fine) and (min-width:769px)').matches){
 const hide=()=>document.body.classList.remove('custom')
 document.addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse'||e.target.closest('input,textarea'))return hide()
  x=e.clientX;y=e.clientY
  if(!document.body.classList.contains('custom')){xx=x;yy=y;document.body.classList.add('custom')}
  dot.style.translate=x+'px '+y+'px'
  cursor.className=e.target.closest('#studio,#earth')?'turn':e.target.closest('a,button,summary')?'link':''
 })
 document.documentElement.addEventListener('mouseleave',hide)
 window.addEventListener('blur',hide)
 document.addEventListener('pointerdown',()=>cursor.classList.add('down'))
 document.addEventListener('pointerup',()=>cursor.classList.remove('down'))
 follow=dt=>{
  const ease=1-Math.exp(-dt/49)
  xx+=(x-xx)*ease;yy+=(y-yy)*ease
  cursor.style.translate=xx+'px '+yy+'px'
 }
}
const roles=['Full-stack Developer','Cybersecurity Enthusiast','CTF Player']
let i=0
async function type(){
 const delay=n=>new Promise(r=>setTimeout(r,n)),el=$('#role')
 while(!reduced){
 await delay(3600)
 while(el.textContent){el.textContent=el.textContent.slice(0,-1);await delay(29)}
 i=(i+1)%roles.length
 for(const ch of roles[i]){el.textContent+=ch;await delay(67)}
 }
}
type()
let audio
$('#sound').onclick=async()=>{
 if(!audio){
 audio=new AudioContext()
 for(const [idx,hz] of [110,164.81,220.5,277.18,329.63,493.88].entries()){
 const o=audio.createOscillator(),g=audio.createGain(),l=audio.createOscillator(),depth=audio.createGain()
 o.frequency.value=hz;g.gain.value=.019/(idx+1);l.frequency.value=.056+idx*.017;depth.gain.value=g.gain.value*.94;l.connect(depth).connect(g.gain);o.connect(g).connect(audio.destination);o.start();l.start()
 }
 await audio.resume()
 }else if(audio.state==='running')await audio.suspend();else await audio.resume()
 $('#sound').setAttribute('aria-pressed',audio.state==='running')
}
const sky=$('#space'),wave=$('#waves'),ctx=sky.getContext('2d'),w=wave.getContext('2d')
let W,H,wh,stars=[],lastTime=0
function resize(){
 const d=Math.min(devicePixelRatio,1.25)
 W=innerWidth;H=innerHeight;wh=$('#home').offsetHeight
 for(let c of [sky,wave]){c.width=W*d;c.height=(c===sky?H:wh)*d;c.getContext('2d').scale(d,d)}
 stars=Array.from({length:Math.ceil(W*H/2050)},()=>[Math.random()*W,Math.random()*H,Math.random()**3*1.25+.32,Math.random()*6.28])
 paint(0)
}
function paint(ms){
 let t=ms/1000
 ctx.clearRect(0,0,W,H)
 for(let [a,b,r,f] of stars){
 let cx=(a+(x/W-.5)*r*18+W)%W,cy=(b+H+(y/H-.5)*r*18-t*r*1.15%H+H)%H
 ctx.globalAlpha=.52+.31*Math.sin(f+t*.83)
 ctx.fillStyle=f>3.8?'#ae91ff':'#e2e5ff'
 ctx.beginPath();ctx.arc(cx,cy,r,0,7);ctx.fill()
 if(r>1.46){ctx.fillRect(cx-.38,cy-r*3,.76,r*6);ctx.fillRect(cx-r*3,cy-.38,r*6,.76)}
 }
 if(scrollY<wh){
 w.clearRect(0,0,W,wh)
 w.save();w.scale(W,wh);w.lineWidth=.78/W
 for(let side of [0,1]){
 w.save();if(side){w.translate(1,0);w.scale(-1,1)}
 for(let j=0;j<44;j++){
 let q=j/43,s=.035*Math.sin(t*.32+q*3)
 w.strokeStyle='rgba('+(side?'110,78,244':'142,72,251')+','+(.13+q*.32)+')'
 w.beginPath();w.moveTo(-.08,(side?.31:.55)+q*.46+s)
 w.bezierCurveTo(.10,.99+s-q*.16,.20,.94+q*.24,.45,1.06+q*.03+s)
 w.stroke()
 }
 w.restore()
 }
 w.restore()
 }
}
function animate(ms){
 const dt=Math.min(56,ms-prevTime);prevTime=ms
 follow(dt)
 if(ms>hold&&scrollY<40){const goal=21+12*Math.sin(ms*.00083+.3);turn(angle+(goal-angle)*(1-Math.exp(-dt/135)))}
 if(ms-lastTime>33){

 if(scrollY<wh)paint(ms);lastTime=ms
 }
 requestAnimationFrame(animate)
}
onresize=resize;resize()
if(!reduced)requestAnimationFrame(animate)
else addEventListener('scroll',()=>paint(0))
