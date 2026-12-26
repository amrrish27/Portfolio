;(()=>{
 const el=$('#earth'),pin=$('.city')
 const rad=Math.PI/180,tilt=11*rad,start=76
 let angle=start,active=false,raf=0,drag=null,time=0,hold=0,cloud=0
 let draw=null,ready=false,gl=null,models,prevAngle
 const smooth=(x,a,b)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)}
 // Project the map, clouds, night lights and city at the same viewing latitude.
 function city(){
   const lon=(80.27-angle)*rad,lat=13.08*rad
   const x=Math.sin(lon)*Math.cos(lat),v=Math.cos(lon)*Math.cos(lat)
   const y=Math.sin(tilt)*v-Math.cos(tilt)*Math.sin(lat)
   const z=Math.cos(tilt)*v+Math.sin(tilt)*Math.sin(lat)
   pin.style.opacity=smooth(z,.15,.42)
   pin.style.left=(50+x*44.45)+'%'
   pin.style.top=(50+y*44.45)+'%'
   pin.classList.toggle('west',x>.45)
   const display=Math.round((angle+540)%360-180)
   if(prevAngle!==display){el.setAttribute('aria-valuenow',display);prevAngle=display}
 }
 function accelerated(){
  const vs=`#version 300 es
  out vec2 xy;
  void main(){
   vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);
   xy=p*vec2(1.125,-1.125);gl_Position=vec4(p,0.,1.);
  }`
  const fs=`#version 300 es
  precision highp float;
  uniform sampler2D surface,night,clouds;
  uniform vec2 spin;
  in vec2 xy;
  out vec4 outColor;
  void main(){
   float r=length(xy);
   if(r>1.002)discard;
   float z=sqrt(max(0.,1.-r*r));
   vec3 n=vec3(xy,z),sun=normalize(vec3(-.85,-.58,.50));
   float dotNL=dot(n,sun),day=smoothstep(-.18,.22,dotNL),bright=pow(max(0.,dotNL),.56);
   vec2 uv=vec2(.5+(atan(n.x,.190809*n.y+.981627*z)+spin.x)/6.2831853,.5+asin(clamp(.981627*n.y-.190809*z,-1.,1.))/3.14159265);
   vec3 land=texture(surface,uv).rgb;
   float water=smoothstep(.025,.14,land.b-land.r);
   vec2 wind=vec2(spin.y,0.);
   float cloud=texture(clouds,uv+wind).r;
   float shadow=texture(clouds,uv+wind-vec2(.0017,.002)).r;
   float spec=pow(max(0.,dot(normalize(sun+vec3(0,0,1)),n)),44.)*water;
   vec3 sunlight=land*vec3(1.05,1.04,1.)*(.30+bright*.97)+vec3(.45,.58,.66)*spec*.62;
   sunlight*=1.-shadow*.27;
   vec3 col=vec3(.004,.012,.033)+land*vec3(.075,.10,.16);
   vec3 lamps=texture(night,uv).rgb;
   col+=lamps*vec3(2.25,1.70,1.18);
   col=mix(col,sunlight,day);
   col=mix(col,vec3(.42,.52,.68)*(.2+.68*day+.89*bright),smoothstep(.035,.90,cloud)*.86);
   // A neutral, antialiased limb. No painted outline or halo.
   col+=vec3(.026,.030,.035)*day;
   float alpha=1.-smoothstep(.998,1.002,r);
   outColor=vec4(col,alpha);
  }`
  const pr=gl.createProgram()
  for(const [type,src] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){
    const shader=gl.createShader(type);gl.shaderSource(shader,src);gl.compileShader(shader)
    if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader))
    gl.attachShader(pr,shader)
  }
  gl.linkProgram(pr)
  if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pr))
  gl.useProgram(pr)
  models.forEach((img,i)=>{
    gl.activeTexture(gl.TEXTURE0+i)
    gl.bindTexture(gl.TEXTURE_2D,gl.createTexture())
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img)
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)
    gl.generateMipmap(gl.TEXTURE_2D)
    gl.uniform1i(gl.getUniformLocation(pr,['surface','night','clouds'][i]),i)
  })
  const spin=gl.getUniformLocation(pr,'spin')
  return ()=>{
    gl.viewport(0,0,el.width,el.height)
    gl.clear(gl.COLOR_BUFFER_BIT)
    gl.uniform2f(spin,angle*rad,cloud);gl.drawArrays(gl.TRIANGLES,0,3)
  }
 }
 // Cache the mapping and illumination once for browsers without WebGL.
 function software(){
  const ctx=el.getContext('2d')
  const [day,night,clouds]=models.map(im=>{
    const cv=document.createElement('canvas');cv.width=2048;cv.height=1024
    const c=cv.getContext('2d');c.drawImage(im,0,0,2048,1024)
    return c.getImageData(0,0,2048,1024).data
  })
  const size=el.width,N=size*size,step=2.25/size
  const uv=new Int32Array(N),lit=new Float32Array(N),dark=new Float32Array(N)
  const haze=new Float32Array(N),fog=new Float32Array(N),offsets=new Int32Array(N)
  const image=ctx.createImageData(size,size),buf=image.data
  let count=0
  for(let v=0;v<size;v++)for(let u=0;u<size;u++){
   const x=(u+.5-size*.5)*step,y=(v+.5-size*.5)*step,r=Math.hypot(x,y),k=(u+size*v)*4
   if(r>1)continue
   const z=Math.sqrt(Math.max(0,1-r*r)),dot=(-.85*x-.58*y+.5*z)/1.145
   const d=smooth(dot,-.18,.22),light=Math.pow(Math.max(0,dot),.56)
   const lon=Math.atan2(x,.190809*y+.981627*z),lat=Math.asin(.981627*y-.190809*z)
   offsets[count]=k;buf[k+3]=255
   uv[count]=((Math.min(1023,512+lat*1024/Math.PI)|0)<<11)|((1024+lon*1024/Math.PI)&2047)
   lit[count]=d*(.31+light*.99)+(1-d)*.10
   dark[count]=1-d;fog[count]=.12+.35*d+.42*light
   haze[count]=d*.038
   count++
  }
  // The fallback samples whole texels. Reuse the bitmap between texel changes.
  let lastTurn=-1,lastBreeze=-1
  return ()=>{
   const turn=Math.round(angle*2048/360),breeze=Math.round(cloud*2048)
   if(lastTurn===turn&&lastBreeze===breeze)return
   lastTurn=turn;lastBreeze=breeze
   for(let i=0;i<count;i++){
     const u=uv[i]+turn,row=uv[i]&~2047,m=(row+(u&2047))*4,k=offsets[i]
     const a=clouds[(row+((u+breeze)&2047))*4]/255
     const l=lit[i]*(1-.79*a),q=dark[i]*(1-.58*a)
     const sh=a*fog[i],edge=haze[i]
     buf[k]=day[m]*l+night[m]*q*2.25+sh*234+edge*175+q
     buf[k+1]=day[m+1]*l+night[m+1]*q*1.7+sh*248+edge*192+q*3
     buf[k+2]=day[m+2]*l+night[m+2]*q*1.18+sh*270+edge*215+q*9
   }
   ctx.putImageData(image,0,0)
  }
 }
 function schedule(){if(active&&draw&&!raf&&!document.hidden)raf=requestAnimationFrame(tick)}
 function render(){if(draw){draw();city()}}
 function tick(now){
   raf=0
   if(!active||document.hidden||!draw)return
   const elapsed=time?Math.min(now-time,75):0
   time=now
   if(!reduced&&drag===null&&now>hold){
    angle=(angle+.0023*elapsed)%360
    cloud+=elapsed*.00000064
    render()
   }
   if(!reduced)schedule()
 }
 function resolution(){
   const d=gl?Math.min(1056,Math.max(448,Math.round(el.clientWidth*Math.min(1.6,devicePixelRatio*1.25)))):(innerWidth<=640?416:560)
   if(el.width!==d||!draw){el.width=el.height=d;if(!gl)draw=software()}
   render()
 }
 async function init(){
   const urls=typeof earthMaps==='undefined'?['textures/web/earth_daymap.webp','textures/earth_nightmap.jpg','textures/web/earth_clouds.webp']:earthMaps
   models=await Promise.all(urls.map(async src=>{const img=new Image();img.src=src;await img.decode();return img}))
   const test=el.getContext('webgl2',{alpha:true,antialias:false,powerPreference:'low-power',depth:false,premultipliedAlpha:false})
   if(test){gl=test;draw=accelerated()}
   resolution()
   new ResizeObserver(resolution).observe(el)
   schedule()
 }
 new IntersectionObserver(([entry])=>{
    if(entry.isIntersecting&&!ready){ready=true;init()}
 },{rootMargin:'90% 0px'}).observe(el)
 new IntersectionObserver(([entry])=>{active=entry.isIntersecting;time=0;if(active){render();schedule()}}).observe(el)
 document.addEventListener('visibilitychange',()=>{time=0;schedule()})
 el.addEventListener('webglcontextlost',e=>{e.preventDefault();draw=null})
 el.addEventListener('webglcontextrestored',()=>{draw=accelerated();render();schedule()})
 function steer(value){angle=(value%360+360)%360;hold=performance.now()+4500;render()}
 el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);drag={x:e.clientX,a:angle}}
 el.onpointermove=e=>{if(drag)steer(drag.a-(e.clientX-drag.x)*153/el.clientWidth)}
 el.onlostpointercapture=()=>{drag=null;hold=performance.now()+2700}
 el.onkeydown=e=>{
   if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){
    e.preventDefault();steer(e.key==='Home'?start:e.key==='End'?180:angle+(e.key==='ArrowLeft'?8:-8))
   }
 }
})()
