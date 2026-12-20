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
 const film=$('#film'),launch=$('#launch'),home=$('#home'),visual=$('.visual'),intro=$('.intro'),bits=all('.scroll,.hint,#sound,#waves')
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
 const palette=['#a68aff','#58dfff','#8951ff','#dba4ff','#f9f4ff']
 let w,h,span,small,active=false,last=0,position=0,drift=0,pace=0,raf=0,clock=0,previous=0
 let stars=[],rails=[],samples=0,quality=1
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
  rails=Array.from({length:small?12:28},(_,i)=>{
   const side=i%2?1:-1,depth=.35+Math.random()*.65
   return [side,depth,.56+Math.random()*.5,Math.random(),i%3]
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
  // Traces and traveling pulses on the perspective grid.
  const intensity=(1-smooth(between(p,.22,.49)))*.92+.08
  if(intensity>.09)for(const [sign,depth,r,offset,id] of rails){
   const x0=cx+sign*w*(depth-.16)*.15,y0=cy+h*.11
   const x1=cx+sign*w*r*.55,y1=h*(.72+.36*depth)
   const k=.36+.38*offset,mx=x0+(x1-x0)*k,my=y0+(y1-y0)*k,s=sign*w*.055
   ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(mx,my);ctx.lineTo(mx+s,my);ctx.lineTo(x1+s,y1)
   ctx.strokeStyle=palette[id];ctx.globalAlpha=.62*intensity;ctx.lineWidth=1.3;ctx.stroke()
   ctx.globalAlpha=.13*intensity;ctx.lineWidth=6;ctx.stroke()
   const t=(offset+drift*1.42+p*5)%1
   const x=x0+(x1-x0)*t+s*between(t,k-.025,k+.025),y=y0+(y1-y0)*t
   ctx.globalAlpha=intensity;ctx.fillStyle=palette[id];ctx.fillRect(x-2,y-1,5,2)
  }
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
  ctx.globalAlpha=1
  raf=requestAnimationFrame(frame)
 }
 return {resize,move}
}
