"use strict";
const messageForm=$('#message')
messageForm.onsubmit=e=>{
 e.preventDefault()
 const fields=new FormData(messageForm),name=fields.get('name').trim(),email=fields.get('email').trim(),text=fields.get('message').trim()
 if(!name||!text){$('#draft').textContent='Please enter your name and a message.';return}
 const url='mailto:amrrishroshan27@gmail.com?subject='+encodeURIComponent('Portfolio enquiry from '+name)+'&body='+encodeURIComponent(text+'\n\n'+name+'\n'+email)
 $('#draft').textContent='Send from your email app. If it didn’t open, copy my address below.'
 location.href=url
}
if(!reduced){
 const film=$('#film'),launch=$('#launch'),home=$('#home'),visual=$('.visual'),intro=$('.intro'),bits=all('#waves')
 const clamp=n=>Math.min(1,Math.max(0,n))
 function ease(n){n=clamp(n);return n*n*(3-2*n)}
 let travel,shiftX,shiftY,end,requested=false,homeHidden=false,dimensions=[],mx=.5,my=.5,tx=.5,ty=.5,pt=performance.now()
 const flight=createFlight($('#flight'))
 function measure(){
  travel=Math.max(1,launch.offsetHeight-home.offsetHeight)
  shiftX=innerWidth*.5-visual.offsetLeft-visual.offsetWidth*.38
  shiftY=innerHeight*.5-visual.offsetTop-visual.offsetHeight*.35
  end=$('#contact').offsetTop-innerHeight*.12
  dimensions=all('.reveal').map(el=>[el.offsetTop,el.offsetHeight])
  flight.resize()
  queue()
 }
 addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){mx=e.clientX/innerWidth;my=e.clientY/innerHeight;queue()}},{passive:true})
 function update(){
  requested=false
  const now=performance.now(),dt=Math.min(.15,(now-pt)/1000);pt=now;tx+=(mx-tx)*Math.min(1,dt*3.5);ty+=(my-ty)*Math.min(1,dt*3.5)
  const h=innerHeight,top=scrollY,p=clamp(top/travel)
  const z=ease(p/.75),out=ease((p-.3)/.34);document.documentElement.style.setProperty('--px',((tx-.5)*10)+'px');document.documentElement.style.setProperty('--py',((ty-.5)*8)+'px')
  if(p<.66||!homeHidden){
   homeHidden=p>=.66
   if(p>.002)visual.style.animation="none"
   visual.style.transform='translate3d('+shiftX*z+'px,'+shiftY*z+'px,0) scale('+Math.pow(5,z)+')'
   visual.style.opacity=1-out
   intro.style.transform='translateY('+(-110*z)+'px)'
   intro.style.opacity=1-ease(p/.38)
   for(const child of bits)child.style.opacity=1-ease(p/.26)
   home.style.pointerEvents=p>.35?'none':''
  }
  const target=clamp((top-travel*.35)/(end-travel*.35))
  let shade=0
  for(const [y,height] of dimensions)shade=Math.max(shade,ease((top+h-y)/(.68*h))*ease((y+height-top)/(.64*h)))
  const opacity=ease((p-.24)/.35)*(1-shade*.46-.36*ease((target-.92)/.08))
  film.style.opacity=opacity
  flight.move(target,top,opacity>.01)
 }
 function queue(){if(!requested){requested=true;requestAnimationFrame(update)}}
 addEventListener('scroll',queue,{passive:true})
 addEventListener('resize',measure)
 addEventListener('load',measure)
 $('details').addEventListener('toggle',measure)
 new ResizeObserver(measure).observe($('main'))
 measure()
}

// One composited orbital scene with a bounded particle budget.
function createFlight(canvas){
 const layer=$('#orbit'),ctx=canvas.getContext('2d')
 // Small textured planets ride the same camera as the original particle field.
 const bodies=[
   ['mars',.209,.127,.018,3.95,.20],
   ['earth_daymap',.252,.152,.023,5.43,.159],
   ['neptune',.297,.187,.024,1.06,.125],
   ['saturn',.341,.205,.025,2.65,.102],
   ['jupiter',.392,.231,.037,.08,.08]
 ].map(([name,a,b,r,phase,rate])=>{
    const image=new Image()
    image.src=typeof planetMaps==='undefined'?name+'.webp':planetMaps[name]
    return {image,a,b,r,phase,rate,ring:name==='saturn'}
 })
 function orbitPlanets(size,angle,cx,cy,p,clock,exit){
   const radius=small?Math.min(size,w*1.42):size
   const plane=angle-.17
   ctx.save();ctx.translate(cx,cy);ctx.rotate(plane)
   for(const body of bodies){
     const {image,a,b,r,phase,rate,ring}=body
     if(!image.naturalWidth)continue
     const t=phase+rate*clock+p*5.3
     const x=Math.cos(t)*a*radius,depth=Math.sin(t),y=depth*b*radius
     const width=radius*r*(ring?6.25:2.3)
     // A planet crossing the far side disappears behind the event horizon.
     const occlusion=depth<0?smooth(between(Math.hypot(x,y)/size,.134,.167)):1
     ctx.globalAlpha=occlusion*(.88+depth*.12)*(1-.70*exit)
     ctx.save();ctx.translate(x,y);ctx.rotate(-plane)
     ctx.drawImage(image,-width/2,-width/2,width,width);ctx.restore()
   }
   ctx.restore()
 }

 const palette=['#a68aff','#58dfff','#8951ff','#dba4ff','#f9f4ff']
 let w,h,span,small,active=false,last=0,position=0,drift=0,pace=0,raf=0,clock=0,previous=0
 let stars=[],samples=0,quality=1
 const between=(x,a,b)=>Math.max(0,Math.min(1,(x-a)/(b-a)))
 const smooth=x=>x*x*(3-2*x)
 function resize(){
  w=innerWidth;h=innerHeight;small=w<=800
  span=Math.hypot(w,h)*.68
  const ratio=Math.min(1.18,Math.sqrt(1650000/(w*h)))*quality
  canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio)
  ctx.setTransform(ratio,0,0,ratio,0,0)
  stars=Array.from({length:small?190:390},(_,i)=>{
   const a=Math.random()*6.283
   return [Math.cos(a),Math.sin(a),Math.random(),.45+Math.random()*1.1,i%5]
  })

 }
 function move(p,y,on){
  pace=Math.min(3.3,pace+Math.min(1,Math.abs(y-previous)/95))
  previous=y;position=p
  if(active===on)return
  active=on
  if(on){last=0;raf=requestAnimationFrame(frame)}
  else cancelAnimationFrame(raf)
 }
 function frame(now){
  if(!active)return
  const delta=last?now-last:16
  if(delta<12){raf=requestAnimationFrame(frame);return}
  if(delta>31&&delta<110)samples++;else samples=Math.max(0,samples-.5)
  if(samples>20&&quality>.68){quality=.67;resize()}
  const dt=Math.min(44,delta)*.001
  last=now;clock+=dt
  pace*=Math.exp(-5*dt)
  drift+=dt*(.26+pace*.29)
  const p=position, experience=smooth(between(p,.36,.54)), exit=smooth(between(p,.62,.84))
  const cx=w*(.52+.20*experience-.23*exit+.032*Math.sin(clock*.57+p*13))
  const cy=h*(.47+.08*Math.sin(p*19+clock*.34)+.06*experience)
  const size=Math.max(h*1.10,w*.79)*(.76+.08*Math.cos(12*p)+.012*Math.sin(clock*.8))
  const angle=.14*Math.sin(clock*.42)+p*1.07-.66*experience-.13
  layer.style.transform='translate3d('+(cx-w*.5)+'px,'+(cy-w*.2814)+'px,0) rotate('+angle+'rad) scale('+(size/w)+')'
  layer.style.opacity=.60-.30*exit
  ctx.clearRect(0,0,w,h)
  ctx.save();ctx.translate(cx,cy);ctx.rotate(angle)
  // Particles orbit on the tilted accretion disk.
  ctx.lineWidth=1.25
  for(let j=0;j<3;j++){
   ctx.strokeStyle=palette[j];ctx.globalAlpha=.32*(1-exit);ctx.beginPath()
   for(let i=j;i<90;i+=3){
    const r=size*(.149+.16*((i*.381)%1)**2),a=clock*(1.95-i%7*.14)+i*7.03+p*20
    const b=a-.044-(i%4)*.019
    function point(t,first){
     const x=Math.cos(t)*r,y=Math.sin(t)*r*.17-.159*x
     if(first)ctx.moveTo(x,y);else ctx.lineTo(x,y)
    }
    if(Math.sin(a)<0&&Math.abs(Math.cos(a)*r)<size*.145)continue
    point(a,true);point(b,false)
   }
   ctx.stroke()
  }
  ctx.restore()
  const speed=drift+position*4.5
  for(let col=0;col<5;col++){
   ctx.strokeStyle=palette[col];ctx.lineWidth=col===4?1.6:1.1;ctx.globalAlpha=.56-.12*exit
   ctx.beginPath()
   for(let i=col;i<stars.length*quality;i+=5){
    const [dx,dy,seed,rate]=stars[i]
    const t=(seed+speed*rate)%1
    const r=(.09+t*t)*span
    if(r<size*.14&&exit<.65)continue
    const a=cx+dx*r,b=cy+dy*r
    if(a<0||a>w||b<0||b>h)continue
    const end=r+1.5+(rate*rate*t*t*(17+pace*22))
    ctx.moveTo(a,b);ctx.lineTo(cx+dx*end,cy+dy*end)
   }
   ctx.stroke()
  }
  orbitPlanets(size,angle,cx,cy,p,clock,exit)
  ctx.globalAlpha=1
  raf=requestAnimationFrame(frame)
 }
 return {resize,move}
}

;(function(){
 const r=new IntersectionObserver(rows=>{
   for(const entry of rows){
     if(!entry.isIntersecting)continue
     const title=entry.target
     r.unobserve(title)
     if(reduced||entry.boundingClientRect.top<0)continue
     const label=title.innerText.replace(/\n/g,' ')
     title.setAttribute('aria-label',label)
     const frag=document.createDocumentFragment()
     let at=0
     const code='01:<>#@+%'
     for(const [j,line] of title.innerText.split('\n').entries()){
       if(j)frag.append(document.createElement('br'))
       for(const [i,word] of line.split(' ').entries()){
         if(i)frag.append(' ')
         const span=document.createElement('span')
         span.className='word';span.setAttribute('aria-hidden','true')
         for(const c of word){
           const letter=document.createElement('i')
           letter.textContent=c
           if(c==='.')letter.className='stop'
           letter.dataset.code=code[at%code.length]
           letter.style.setProperty('--delay',at++*(Math.min(124,1910/label.length))+'ms')
           const spark=document.createElement('b');spark.className='spark'
           letter.append(spark);span.append(letter)
         }
         frag.append(span)
       }
     }
     title.replaceChildren(frag)
     title.classList.add('strike')
     setTimeout(()=>{title.classList.remove('strike');title.querySelectorAll('.spark').forEach(el=>el.remove())},3050)
   }
 },{threshold:.25,rootMargin:'0px 0px -7% 0px'})
 all('h2').forEach(el=>r.observe(el))
})()
