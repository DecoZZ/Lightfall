const $=id=>document.getElementById(id), ctx=$('sky').getContext('2d'), TAU=Math.PI*2
let w,h,d,mode='home',leg=0,t=0,base=0,own=0,map=false,external=false,shot=-1,look=0,aim=0,last=0
const L=()=>[1,10,20][leg], v=()=>+$('slider').value/10000, k=()=>Math.sqrt(1-v()**2), duration=()=>2*L()/v()
const fmt=n=>n.toFixed(2),station=()=>base+duration()*t,ship=()=>own+duration()*t*k()
function resize(){d=Math.min(1.6,devicePixelRatio);w=innerWidth;h=innerHeight;sky.width=w*d;sky.height=h*d;ctx.setTransform(d,0,0,d,0,0)}
onresize=resize;resize()
const C=ctx,ice='#95ecff',gold='#ffae5b'
function disk(x,y,r,col){C.beginPath();C.arc(x,y,r,0,TAU);C.fillStyle=col;C.fill()}
function line(x,y,X,Y,col,width=1){C.strokeStyle=col;C.lineWidth=width;C.beginPath();C.moveTo(x,y);C.lineTo(X,Y);C.stroke()}
function glow(x,y,r,col){let g=C.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'transparent');disk(x,y,r,g)}
function label(s,x,y,col='white'){C.fillStyle=col;C.font='13px Consolas,monospace';C.textAlign='center';C.fillText(s,x,y)}
let seed=907
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
const stars=Array.from({length:1600},()=>[rand()*TAU,rand(),rand()])
function graph(){
 let x=w*.34,y=h*.57,a=Math.min(w*.24,h*.14*v()),b=a/v()
 line(x-22,y,x+a+32,y,'#72849c');line(x,y,x,y-2*b,'white',2)
 line(x,y,x+a,y-a,ice,2);line(x,y,x+a,y-b,gold,2);line(x+a,y-b,x,y-2*b,gold,2)
 label('返航  '+fmt(duration())+' 年',x,y-2*b-13);label(L()+' 光年',x+a,y+21)
 label('折返',x+a+24,y-b,gold);disk(x+a*(1-Math.abs(2*t-1)),y-2*b*t,5,gold)
}
let endingStart=0
function render(ms){
 let dt=Math.min(.06,(ms-last)/1000);last=ms;look=step==='orient'?0:look+(aim-look)*.045
 advance(dt)
 C.fillStyle='#050917';C.fillRect(0,0,w,h)
 if(map)graph()
 else if(mode=='end')endingArt(ms/1000)
 else if(mode=='fly')flight(ms/1000)
 else dock(ms/1000)
 readout();radio()
 requestAnimationFrame(render)
}


