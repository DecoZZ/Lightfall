function drawing(i,mini=false){
 if(mini)return '<canvas width="240" height="173" aria-label="'+channel[i]+'，指针一圈一年"></canvas>'
 const craft=`<g transform="translate(100 56) rotate(55)">
 <path fill="#10252b" d="M0-48L7-34 10-12 34 16 34 28 13 22 10 30H-10L-13 22 -34 28 -34 16 -10-12 -7-34Z"/>
 <path d="M-9-13L-12 22M9-13L12 22M-29 13V25M29 13V25M-5-24Q0-29 5-24L6-17H-6ZM-8 12H8M-8 16H8M-6 31L-8 35H8L6 31M-19 1V17L-25 21V9M19 1V17L25 21V9"/>
 <path stroke-width="3" d="M-4 39V51M0 39V60M4 39V51"/></g>`
 const stationIcon=`<circle cx="100" cy="56" r="43"/><circle cx="100" cy="56" r="38" stroke-dasharray="5 2"/>
 <path fill="#261f19" d="M28 40H84V30H93V19H107V30H116V40H172V71H116V80H84V71H28Z"/>
 <path d="M100 5V19M87 30V81M113 30V81M94 73V58H106V73M94 37H106M94 42H106M31 50H83M117 50H169M32 60H84M116 60H168M41 40V71M55 40V71M69 40V71M131 40V71M145 40V71M159 40V71M76 72V87M124 72V87M100 80V107"/>
 <path stroke-width="3" stroke-dasharray="4 3" d="M31 45H82M118 45H169"/>`
 return `<svg viewBox="0 0 200 112" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-label="${i?'飞船':'研究所'}"><path opacity=".5" d="M5 22V10H17M183 10H195V22M5 90V102H17M183 102H195V90M5 56H20M180 56H195"/><ellipse cx="100" cy="56" rx="88" ry="34" transform="rotate(-18 100 56)" stroke-dasharray="2 4" opacity=".48"/>${i?craft:stationIcon}</svg>`
}
const consoleBox=$('chrono'),mini=$('stats')
const channel=['研究所的钟','跟着你的钟']
consoleBox.innerHTML='<div class="plate"><strong>НИИ–09　 /　双钟校时台</strong><span id="serial"></span></div><div class="banks">'+channel.map((name,i)=>
 '<div class="bank"><div class="engraved"><i></i> '+name+'<em>CH–0'+(i+1)+'</em></div><div class="scope">'+drawing(i)+'<div class="digits"></div><div class="scale"><div></div></div></div></div>').join('')+'</div><div class="controls"><div id="paper"></div><button id="linkClocks"></button></div>'
mini.innerHTML=channel.map((name,i)=>'<div class="tiny">'+drawing(i,true)+'<div>'+name+'<strong></strong><div class="scale"><div></div></div></div></div>').join('')+'<div id="route"></div>'
mini.setAttribute('aria-label','打开双钟校时台，暂停航行')
mini.title='指针一圈代表一年，每大格一个月。点击查看双钟记录。'
const bars=['abcefg','cf','acdeg','acdfg','bcdf','abdfg','abdefg','acf','abcdefg','abcdfg']
function led(value){
 const s=value===null?'----.--':fmt(value).padStart(7,'0')
 let svg='',x=1
 for(let c of s){
 if(c==='.'){svg+='<circle cx="'+(x+2)+'" cy="31" r="2"/>';x+=8;continue}
 const on=c==='-'?'d':bars[+c]
 svg+='<g transform="translate('+x+' 1) skewX(-4)">'
 ;[[4,0,0],[3,1,90],[18,1,90],[4,15,0],[3,16,90],[18,16,90],[4,30,0]].forEach(([a,b,r],j)=>{
 svg+='<path transform="translate('+a+' '+b+') rotate('+r+')" opacity="'+(on.includes('abcdefg'[j])?1:.09)+'" d="M0 1.5L1.5 0H11.5L13 1.5 11.5 3H1.5Z"/>'
 })
 svg+='</g>';x+=23
 }
 return '<svg viewBox="0 0 150 36" fill="currentColor" aria-label="'+s+' 年">'+svg+'</svg>年'
}
let opened=false,synced=false,loaded=false,total=false
const showConsole=()=>!map&&(opened||step==='sync'||step==='report'&&!loaded)
function refreshConsole(){printTicket()
 const sync=step==='sync',report=step==='report'&&!loaded
 consoleBox.hidden=!showConsole()
 mini.hidden=map||showConsole()||step==='meet'||mode==='end'
 $('go').hidden=showConsole()&&(!sync||!synced)
 if(consoleBox.hidden)return
 const ready=!sync||synced
 consoleBox.classList.toggle('ready',ready)
 $('serial').textContent=sync?'校时 / 00':(total?'累计记录':'航程记录')+' / 0'+(leg+1)
 const a=station()-(total?0:base),b=ship()-(total?0:own)
 consoleBox.querySelectorAll('.bank').forEach((el,i)=>{
 el.querySelector('.digits').innerHTML=led(ready?(i?b:a):null)
 el.querySelector('.scale div').style.width=(ready?(a?100*(i?b:a)/a:100):0)+'%'
 })
 $('paper').textContent=sync?(ready?'●　已同步　/　两钟同一刻归零':'○　等待同步脉冲'):(total?'累计':'本趟')+'相差  '+fmt(a-b)+' 年'
 $('linkClocks').textContent=sync?(ready?'校时完成 ✓':'按下同步键'):report?'取出记录 ↓':'收起仪表'
 $('linkClocks').disabled=sync&&synced
 $('period').hidden=sync
 $('period').textContent=total?'看本趟':'看累计'
}
const period=document.createElement('button')
period.id='period';$('linkClocks').before(period)
period.onclick=()=>{total=!total;refreshConsole()}
mini.onclick=()=>{opened=true;total=true;ui()}
$('linkClocks').onclick=()=>{
 if(step==='sync')synced=true
 else if(opened)opened=false
 else loaded=true
 ui()
}
function readout(){
 if(mini.hidden)return
 const a=station(),b=ship()
 mini.querySelectorAll('.tiny').forEach((el,i)=>{
 updateDial(el,i,i?b:a)
 const value=fmt(i?b:a)+' 年'
 if(el.querySelector('strong').textContent!==value)el.querySelector('strong').textContent=value
 el.querySelector('.scale div').style.width=(a?100*(i?b:a)/a:100)+'%'
 })
 $('route').textContent=mode==='fly'?(step==='turn'?'折返':t<.5?'去程':'返程')+'　距站 '+fmt(L()*(1-Math.abs(2*t-1)))+' 光年 · '+(!moving()||paused||manual.open?'暂停':v()+' c'):'累计时间　 /　点按查看 ↗'
}

const receipt=document.createElement('button')
receipt.id='receipt';receipt.hidden=true;document.querySelector('main').append(receipt)
receipt.onclick=()=>{loaded=false;total=false;ui()}
function printTicket(){
 receipt.hidden=step!=='report'||!loaded||map||opened
 if(receipt.hidden)return
 receipt.innerHTML='<span>НИИ–09　 /　航程 0'+(leg+1)+'</span><div>研究所　⇄　灯塔 '+(leg+1)+'</div><hr>单程　'+L()+' 光年　·　'+v()+' c<hr>研究所的钟　'+fmt(duration())+' 年<br>跟着你的钟　'+fmt(duration()*k())+' 年<hr><strong>相差 '+fmt(duration()*(1-k()))+' 年</strong><i></i>点按复查双钟 ↗'
}

