function polygon(points,color){
 C.beginPath();points.forEach(([x,y])=>C.lineTo(x,y));C.closePath();C.fillStyle=color;C.fill()
}
function flight(now){
 const back=step==='inbound'||step==='listen'||step==='final',p=back?2*t-1:2*t
 const F=Math.min(h,w*.83),x=w*(.5+look*.065),y=h*.402
 const z=37+148*(1-p)
 universe(x,y,F,p,back)
 skyEvents(F,back)

 debris(F,back)
 if(back)stationApproach(x,y,F,p,now)
 const lamp=back?y:beacon(x,y,F,z,now)
 if(!scenic){
 const tx=x-Math.min(w*.23,F*.32)
 line(x-F*2/z,lamp,tx+48,lamp,'#fff6cc99')
 C.fillStyle='#09121be8';C.fillRect(tx-56,lamp-14,112,28)
 label(back?'09  研究所':['01  环影塔','02  星雾塔','03  暮光塔'][leg],tx,lamp+5,'#fff2ca')
 }
 for(let j=9;j>0;j-=2){
 let depth=8+(j/10-p)*148
 if(depth<4)continue
 for(let i of [-1,1]){
 let X=x+i*F*10/depth,Y=y+F*4/depth
 if(X<-40||X>w+40)continue
 marker(X,Y,F*3.25/depth,now*2-j*.69)
 }
 }
 if(chase)playerShip(F,now);else frame(now)
 if(scenic)return
 if(['observe','compare','race','predict'].includes(step))experiment()
 else{
 let a=w*.3,b=w*.4,Y=h*.652
 C.fillStyle='#060e19df';C.fillRect(a-48,Y-18,b+96,36)
 line(a,Y,a+b,Y,'#919ca7',2);line(a,Y,a+b*2*Math.min(t,1-t),Y,gold,3)
 disk(a+b*2*Math.min(t,1-t),Y,5,'white');label('站',a-20,Y+5);label('塔',a+b+20,Y+5)
 }
}
