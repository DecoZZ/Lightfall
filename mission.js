const historyPanel=$('journal'),targetLock=$('targetLock')
let locked=false,hold=0,previous='',run=1
const ending=()=>station()<66?0:station()<76?1:2
const finales=[
 ['双人值班','舰队撤走了最后一艘拖船。报时台前，利亚给我腾出半张椅子。','利亚','这句我念了大半辈子。今天你来？'],
 ['送行','利亚已经退休。回地球的末班船刚刚对接，他却还坐在报时台前。','利亚','还有四十秒。来得及听你报一次。'],
 ['临时值班','九号泊位的指示灯还亮着。民用频道里，一段录音每隔六十分钟响一次。','利亚 · 留言','你要是还没想好去哪儿，替我值个夜班？耳机在老地方。']
]
function record(who,text){
 const key=[run,leg,step,who,text].join('|')
 if(previous===key)return
 previous=key
 const row=document.createElement('div'),name=document.createElement('b')
 name.textContent='第 '+run+' 轮　 /　航程 0'+(leg+1)+'　·　'+who
 row.append(name,document.createElement('br'),document.createTextNode(text));$('entries').append(row)
}
$('logBtn').onclick=()=>{cancelLock();historyPanel.showModal();$('entries').scrollTop=$('entries').scrollHeight}
$('closeLog').onclick=()=>historyPanel.close()
function cancelLock(){hold=0;targetLock.style.setProperty('--fill','0deg')}
function lockTick(now){
 if(!hold)return
 if(targetLock.hidden||historyPanel.open||manual.open||document.hidden)return cancelLock()
 const f=Math.min(1,(now-hold)/1200)
 targetLock.style.setProperty('--fill',360*f+'deg')
 if(f<1)return requestAnimationFrame(lockTick)
 locked=true;cancelLock();record('导航系统','已锁定第 '+(leg+1)+' 座灯塔。');ui()
}
function pressLock(){if(!hold&&!locked){hold=performance.now();requestAnimationFrame(lockTick)}}
targetLock.onpointerdown=e=>{if(e.button===0){targetLock.setPointerCapture(e.pointerId);pressLock()}}
function releaseLock(){if(hold&&performance.now()-hold>=1200)lockTick(performance.now());else cancelLock()}
targetLock.onpointerup=releaseLock
targetLock.onpointercancel=targetLock.onlostpointercapture=cancelLock
targetLock.oncontextmenu=e=>e.preventDefault()
window.addEventListener('blur',cancelLock)
window.addEventListener('keyup',e=>{if(e.code==='KeyF')releaseLock()})
window.addEventListener('keydown',e=>{if(e.code==='KeyF'&&!e.repeat&&!targetLock.hidden&&!historyPanel.open&&!manual.open)pressLock()})
function instruments(){
 const free=!opened&&!map
 targetLock.hidden=!(free&&step==='orient'&&!reading&&!locked)
 if(step==='orient'&&free){
 $('camera').hidden=true
 if(!locked)$('actions').hidden=true
 else $('tip').textContent='✓ 已锁定　/　目标距离 '+L()+' 光年'
 }
 const sheet=$('math'),D=L(),b=v(),g=k(),T=duration(),q=step==='turn'?T/2:T
 let lines=[]
 if(step==='speed'&&!reading){
 lines=['返航预估 · 第 '+(leg+1)+' 趟','航速 ÷ 光速 = '+b+'（β）','研究所  2 × '+D+' ÷ '+b+' ≈ '+fmt(T)+' 年','你  '+fmt(T)+' × √(1−β²) ≈ '+fmt(T*g)+' 年','返航时距初航 '+fmt(base+T)+' 年']
 }else if(step==='turn'||step==='report'&&loaded){
 lines=[(step==='turn'?'单程':'往返')+' · '+['第一次对时','光钟','距离'][leg],'光速的 '+ +(100*b).toFixed(2)+'%　单程 '+D+' 光年','研究所  '+(step==='turn'?D:2*D)+' ÷ '+b+' ≈ '+fmt(q)+' 年','你  '+fmt(q)+' × √(1−'+b+'²) ≈ '+fmt(q*g)+' 年','相差约 '+fmt(q*(1-g))+' 年']
 }else if(step==='compare'){
 lines=leg===1?['时间膨胀 · β = '+b,'你测得 1 秒','利亚测得 1 ÷ √(1−'+b+'²)','≈ '+fmt(1/g)+' 秒']:['长度收缩 · β = '+b,'利亚测得 '+D+' 光年','你测得 '+D+' × √(1−'+b+'²)','≈ '+fmt(D*g)+' 光年']
 }else if(step==='observe'&&!leg)lines=['单程 · 同一光年','光  1 ÷ 1 = 1 年','你  1 ÷ '+b+' ≈ '+fmt(1/b)+' 年','按研究所的钟计算']
 else if(mode==='end')lines=['三趟合计 · 62 光年','研究所　'+fmt(station())+' 年','你　　　'+fmt(ship())+' 年','相差　　'+fmt(station()-ship())+' 年']
 sheet.hidden=!free||!lines.length
 sheet.textContent=lines.join('\n')
 sheet.classList.toggle('left',step==='report'||step==='turn'&&leg===2)
}
function endingArt(now){dock(now)}

