// All field art is drawn on a low-resolution grid.
function brush(canvas, seed) {
  const ctx = canvas.getContext('2d');
  function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
  function rect(x,y,w,h,color){ctx.fillStyle=color;ctx.fillRect(Math.floor(x),Math.floor(y),Math.ceil(w),Math.ceil(h))}
  function poly(points,color){ctx.fillStyle=color;ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fill()}
  return {ctx,rand,rect,poly};
}
function landscape(day,snow){
  const {rect,poly,rand}=brush(document.querySelector('#land'),18);
  const storm=day===4;
  rect(0,0,480,250,storm?'#aac7ce':'#a6d6de');
  ['#bddfe1','#cce6dd','#e1e9d9','#f3e9ce'].forEach((c,i)=>rect(0,42+i*11,480,16,c));
  rect(355,18,23,22,'#fff1be');rect(352,22,29,14,'#fff1be');
  for(let i=0;i<30;i++){const x=rand()*480,y=rand()*62;rect(x,y,8+rand()*34,2,'#dbebdf');rect(x+5,y-2,8+rand()*15,2,'#dbebdf')}
  const ridge=[[0,115],[0,91]];for(let x=0;x<=480;x+=4)ridge.push([x,88+Math.floor(5*Math.sin(x/32)+rand()*3)]);ridge.push([480,115]);poly(ridge,'#8cb0b1');
  rect(0,99,480,151,'#d3e5df');
  for(let i=0;i<200;i++){let y=100+rand()*150,x=rand()*480;rect(x,y,2+rand()*16*(y/140),1+rand()*2,['#b1d0cf','#f5f4de','#c0d9d6'][i%3])}
  for(let i=0;i<60;i++){let x=i*2.3,y=100,h=3+rand()*11;poly([[x-3,y],[x,y-h],[x+3,y]],'#738f8a')}
  // Shore bank, cabin shadow, timber siding and pitched copper roof.
  poly([[0,121],[95,118],[142,130],[108,137],[0,144]],'#a2bcbb');
  poly([[27,124],[65,117],[115,131],[82,138]],'#89a9a7');
  rect(28,94,52,31,'#93674c');poly([[80,94],[98,88],[98,117],[80,125]],'#694e40');
  for(let i=0;i<6;i++)rect(29,98+i*5,50,1,'#755542');
  rect(63,101,11,24,'#584f42');rect(66,104,5,9,'#e6b96d');rect(38,101,15,12,'#564f41');rect(40,103,11,8,'#ffd58b');rect(45,103,1,8,'#916947');
  poly([[21,96],[35,74],[86,74],[101,91],[80,96]],'#9a5440');poly([[21,94],[34,72],[85,72],[72,94]],'#f9f2d9');poly([[72,94],[85,72],[101,91],[97,92],[85,79],[77,94]],'#d9e3d8');
  rect(46,64,5,15,'#806758');rect(45,63,7,3,'#5d6257');for(let i=0;i<5;i++)rect(48+i*4,59-i*4,5+i,3,'#e8ebde');
  // Sled and its runners.
  rect(106,123,15,3,'#886842');rect(109,126,2,3,'#645b4c');rect(118,126,2,3,'#645b4c');rect(104,129,20,1,'#635c50');
  for(let i=0;i<31;i++){let x=79+i*4.4,y=130+i*1.5+Math.sin(i/7)*5;rect(x,y+i%2*2,3,1,'#95b2ae')}
  [215,374].forEach((x,i)=>{let y=175;poly([[x-35,y],[x-10,y-3-snow[i]*1.4],[x+14,y-2],[x+26,y]],'#f5f4df');rect(x,y-27,2,28,'#795e49');rect(x+2,y-26,12,7,i?'#c58240':'#bd6348');rect(x+13,y-25,4,5,i?'#c58240':'#bd6348')});
  poly([[0,232],[72,222],[122,227],[179,221],[120,231],[72,226],[0,240]],'#91bfc3');
  if(storm)for(let i=0;i<140;i++)rect(rand()*480,rand()*250,2,1,'#fcf8e9');
}
function underwater(canvas,growth,plot){
  const {rect,poly,rand}=brush(canvas,311+plot);
  const w=canvas.width,h=canvas.height;
  for(let i=0;i<12;i++)rect(0,i*h/12,w,h/12+1,'hsl('+ (176+i)+' 33% '+(54-i*2.9)+'%)');
  for(let i=0;i<8;i++){let x=rand()*w;poly([[x,0],[x+7,0],[x+54,h],[x+27,h]],'#d8f6cf12')}
  for(let x=0;x<w;x+=4){let d=16+Math.round(3*Math.sin(x/17)+rand()*6);rect(x,0,4,d,'#c4d8cc');rect(x,d-3,4,4,'#97beba');if(rand()<growth/12){let n=2+rand()*growth*1.6;rect(x,d-3,3,n,'#846d39');rect(x+1,d,1,n,'#b79548')}}
  for(let i=0;i<70;i++)rect(rand()*w,25+rand()*h,1,1,'#b5dacc');
}
function microscope(canvas,focus){
  const {ctx,rect}=brush(canvas,1);rect(0,0,240,96,'#193c41');ctx.save();ctx.translate(120,48);ctx.rotate(-.26);ctx.filter='blur('+Math.abs(focus-65)/10+'px)';
  ctx.fillStyle='#d6af57';ctx.beginPath();ctx.ellipse(0,0,60,14,0,0,Math.PI*2);ctx.fill();for(let x=-52;x<=52;x+=4){let y=11*Math.sqrt(1-(x/57)**2);rect(x,-y,1,y*2,'#866739')}rect(-49,0,98,1,'#f8e49a');ctx.restore();
}
