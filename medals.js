;(()=>{
 const colors=[
  ['#361309','#894018','#f29338','#ffda83','#fff7d1','#ff9957'],
  ['#200e3b','#5933a0','#9862ee','#cfabff','#fcf2ff','#bc7bff'],
  ['#061f34','#175779','#44bde7','#92edff','#ecffff','#72d7ff']
 ]
 all('.medal').forEach((slot,j)=>{
  const [black,deep,mid,light,white,base]=colors[j],id='award'+j
  const p=n=>'url(#'+id+n+')'
  const grad=(n,stops,xy='x1="0" y1="0" x2=".7" y2="1"')=>'<linearGradient id="'+id+n+'" '+xy+'>'+stops.map(([pos,c])=>'<stop offset="'+pos+'" stop-color="'+c+'"/>').join('')+'</linearGradient>'
  const star=(x,y,s)=>'<path d="M0 -10 2.8 -3.3 10 -3 4.2 1.6 6 9 0 4.6 -6 9 -4.2 1.6 -10 -3 -2.8 -3.3Z" fill="'+p('gold')+'" transform="translate('+x+' '+y+') scale('+s+')"/>'
  const ring=(r,f,c='none',w=1)=>'<circle r="'+r+'" fill="'+f+'" stroke="'+c+'" stroke-width="'+w+'"/>'
  const ridge=Array.from({length:100},(_,i)=>'<path d="M-1.3 -94.5 -1 -87.5 1 -87.5 1.3 -94.5Z" transform="rotate('+3.6*i+')" fill="'+(i%2?black:white)+'" opacity="'+(i%2?.45:.65)+'"/>').join('')
  const leaves=Array.from({length:9},(_,i)=>{
    const x=7+i*10.7,y=1-i*.035
    return '<g transform="rotate('+x+') translate(0,66) scale('+y+')"><path d="M0 1Q-7 2 -13 -9Q-3 -8 0 1ZM-1 1Q-6 2 -16 5Q-10 12 -1 1Z" fill="'+p('leaf')+'"/><path d="m-1 1 -10 -8 M-2 2 -11 4" fill="none" stroke="'+white+'" stroke-width=".55"/></g>'
  }).join('')
  slot.insertAdjacentHTML('afterbegin',`<svg viewBox="-130 -115 260 253" aria-hidden="true" class="medal-art">
   <defs>
   ${grad('gold',[[0,mid],[.12,white],[.23,light],[.37,mid],[.45,deep],[.52,light],[.61,white],[.75,mid],[.85,deep],[1,light]])}
   ${grad('metal',[[0,deep],[.08,mid],[.2,white],[.4,mid],[.48,deep],[.61,black],[.72,light],[.78,white],[.94,mid],[1,deep]],'x1=".9" y1="0" x2=".11" y2="1"')}
   ${grad('leaf',[[0,light],[.32,white],[.58,light],[1,mid]],'x1="0" x2="1" y1=".6" y2=".4"')}
   ${grad('cloth',[[0,deep],[.19,base],[.28,mid],[.31,light],[.34,deep],[.51,mid],[.85,deep],[1,black]],'x1="0" x2="1" y1=".85" y2=".1"')}
   ${grad('sheen',[[0,white],[.33,mid],[.5,black],[1,black]])}
   <radialGradient id="${id}face" cx=".34" cy=".18" r=".9"><stop stop-color="${deep}"/><stop offset=".56" stop-color="${black}"/><stop offset="1" stop-color="#080711"/></radialGradient>
   <pattern id="${id}rays" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(37)"><path stroke="${white}" stroke-opacity=".17" stroke-width=".5" d="M0 0V4"/></pattern>
   <g id="${id}tail">
     <path d="M-19 43 -93 108 -62 107 -56 136 -4 81Z" fill="${p('cloth')}" stroke="${deep}"/>
     <path d="m-42 76 -34 31 7.2-.5 23-20 -16 22 3.8 16 33-44Z" fill="${black}" opacity=".6"/>
     <path d="M-80 106 -51 76M-57 125 -31 95" stroke="${light}" stroke-width="2.1" opacity=".82"/>
   </g>
   <g id="${id}branch"><path d="M-3 67A67 67 0 0 1 -66 -12" stroke="${mid}" fill="none" stroke-width="1.7"/>${leaves}</g>
   </defs>
   <use href="#${id}tail"/><use href="#${id}tail" transform="scale(-1 1)"/>
   <circle cy="4" r="100" fill="${deep}" stroke="${black}" stroke-width="3"/>
   ${ring(99,p('metal'),p('gold'),2)}
   ${ring(94,p('gold'),black,1.4)}
   ${ridge}
   ${ring(87,p('metal'),white,.85)}
   ${ring(81,black,p('gold'),2)}
   ${ring(77,p('face'),p('gold'),1.6)}
   ${ring(76,p('rays'))}
   <path d="M-72 -20A74 74 0 0 1 70 -25 Q10 -50 -72 -20" fill="${p('sheen')}" opacity=".38"/>
   <use href="#${id}branch"/><use href="#${id}branch" transform="scale(-1 1)"/>
   ${star(0,-54,1.11)}${star(-24,-48,.61)}${star(24,-48,.61)}
   <path d="M-18 43H-7L0 49 7 43H18L0 55Z M-5 40 0 36 5 40 0 44Z" fill="${p('gold')}"/>
   <path d="M-75 -67 Q-69 -68 -68 -82Q-67 -68 -58 -67Q-67 -66 -68 -52Q-69 -66 -75 -67Z" fill="white" opacity=".97"/>
   </svg>`)
 })
})()
;(()=>{
 const ns='http://www.w3.org/2000/svg'
 function draw(parent,name,w,h){
  const svg=document.createElementNS(ns,'svg')
  svg.setAttribute('viewBox','0 0 '+w+' '+h);svg.setAttribute('aria-hidden','true')
  svg.setAttribute('preserveAspectRatio','none');svg.setAttribute('class',name)
  parent.prepend(svg)
  return svg
 }
 for(const [j,item] of all('.timeline article').entries()){
  const layer=draw(item,'traces',360,178)
  for(let i=0;i<15;i++){
    const y=i*11-8,b=310-i*9,x=125-((i*37+j*16)%87)
    layer.insertAdjacentHTML('beforeend','<path d="M373 '+y+' H'+b+' l-41 41 h-'+x+' l-34 34 h-98"/><circle cx="'+(b-41-x)+'" cy="'+(y+41)+'" r="2.7" fill="var(--tint)"/>')
  }
 }
 for(const [j,item] of all('#work summary').entries()){
  const layer=draw(item,'weave',300,100)
  for(let i=0;i<22;i++){
    const k=i/21
    const variations=[
      'M-10 '+(40+50*k)+'C85 '+(14+94*k)+' 99 '+(145-55*k)+' 155 '+(39-16*k)+'S202 '+(12+65*k)+' 318 '+(69-50*k),
      'M-12 '+(10+72*k)+'Q69 '+(48+46*k)+' 116 '+(60+34*k)+'T207 '+(-25+75*k)+'T320 '+(86+80*k),
      'M-10 '+(65-64*k)+'C101 '+(63+98*k)+' 114 '+(-105+130*k)+' 170 '+(30+45*k)+'S276 '+(168-75*k)+' 312 '+(40-64*k),
      'M-14 '+(93-65*k)+'C40 '+(95-56*k)+' 83 '+(9+100*k)+' 152 '+(76-35*k)+'S227 '+(-50+102*k)+' 318 '+(43+45*k)]
    layer.insertAdjacentHTML('beforeend','<path d="'+variations[j]+'"/>')
  }
 }
})()
