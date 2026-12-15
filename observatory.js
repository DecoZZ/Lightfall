const observatory=['empty'].map(name=>{
 const img=new Image();img.src=name+'.png';return img
})
function carrier(x,y,s,now){
 C.save();C.translate(x,y);C.scale(s,s);C.rotate(-.085)
 drawPlate('Drifter',-186,-69,372,138)
 glow(-165,0,27,'#7abdec66')
 if(Math.sin(now*2.3+x*.01)>0)disk(123,-19,1.6,'#ffd094')
 C.restore()
}
function dock(now){
 const empty=station()>=76
 const img=observatory[0]
 const scale=Math.max(w/1920,h/1080)
 C.save();C.translate(w*.5+look*10,h*.5);C.scale(scale,scale);C.translate(-960,-540)
 drawPlate(station()>60?'Drift':'Solstice',-240+look*26,-44,2330,1311)
 C.fillStyle='#050c1e48';C.fillRect(0,0,1920,1080)
 const fleet=station()<1?19:station()<18?8:station()<62?3:0
 for(let j=0;j<fleet;j++){
  const q=j? .055+.025*(j%5):.98
  const x=j?440+(j*351+now*(1+j%4))%1020:1025+75*Math.sin(now*.033)
  const y=j?236+j*67%260:329+6*Math.sin(now*.13)
  carrier(x,y,q,now)
 }
 if(mode==='end'&&ending()===1)carrier(1160,357,.93,now)
 if(img.naturalWidth)C.drawImage(img,0,0)
 drawClock(C,0,station(),1360,563,164)
 if(!empty)lin(now)
 C.globalCompositeOperation='lighter'
 for(let j of [-1]){
  glow(960+j*853,464,120,'#f79d432a')
  for(let i=0;i<3;i++){
   let x=960+j*416+(i-1)*72
   glow(x,580,50,i===1?'#ff91241a':'#73d9ff1a')
   if(j===-1)for(let l=0;l<8;l++)line(x-24+l*7,589,x-24+l*7,581-10*Math.sin(now*4+l*5+i)**2,'#83e6fa66',2)
  }
 }
 glow(492,247,216,'#ff9d3720')
 C.restore()
}
