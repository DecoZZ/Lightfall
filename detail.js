const assets={}
for(const id of ['Solstice','Cathedral','Umbra','Meridian','Cabin','Kite','Institute','Relay','Drifter','Drift','Vesper','Tide']){
 const img=assets[id]=new Image()
 img.src=id+'.png'
}
function drawPlate(id,x,y,W,H){
 const pic=assets[id]
 if(pic.naturalWidth)C.drawImage(pic,x,y,W,H)
}
function lin(now){
 C.save();C.translate(1126,849);C.scale(1,1+.003*Math.sin(now*1.4))
 const old=station()>45,mid=station()>18
 const paint=(path,tint)=>{C.fillStyle=tint;C.fill(new Path2D(path))}
 C.fillStyle='#060b18aa';C.beginPath();C.ellipse(-10,1,111,12,0,0,TAU);C.fill()
 paint('M-49 -188 L40 -184 45 -19 61 -3 Q33 5 14 -1L-2 -121 -20 -10 -19 1 -73 0 -56 -19Z','#111927')
 paint('M-52 -151 L-40 -93 -52 -18 -59 -16Z','#936353')
 paint('M-23 -306 Q-68 -298 -70 -266 L-90 -167 -74 -135 -57 -151 -53 -198 -61 -154 Q-21 -131 57 -154 L52 -209 66 -147 82 -155 68 -266 Q65 -292 21 -304Z','#20283a')
 paint('M-24 -303 Q-64 -299 -70 -266 L-89 -167 -78 -166 -58 -252 Q-32 -255 -24 -303Z','#925847')
 paint('M-20 -302 Q-51 -295 -60 -282L-68 -259 -61 -260 -47 -280Z','#ef9860')
 paint('M60 -273 Q69 -247 75 -177L80 -161 70 -271Z','#9ac6cf')
 paint('M-22 -293 L-34 -326 Q-53 -370 -4 -374 Q35 -376 29 -344L26 -296Z','#b6795a')
 paint('M-31 -308Q-55 -332 -37 -358L-45 -357Q-35 -380 -10 -378Q0 -388 33 -375L23 -374 Q60 -355 25 -311L20 -303Q0 -312 -31 -308Z',old?'#b0aba2':mid?'#736971':'#262435')
 paint('M-39 -350Q-32 -374 2 -377L-12 -370Z','#ffc68b')
 paint('M-42 -298Q-11 -313 35 -299L44 -276Q0 -288 -54 -274Z','#af4428')
 paint('M-43 -298Q-32 -306 21 -302L-39 -292Z','#ed975a')
 for(let i of [-1,1]){disk(33*i,-331,14,'#101a2c');disk(36*i,-332,9,'#585465')}
 C.restore()
}
function universe(x,y,F,p,back){
 const id=['Solstice','Cathedral','Umbra'][leg]
 const W=Math.max(w,h*16/9)*(1.09+.076*p),H=W*9/16
 const focus=[.66,.35,.715][leg]
 const left=(w-W)*focus+look*w*.047
 const top=(h-H)*.365
 C.save()
 if(back){C.translate(w,0);C.scale(-1,1)}
 drawPlate(id,left,top,W,H)
 const phase=performance.now()*.00065
 for(let [a,b,c] of stars.slice(0,370)){
  const X=(b*w+w+look*w*.052)%w,Y=a*h/TAU
  if(leg===1&&Math.hypot(X-left-.855*W,Y-top-.65*H)<.41*H)continue
  if(leg===2&&Math.hypot(X-left-.726*W,Y-top-.361*H)<.17*H)continue
  if(leg===0&&Math.hypot(X-left-.864*W,Y-top-.48*H)<.554*H)continue
  disk(X,Y,c*1.12,'#fff9dfa6')
  if(c>.984){glow(X,Y,8+3*Math.sin(a+phase),'#a8cff38a');line(X-5,Y,X+5,Y,'#b7dffa66')}
 }
 if(leg===1){
  const tx=left+.298*W,ty=top+.33*H
  glow(tx,ty,F*(.1+.03*Math.sin(phase*2)),'#baffff85')
  line(tx-.11*F,ty,tx+.11*F,ty,'#d9ffff88')
 }
 C.restore()
}
function beacon(x,y,F,z,now){
 const height=F*24*.84/z,width=height*2/3
 drawPlate('Meridian',x-width/2,y-height/2,width,height)
 const X=x+.01*height,Y=y-.194*height
 C.save();C.globalCompositeOperation='lighter'
 const pulse=.82+.18*Math.sin(now*3)
 glow(X,Y,height*.145*pulse,'#2a8afcba')
 glow(X,Y,height*.055,'#9eeaff')
 disk(X,Y,Math.max(1.7,height*.015),'#efffff')
 let stretch=height*.46
 let beam=C.createLinearGradient(X-stretch,Y,X+stretch,Y)
 beam.addColorStop(0,'transparent');beam.addColorStop(.5,'#c1edffa8');beam.addColorStop(1,'transparent')
 line(X-stretch,Y,X+stretch,Y,beam,1.25)
 C.restore()
 return Y
}
function stationApproach(x,y,F,p,now){
 const size=Math.min(w*.86,F*1.24)*(.15+.85*p**3)
 C.save();C.translate(x,y);C.rotate(.022*look)
 drawPlate('Institute',-size/2,-size*.3375,size,size*.675)
 glow(size*.031,size*.02,size*.06,'#67faff99')
 if(Math.sin(now*3)>0)glow(0,-.32*size,size*.024,'#ff4712')
 C.restore()
}
function playerShip(F,now){
 const size=F*.418
 C.save();C.translate(w*.5,h*.55+Math.sin(now*1.8)*1.7);C.rotate(look*.065)
 drawPlate('Kite',-size/2,-size*.25,size,size*.5)
 C.globalCompositeOperation='lighter'
 for(let i of [-1,1]){
  let x=size*(i*.247-.022)
  glow(x,size*.102,size*(.094+.008*Math.sin(8*now)),'#51c5fb')
  line(x-size*.09,size*.102,x+size*.09,size*.102,'#6ee5ff8c')
 }
 C.restore()
}
function frame(now){
 C.save();C.translate(look*4,0)
 C.fillStyle='#080d16';C.fillRect(-5,h*.847,w+10,h*.16)
 drawPlate('Cabin',-w*.01,-h*.01,w*1.02,h*1.02)
 C.fillStyle='#0a111c';C.fillRect(w*.27,h*.867,w*.46,h*.12)
 for(let j=0;j<29;j++){
  let pos=w*(.29+.015*j)
  line(pos,h*.895,pos-w*.008,h*.946,'#253140',w*.006)
  line(pos,h*.895,pos-w*.008,h*.946,'#01050b',w*.004)
 }
 for(let side of [-1,1]){
  glow(w*(.5+side*.39),h*.73,h*.09,'#6af4ff22')
  for(let j=0;j<6;j++)line(w*(.5+side*.458)-6,h*.5+j*h*.018,w*(.5+side*.458)+6,h*.5+j*h*.018,j===Math.floor(now*2)%6?gold:'#3d5c69',2)
 }
 drawClock(C,1,ship(),w*.5,h*.905,h*.187)
 C.restore()
}