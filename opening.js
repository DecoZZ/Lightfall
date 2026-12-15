const openingLines=[
 chapters[0][1],
 '流放政策只写了不允许返回宜居星球。',
 '我低着头，看着自己被宇航服包裹的身体。',
 '正如某年某日跟着迁徙船队往外走，我低着头。',
 '穿过土星阴影的时刻，早就停用的民用频道里，我幻听到一声轻轻的咳嗽。',
 chapters[0][3]
]
function seriesCover(){
 curtain.classList.add('intro')
 curtain.innerHTML=`<div class="take cut0" aria-hidden="true"><img class="saturn" src="Solstice.png"><img class="lone" src="Kite.png"></div>
 <section class="caption seriesCover"><b>【教育游戏】　系列 01</b>
 <h2>新世界的草履虫<span>相对论篇</span></h2>
 <p>接触理论前，尝试先体验理论。</p>
 <button id="begin">进入序幕　→</button></section>`
 curtain.showModal()
 curtain.onclick=()=>openingShot(0)
}
function openingShot(i){
 const end=i===openingLines.length-1
 const convoy=Array.from({length:14},(_,j)=>`<img src="Drifter.png" style="left:${16+j*6}%;top:${48+Math.sin(j*3.7)*5-j*.85}%;width:${3+(j%5)*1.5}%">`).join('')
 const radioTrace=Array.from({length:88},(_,j)=>`<i style="height:${2+Math.abs(Math.sin(j*13))*(65*Math.exp(-(((j-31)/5)**2))+38*Math.exp(-(((j-44)/6)**2)))}%"></i>`).join('')
 const object=[
 '<img class="lone" src="Kite.png">',
 '<div class="orbit"></div><img class="speck" src="Kite.png">',
 '<img class="suit" src="suit.svg">',
 '<div class="convoy">'+convoy+'<img class="near" src="Drifter.png"></div>',
 '<img class="windscreen" src="Cabin.png"><div class="receiver">民用频道　 /　 接收中<div>'+radioTrace+'</div></div>',
 '<img class="unknown" src="Institute.png">'
 ][i]
 curtain.classList.add('intro')
 curtain.innerHTML=`<div class="take cut${i}" aria-hidden="true"><img class="saturn" src="Solstice.png">${object}</div>
 <section class="caption ${end?'objective':i?'voice':'openingTitle'}"><b>${end?'阶段目标':i?'旧航道　 /　 0'+i:'序幕　 ·　 旧航道'}</b>
 <h2>${i===0?openingLines[i].replace('漂流者','漂流者<br>'):openingLines[i]}</h2><button id="begin">${end?'申请对接　→':'继续　 ▸'}</button></section>`
 record(end?'阶段目标':i?'旁白':'序幕 · 旧航道',openingLines[i])
 if(!curtain.open)curtain.showModal()
 $('begin').focus({preventScroll:true})
 curtain.onclick=()=>{
  if(!end)return openingShot(i+1)
  curtain.onclick=null
  curtain.close()
  curtain.classList.remove('intro')
  curtain.replaceChildren()
  ui()
 }
}
curtain.addEventListener('cancel',e=>{if(curtain.classList.contains('intro'))e.preventDefault()})
const hatch=$('hatch')
hatch.innerHTML=['外侧','内侧'].map((side,i)=>`<div class="leaf"><div class="pressure">${side}气压<strong>${i?'101.3':'099.8'}</strong> kPa</div></div>`).join('')
let pressureFrame
function setHatch(p){
 cancelAnimationFrame(pressureFrame)
 hatch.hidden=p<0||p>1||curtain.open
 hatch.classList.toggle('unseal',p===1)
 if(p===1)hatch.querySelector('strong').textContent='101.3'
 if(hatch.hidden||p!==0)return
 const start=performance.now(),value=hatch.querySelector('strong')
 hatch.classList.remove('equal')
 function equalize(now){
  const t=Math.min(1,(now-start)/1300)
  value.textContent=(99.8+1.5*t).toFixed(1)
  if(t<1)pressureFrame=requestAnimationFrame(equalize)
  else hatch.classList.add('equal')
 }
 pressureFrame=requestAnimationFrame(equalize)
}
