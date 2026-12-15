let scenic=false
function scenery(active){
 scenic=active
 document.body.classList.toggle('scenic',active)
 if(active)document.activeElement.blur()
}
$('scenic').onclick=()=>scenery(true)
sky.addEventListener('click',()=>{if(scenic)scenery(false)})
let step='meet',demo=0,paused=false,chase=false,prediction=null
const stages=['meet','sync','speed','orient','outbound','observe','predict','compare','approach','turn','inbound','listen','final','report']
const moving=()=>['outbound','approach','inbound','final'].includes(step)
function enter(name){
 if(name==='meet'){mailIndex=0;run++;seen.clear();reply=''}
 if(name==='turn'){noteSky(1);noteSky(2)}
 if(name==='report'){loaded=false;total=false}
 if(name==='meet')synced=false
 step=name;demo=0;paused=false;external=false
 if(name==='orient'){mode='fly';chase=true;locked=false;cancelLock()}
 if(name==='outbound')chase=false
 if(name==='report')mode='return'
 if(name==='meet')card(0)
 if(name==='sync')card(1)
 if(name==='speed'&&leg>0)card(leg+1)
 if(name==='end')card(4)
 ui()
}
const manual=$('manual')
$('help').onclick=()=>manual.showModal()
$('closeHelp').onclick=()=>manual.close()
function ui(){
 refreshConsole()
 $('scenic').hidden=map||opened||mailOpen||sleeping||!(moving()||step==='turn'||step==='listen')
 const home=mode==='home',fly=mode==='fly',end=mode==='end',age=Math.floor(station()+24)
 const observing=step==='compare'
 $('speedLabel').hidden=showConsole()||step!=='speed'||map
 $('camera').hidden=showConsole()||map||!fly||['observe','compare','race','predict'].includes(step)
 $('camera').textContent=chase?'回舱内':'看飞船'
 $('guess').hidden=showConsole()||map||step!=='predict'
 $('guess').textContent=['一样远','用时相同','距离不变'][leg]
 $('speed').textContent=v().toFixed(4)
 $('view').hidden=showConsole()||map||!fly||leg!==1||!observing
 $('view').textContent=external?'回舱内':'看空间站'
 $('plot').hidden=end
 $('plot').textContent=map?'收起图表':'时空图'
 let title,body,hint,action
 let chapter='航程 0'+(leg+1)+'　·　'+['借钟','光钟','距离收缩'][leg]
 if(opened&&!map){
 title='双钟记录 · 飞行暂停'
 body='上方是两只钟走过的时间。以研究所的钟为满格，跟着你的钟下面的亮格越短，你比利亚少经历的时间比例就越大。'
 hint='切换本趟或累计记录，再收起仪表返回。'
 }else if(step==='report'&&!loaded&&!map){
 title='靠站了，把两只钟放在一起'
 body='左边是利亚留在站里的钟，右边是你带回来的钟。看屏幕下方的亮格，哪只钟走得更少？'
 hint='研究所的钟为满格。取出记录，看看这次重逢相隔了多久。'
 }else if(map){
 title='从下往上，读完一次往返'
 body='白线代表留在原地的利亚，橙线代表你的航线。白点是你的位置。橙线向右是离站，向左是返航。'
 hint='向上表示空间站过去的时间，向右是离站距离。蓝线是出发时发出的光，先到灯塔。'
 action='返回实验'
 }else if(step==='meet'){
 title='【教育游戏】新世界的草履虫系列 01 · 相对论篇'
 body='你面前是守站员利亚，今天他 24 岁。他在这里值班。'
 hint='利亚在观测廊值班。'
 action='认识两只钟 →'
 }else if(step==='sync'){
 title=synced?'同步完成，带上右边那只钟':'出发前，一起把钟归零'
 body='圆钟固定在报时台，方钟扣在飞船里。指针走一圈是一年，表盘里的小窗记着整年数。'
 hint=synced?'途中点左上角的小屏，可以暂停查看两只钟。':'按下仪表台上的红色同步键。'
 action='设置飞行速度 →'
 }else if(home){
 title=['选一个速度，出去转转','同一束光，为什么走了两条路？','二十光年，能在几年内抵达？'][leg]
 body=['第一座灯塔在 1 光年外。光年是距离，光在真空中走一年，刚好能从这里到达灯塔。','利亚把两面镜子安在了船里。光在镜子间来回跑，一次往返就算一秒。','研究所已经过去了 '+fmt(base)+' 年。调整速度，看看这趟航行要多久。'][leg]
 hint='拖动滑杆或保留默认值。当前为光速的 '+ +(v()*100).toFixed(2)+'%'+(leg===2?'　·　船上单程约 '+fmt(duration()*k()/2)+' 年':'　·　c 表示光速')
 action='进入驾驶舱 →'
 }else if(end){
 chapter='尾声　/　'+finales[ending()][0]
 action='从头再来'
 }else if(!fly){
 title=age>=100?'末班船已经离开了。':('利亚今年 '+age+' 岁了')
 body='这次往返，研究所的钟走了 '+fmt(duration())+' 年，跟着你的钟走了 '+fmt(duration()*k())+' 年。两只钟相差 '+fmt(duration()*(1-k()))+' 年。'
 hint=['回到同一地点后，两只钟可以直接比较。计时差留在了两只钟上。','光速相同，空间站测得光路更长，所以跟着你的钟每跳一次，研究所的钟走过的时间更多。','三趟合计，研究所过去 '+fmt(station())+' 年，你经历了 '+fmt(ship())+' 年。'][leg]
 action=['装上光钟，再试一次 →','前往最后一站 →','回到报时台 →'][leg]
 }else if(step==='orient'){
 title='画面下方中央的飞船就是你正在驾驶的小船。'
 body='前方的发光环是灯塔。底部航线上的白点标出你的位置。'
 hint='长按灯塔上的圆框或按住 F，直到锁定完成。'
 action='离开研究所 →'
 }else if(moving()){
 const outbound=t<.5
 title=({outbound:'看航标从两侧经过',approach:'靠近折返点',inbound:base>=76?'找到第九研究所':'找到利亚所在的研究所',final:'最后一段，准备对钟'})[step]
 body={
 outbound:['看左上角，两只钟一起出发。白点向右走，表示你正在离开空间站。','光钟跟你一起走。坐在它旁边，你觉得这一秒和平常一样长。','利亚在地图上量出 20 光年。换到船上，还是这么远吗？'],
 approach:['飞船正以光速的 '+ +(v()*100).toFixed(2)+'% 前进。看看两只钟，哪只累计的时间更少？','镜子跟船一起移动。从空间站算，光得斜着跑，才能碰到下一面镜子。','同一段航程，利亚量出 20 光年，你量出 '+fmt(L()*k())+' 光年。你和利亚各自同时记下两端的位置。'],
 inbound:['前面那座有巨大圆环的建筑就是空间站。白点向左移动，我们在回家。','光速不变，路越长就越费时间。所以利亚算出光往返一次要 '+fmt(1/k())+' 秒。','在你看来，空间站正向你靠近。按船上的钟，需要 '+fmt(L()*k()/v())+' 年走完整个回程。'],
 final:['快靠站了。把两只钟放回一起，看看时间差会不会消失。','这一趟，你每过 1 秒，按空间站的计算就过去约 '+fmt(1/k())+' 秒。',base>=76?'九号泊位还亮着。把方表带回报时台吧。':'两只钟和两种距离，讲的是同一次旅行。现在看看利亚还在不在。']
 }[step][leg]
 hint='自动航行中途会停下等你。画面压缩了距离与时间。'
 action=paused?'继续飞行':'暂停飞行'
 }else if(step==='turn'){
 title='抵达灯塔，先读一次钟'
 body='到这里，研究所的钟比出发时多了 '+fmt(duration()/2)+' 年，跟着你的钟多了 '+fmt(duration()*k()/2)+' 年。接下来沿原路返回。'
 hint='白点已到最右端。这里把调头所用的时间忽略了。'
 action='调头回去 →'
 }else if(step==='listen'){
 title='返程过半，看看还剩多远'
 body='你与研究所之间还隔着 '+fmt(L()/2)+' 光年。按研究所的钟计算，还要 '+fmt(duration()/4)+' 年。你自己只需再经历 '+fmt(duration()*k()/4)+' 年。'
 hint='上面的距离按研究所的标尺计算。下一站，比一比两只钟。'
 action='继续靠站 →'
 }else if(step==='predict'){
 title=['先猜一猜，谁走得更远？','利亚会量出几秒？','船上的标尺会量出多远？'][leg]
 body=['在空间站看来，光和飞船从同一位置向前出发。研究所的钟走过一年后，谁走得更远？','跟着你的钟走 1 秒，光刚好往返一次。在空间站上看，镜子也在向右移动。同一次往返会用多久？','空间站测得两地相隔 20 光年。换到飞船上，在船上同时记下两端的位置，结果怎样？'][leg]
 hint='选一个预测，立即开始验证。'
 action=['光走得更远','超过 1 秒','少于 20 光年'][leg]
 }else if(step==='race'){
 title='看蓝色光点和橙色飞船'
 body='两者从同一点出发。上面是光，下面是你。现在用研究所的钟计时，看它们如何拉开距离。'
 hint='对照演示中，航程暂停。'
 action=paused?'继续演示':'暂停演示'
 }else{
 let result=step==='compare'
 hint='航程已暂停　·　看清后点按钮继续'
 if(leg===0){action='继续前往灯塔'}else if(leg===1){
 title=external?'空间站上，光走出折线':'飞船里，光竖直往返'
 body=external?'两面镜子跟着飞船向右移动。光要追到移动后的镜面，路程更长，速度仍是 c，所以一次往返用时更长。':'上下两块银色薄板是镜子，亮点是一束光。光回到下方，跟着你的钟就走过 1 秒。先记住这 1 秒。'
 hint='两种视角都慢放一次往返。留意下方的秒数。'
 action=result?'继续前往灯塔':'猜猜利亚会读到几秒'
 }else{
 title=result?'船上量到的距离缩短了':'从空间站测量，灯塔在 20 光年外'
 body=result?'坐在匀速飞行的船里，同时量两端的位置，相距只有 '+fmt(L()*k())+' 光年。飞船用 '+fmt(L()*k()/v())+' 年就能到达。':'上面的刻度表示研究所到灯塔的距离。换到匀速飞行的船上，同时测量两端的位置，距离会怎样？'
 action=result?'继续前往灯塔':'预测测量结果'
 }
 }
 if(!map&&!end){
 const order=leg?stages.slice(2):stages.filter(s=>!['predict','compare'].includes(s));let idx=order.indexOf(step)
 chapter+='　·　步骤 '+(idx+1)+' / '+order.length
 if(step==='compare')hint=(prediction?'预测正确。':'再对照一下。')+['蓝线是光，橙线是飞船。','用上方按钮来回比较两种光路。','两条线使用同一刻度。'][leg]
 }
 $('go').textContent=action||'';chapterDialogue(chapter,title,body,hint)
}
function toggle(){if(mode!=='end'){map=!map;ui()}}
function swap(){if(!$('view').hidden){external=!external;demo=0;ui()}}
function choose(answer){
 prediction=answer
 enter(leg===0?'race':'compare')
 external=leg===1;ui()
}
function next(){
 if(reading||historyPanel.open||sleeping)return
 if(map)return toggle()
 if(step==='orient'&&!locked)return
 if(!leg&&step==='observe')return enter('approach')
 if(showConsole()&&(!synced||step!=='sync'))return
 if(mode==='end'){leg=base=own=t=0;mode='home';slider.value=8000;chase=false;return enter('meet')}
 if(step==='report'){
 if(leg===2){mode='end';endingStart=performance.now();return enter('end')}
 base=station();own=ship();t=0;leg++;mode='home';slider.value=leg===1?9600:9990;return enter('speed')
 }
 if(moving()||step==='race'){paused=!paused;return ui()}
 if(step==='predict')return choose(true)
 enter(stages[stages.indexOf(step)+1])
}
function advance(dt){
 if(scenic||sleeping||historyPanel.open||curtain.open||mode!=='fly'||opened||map||manual.open||paused)return
 demo+=dt
 if(step==='race'&&demo>=6)return enter('compare')
 if(!moving())return
 let stop={outbound:.125,approach:.5,inbound:.75,final:1}[step]
 t=Math.min(stop,t+dt/48)
 if(t===stop&&!mailOpen)enter(stages[stages.indexOf(step)+1])
}
function experiment(){
 if(leg===1)return lightClock()
 if(!leg&&['observe','predict'].includes(step)){
 label('◎   灯塔方向',w/2+look*w*.17,h*.56)
 return
 }
 C.fillStyle='#040a18ed';C.fillRect(0,h*.26,w,h*.36)
 const a=w*.17,b=w*.66,f=step==='race'?demo/6:1
 label(leg?'研究所 → 灯塔　/　同一标尺':'研究所的钟经过 '+fmt(f)+' 年',w/2,h*.322)
 function bar(y,q,name,value,color){
 line(a,y,a+b,y,'#465672',2)
 for(let i=0;i<=10;i++)line(a+b*i/10,y-5,a+b*i/10,y+5,'#68798a')
 line(a,y,a+b*q,y,color,3);glow(a+b*q,y,20,color);disk(a+b*q,y,5,color)
 label(name+'　'+value+' 光年',w/2,y-13,color)
 }
 bar(h*.43,leg?1:f,leg?'空间站测量':'光',leg?20:fmt(f),ice)
 if(!leg||step==='compare')bar(h*.56,leg?k():v()*f,leg?'船上测量':'你',leg?fmt(20*k()):+(v()*f).toFixed(4),gold)
}
$('go').onclick=next;$('plot').onclick=toggle;$('view').onclick=swap
$('guess').onclick=()=>choose(false)
$('camera').onclick=()=>{chase=!chase;ui()}
slider.oninput=ui
onwheel=e=>{if(step==='speed'&&!reading&&!historyPanel.open&&!curtain.open&&!opened&&!map&&!manual.open){slider.value=+slider.value-Math.sign(e.deltaY)*100;ui()}}
onpointermove=e=>aim=e.clientX/w-.5
onkeydown=e=>{if(historyPanel.open||manual.open||curtain.open||sleeping)return
 if(scenic){if(!e.repeat&&['KeyH','Escape','Enter','Space'].includes(e.code))scenery(false);return}
 if(!e.repeat&&e.code==='KeyH'&&!$('scenic').hidden){scenery(true);return}
 if(mailOpen){if(e.key==='Escape')closeLetters();return}
 if(reading&&e.key==="Enter"){e.preventDefault();if(!e.repeat)speaker.click();return}
 if(e.key==='Escape'&&opened){opened=false;ui();return}
 if(e.code==='KeyV'&&!$('camera').hidden&&!e.repeat)$('camera').click()
 if(e.code==='Space'||e.key==='Tab'&&!$('view').hidden){e.preventDefault();if(!e.repeat)e.code==='Space'?toggle():swap()}}
card(0);ui();requestAnimationFrame(render)



