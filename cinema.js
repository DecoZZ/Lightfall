const phenomena=[
 ['行星环','那条亮带由无数冰块和岩屑组成。我们从远处看，它们才像一整片。','如果穿过环带，高速撞上碎屑就可能损伤船体。我们的航线从环带外经过。'],
 ['星云','尘埃会挡住一部分可见光。星云里看起来暗的地方，背后也可能有星星。','飞得越快，迎面撞来的尘粒能量越高。我们在云外观测，不穿过密集的尘带。'],
 ['黑洞','黑洞的引力让光线转弯。亮盘背面发出的光也能绕过来，所以你会看到弧形光带。','如果靠近黑洞，停在深引力场里的钟会比远处的钟走得慢。这里只远望，两钟差值只算飞行造成的部分。']
]
const observationLog=new Set()
function noteSky(section){
 const key=run+'-'+leg+'-'+section
 if(observationLog.has(key))return
 observationLog.add(key);record('舷窗笔记 · '+phenomena[leg][0],phenomena[leg][section])
}
function marker(x,y,size,phase){
 C.save();C.translate(x,y)
 drawPlate('Relay',-size*.21875,-size*.5,size*.4375,size)
 C.globalCompositeOperation='lighter'
 const f=.42+.58*Math.pow(.5+.5*Math.cos(phase),8)
 glow(0,-size*.28,size*.16*f,'#7abfee')
 disk(0,-size*.28,Math.max(.65,.015*size),'#e6fbff')
 C.restore()
}
function deckCG(n){
 const bg=['Solstice','Solstice','Cathedral','Umbra','Drift'][n]
 const hero=['Institute','Kite','Meridian','Drifter','Institute'][n]
 return '<div class="still shot'+n+'" aria-hidden="true"><img class="field" src="'+bg+'.png"><img class="hero" src="'+hero+'.png"></div>'
}
