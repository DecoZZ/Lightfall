const dialFaces=[]
function face(i){
 if(dialFaces[i])return dialFaces[i]
 const c=document.createElement('canvas');c.width=640;c.height=460
 const g=c.getContext('2d');g.scale(2,2);g.translate(160,115)
 const light=i?'#94e3da':'#ffbc76'
 function metal(y,h,cols){
  let m=g.createLinearGradient(0,y,22,y+h);cols.forEach((v,j)=>m.addColorStop(j/(cols.length-1),v));return m
 }
 function panel(x,y,w,h,r,col){
  g.fillStyle=col;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()
 }
 function disk(r,col){g.beginPath();g.arc(0,0,r,0,Math.PI*2);g.fillStyle=col;g.fill()}
 const rim=metal(-100,200,['#e2e5e5','#68737c','#212d35','#889499','#2a353b'])
 const shell=metal(-90,180,['#5a6871','#23313e','#0e151b','#3d4c55'])
 if(i){
  for(let d of [-1,1]){
   panel(-72,d*93-20,144,40,6,'#192630')
   for(let j=-5;j<=5;j++)panel(j*11-2,d*97-17,4,34,1,'#394451')
   panel(-91,d*100-6,182,12,4,rim)
  }
  panel(103,-17,23,34,4,rim)
  for(let z=-14;z<=14;z+=4)panel(114,z,13,1,0,'#000')
  panel(-114,-97,228,194,24,rim);panel(-111,-94,222,188,22,'#0a1217')
  panel(-106,-91,212,182,20,shell)
  for(let d of [-1,1]){
   panel(d*104-9,-47,18,94,6,'#131e24');panel(d*104-3,-34,6,68,2,'#74868b')
   panel(-54,d*91-2,108,4,1,light)
  }
 }else{
  panel(-137,-86,274,172,10,rim);panel(-135,-84,270,168,9,shell)
  for(let d of [-1,1])for(let j=-5;j<=5;j++)panel(d*116-10,j*8,20,4,2,'#0b1418')
  disk(110,rim);disk(106,'#101719');disk(102,metal(-100,200,['#805f42','#f3d8a4','#7d563b','#36271f']))
  disk(97,'#0b1118');disk(93,shell)
 }
 for(let d of [-1,1])for(let k of [-1,1]){
  g.save();g.translate(d*(i?90:121),k*69);disk(6,'#07121b');disk(4,rim);g.rotate(k*.7);panel(-4,-1,8,2,1,'#161617');g.restore()
 }
 disk(88,rim);disk(85,'#060f17');disk(80,metal(-80,160,['#24333b','#0c151e','#142028']))
 g.textAlign='center';g.textBaseline='middle'
 for(let j=0;j<60;j++){
  g.save();g.rotate(j*Math.PI/30);panel(-.8,-78,j%5?1:2.4,j%5?4:10,0,j%5?'#677884':light)
  if(j%5===0){g.translate(0,-58);g.rotate(-j*Math.PI/30);g.fillStyle='#e0e4da';g.font='bold 13px Consolas';g.fillText(j?j/5:'12',0,0)}
  g.restore()
 }
 g.font='bold 10px Consolas';g.fillStyle=light;g.fillText(i?'FLIGHT':'NII  09',0,-29)
 panel(-26,18,52,19,3,'#03090d')
 return dialFaces[i]=c
}
function drawClock(g,i,value,x,y,width,ready=true){
 g.save();g.translate(x,y);g.scale(width/320,width/320);g.drawImage(face(i),-160,-115,320,230)
 const tint=i?'#99f3e2':'#ffc17d'
 g.fillStyle=tint;g.font='bold 14px Consolas';g.textAlign='center'
 g.fillText(ready?String(Math.floor(value)).padStart(3,'0')+' Y':'— —',0,32)
 g.rotate(ready?value*Math.PI*2:-1.4+i*2)
 g.shadowColor='#000';g.shadowBlur=4
 g.beginPath();g.moveTo(-3.4,15);g.lineTo(-2,-42);g.lineTo(0,-75);g.lineTo(2,-42);g.lineTo(3.4,15);g.fill()
 g.fillStyle='#c8d4d8';g.beginPath();g.arc(0,0,6,0,Math.PI*2);g.fill()
 g.fillStyle='#10161e';g.beginPath();g.arc(0,0,3,0,Math.PI*2);g.fill();g.restore()
}
function updateDial(el,i,n,ready=true){
 const canvas=el.querySelector('canvas')
 const stamp=ready?Math.round(n*2000):'off'
 if(canvas.dataset.stamp==stamp)return
 canvas.dataset.stamp=stamp
 const ctx=canvas.getContext('2d')
 ctx.clearRect(0,0,canvas.width,canvas.height)
 drawClock(ctx,i,n,canvas.width/2,canvas.height/2,canvas.width,ready)
}
