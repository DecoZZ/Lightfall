function mirror(x,y,dir,width,pulse){
 C.save();C.translate(x,y);C.scale(1,dir)
 const edge=width/2
 const metal=C.createLinearGradient(-edge,0,edge,0)
 for(let [p,c] of [[0,'#334862'],[.12,'#a9c5d7'],[.22,'#567089'],[.55,'#ecfafc'],[.78,'#91b7d0'],[1,'#293c54']])metal.addColorStop(p,c)
 polygon([[-edge,0],[edge,0],[edge-6,10],[edge-14,15],[14,15],[10,19],[-10,19],[-14,15],[-edge+14,15],[-edge+6,10]],'#182738')
 C.fillStyle=metal;C.fillRect(-edge,0,width,6)
 line(-edge,0,edge,0,'#f2ffff',2)
 line(-edge+10,10,edge-10,10,'#3d566c',2)
 for(let i of [-1,1]){
  C.fillStyle='#7598ac';C.fillRect(i*(edge-3)-4,2,8,9)
  line(i*(edge-15),8,i*(edge-25),8,gold,2)
 }
 C.globalCompositeOperation='lighter'
 glow(0,1,26+40*pulse,'rgba(79,203,255,'+(.26+pulse*.68)+')')
 line(-edge*.85,1,edge*.85,1,'#65d5ff',2)
 if(pulse>.01){
  C.globalAlpha=pulse
  line(-width,0,width,0,ice,1.4)
  for(let j=0;j<11;j++)disk((j-5)*8*(1-pulse),-Math.abs(Math.sin(j*15))*18*(1-pulse),1.4,'#c0faff')
 }
 C.restore()
}
function lightClock(){
 const u=Math.min(w*.82,810),cx=w*.5,cy=h*.419
 const top=h*.205,bt=h*.648
 C.save()
 C.fillStyle='#040b14ec';C.beginPath();C.roundRect(cx-u/2,top,u,bt-top,10);C.fill()
 C.clip()
 for(let i=-18;i<=18;i++){
  line(cx+i*26,top,cx+i*26,bt,'#72aff311')
  line(cx-u/2,cy+i*26,cx+u/2,cy+i*26,'#72aff311')
 }
 const scale=external?Math.min(h*.27/k(),u*.354/v()):h*.225
 const dx=external?scale*v():0,dy=external?scale*k():scale
 const f=Math.min(1,(demo%3.65)/3.2)
 const point=q=>[cx+dx*(2*q-1),cy+dy*(Math.abs(2*q-1)-.5)]
 const [x,y]=point(f),[X,Y]=point(0),[mx,my]=point(.5),[xx,yy]=point(1)
 C.setLineDash([4,6]);line(X,Y,mx,my,'#b7e8ff77',1.5);line(mx,my,xx,yy,'#b7e8ff77',1.5)
 if(external){
  line(X,Y,xx,Y,'#adb4c135');line(X,my,xx,my,'#adb4c135')
 }
 C.setLineDash([])
 const half=Math.min(51,u*.102)
 mirror(x,Y,1,2*half,Math.exp(-Math.min(f,1-f)*36))
 mirror(x,my,-1,2*half,Math.exp(-Math.abs(f-.5)*36))
 C.save();C.globalCompositeOperation='lighter'
 for(let j=30;j>0;j--){
  let q=Math.max(0,f-j*.004),r=Math.max(0,f-(j-1)*.004)
  const [a,b]=point(q),[c,e]=point(r)
  C.globalAlpha=(1-j/31)**2
  line(a,b,c,e,'#238fc9',8);line(a,b,c,e,'#e8ffff',2.2)
 }
 C.globalAlpha=1;glow(x,y,36,'#11baff');glow(x,y,13,'#afffff');disk(x,y,4.2,'white')
 C.restore()
 label(external?'空间站视角    /    镜子随船向右移动  →':'船内视角    /    两面镜子与我一起飞行',cx,top+23,ice)
 label((external?'利亚的钟':'我的钟')+'    '+fmt(f*(external?1/k():1))+' 秒    /    往返一次 '+fmt(external?1/k():1)+' 秒',cx,bt-16)
 line(cx-u*.5,bt-2,cx-u*.5+f*u,bt-2,ice,3)
 C.restore()
}
