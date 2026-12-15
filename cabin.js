const letters=[
 ['地球 · 出发前','家里','你的房间借给表妹了。她问墙上那一排小洞是干嘛的。我说，小时候你拿图钉在上面排过一个北斗七星。她数了数，一共八个。'],
 ['第九研究所 · 便笺','利亚','你出港的时候我忘了说，访客泊位只给停四十八小时。好在计时器归我管。我把它拔了。'],
 ['无地址 · 未寄出','写给家里','第八个洞是钉日历用的。\n\n这里用不着日历。一趟出去，回来得撕掉好多张。我有点舍不得。'],
 ['光钟 · 校验单背面','利亚','你上次回来，两只钟的秒数跳得一模一样。我把它们并排看了一夜。奇怪，明知道差的那些年不会自己补回来，我还是等到了天亮。'],
 ['无地址 · 未寄出','写给利亚','以前我总把船开得很慢。这样一来，去哪儿都像是还有好久才到。\n\n最近我发现自己会先算回来的日子。'],
 ['旧信 · 折了四折','利亚','我刚来值班时给自己写过一张纸条，说干够一年就走。昨天收拾柜子，找到了。\n\n纸条背后还有四个字。明年再说。'],
 ['无地址 · 未寄出','写给家里','我找到一个可以收信的地址了。第九研究所，民用频道，整点前后各五分钟。\n\n不急着寄。']
]
let sleeping=false,mailOpen=false,mailIndex=0
const limit=()=>[3,5,7][leg]
function cabinUI(){
 const active=moving()&&!map&&!opened&&!sleeping
 $('berth').hidden=!active
 $('letter').hidden=!active||!mailOpen
 $('mail').textContent=mailOpen?'收好信件':'✉　舱内信件 '+limit()
 if(mailOpen&&active){
 $('camera').hidden=true
 const [date,subject,note]=letters[mailIndex]
 $('post').textContent=date+'　·　0'+(mailIndex+1)+' / 0'+limit()
 $('subject').textContent=subject;$('note').textContent=note
 $('prevMail').disabled=!mailIndex;$('nextMail').disabled=mailIndex===limit()-1
 }
}
function closeLetters(){mailOpen=false;ui()}
$('mail').onclick=()=>{mailOpen=!mailOpen;if(mailOpen)chase=false;ui()}
$('fold').onclick=closeLetters
$('prevMail').onclick=()=>{mailIndex--;cabinUI()}
$('nextMail').onclick=()=>{mailIndex++;cabinUI()}
const stops={outbound:.125,approach:.5,inbound:.75,final:1}
const pod=$('pod')
let sleepPage=0,sleepStory=[],podTimer
function playPod(){
 clearTimeout(podTimer);if(!sleeping)return
 if(sleepPage===sleepStory.length){
  const stop=stops[step]
  t=stop;sleeping=false;pod.close()
  record('休眠舱','唤醒完成 · '+$('wakeAt').textContent)
  enter(stages[stages.indexOf(step)+1])
  return
 }
 const text=sleepStory[sleepPage++]
 $('sleepTime').textContent=text
 $('wake').textContent=sleepPage===sleepStory.length?'跳至唤醒点 →':'下一句　▾'
 $('sleepTime').animate([{opacity:0},{opacity:1}],{duration:350})
 $('podStage').textContent=sleepPage===1?'01  /  舱门闭合':'02  /  接管导航'
 podTimer=setTimeout(playPod,3600)
 record('休眠舱',text)
}
$('wake').onclick=playPod
pod.oncancel=e=>{e.preventDefault();clearTimeout(podTimer);sleeping=false;pod.close();ui()}
$('sleep').onclick=()=>{
 sleeping=true;mailOpen=false;paused=false;chase=false;ui()
 $('wakeAt').textContent='唤醒地点　·　'+({outbound:'观测点',approach:'灯塔',inbound:'返程中点',final:'第九研究所'})[step]
 sleepPage=0
 sleepStory=[{outbound:'我把信夹回舱壁的弹力带里。枕边那只钟还亮着。',approach:'我把唤醒信号接到灯塔的导航频段，躺进休眠舱。',inbound:'安全带轻轻收紧。头顶的小窗里，灯塔退成一颗白点。',final:'我把九号泊位的两声短音设成闹铃。'}[step],
 ['剩下的时间交给自动驾驶。那两只钟，谁也不许停。','舱盖的倒影里，一束光在两面镜子之间来回跑。','我想了想，把报时频道的音量又调高了一格。'][leg]]
 playPod();pod.showModal()
}
function skyEvents(F,back){
 // The comet crosses the outward sky once, keyed to position, never wall time.
 const f=(t-.14)/.34
 if(leg||f<=0||f>=1)return
 C.save();C.globalAlpha=Math.min(1,f*6,(1-f)*6)
 C.translate(w*(.13+.59*f),h*(.32-.19*f+.06*f*f));C.rotate(-.24+.11*f)
 C.globalCompositeOperation='lighter'
 for(let i=0;i<65;i++){
 let r=i/65
 glow(-r*F*.47,F*r*r*.034,F*(.021+.061*r),'rgba(110,192,255,'+(.14*(1-r))+')')
 glow(-r*F*.38,-F*r*r*.044,F*(.009+.025*r),'rgba(123,255,221,'+(.12*(1-r))+')')
 }
 glow(0,0,F*.062,'#93faff');disk(0,0,F*.005,'white')
 C.restore()
}
function debris(F,back){
 if(!back&&leg!==1)return
 for(let i=0;i<12;i++){
 let f=(2*t-(back?1:0)-.11-i*.048)*2.6
 if(f<0||f>1)continue
 C.save();C.translate(w*(.36-.36*f+.08*Math.sin(i*9)),h*(.28+.31*f+.11*Math.cos(i*6.7)))
 C.rotate(i+f*(i%3+1)*1.6)
 let scale=F*(.00045+.0017*f*f)*(i%5?.34:1)
 C.scale(scale,scale)
 if(i%5===0){
 C.fillStyle='#858891';C.fillRect(-40,-2,80,4)
 for(let j of [-1,1]){
 C.fillStyle='#465575';C.fillRect(24*j-15,-10,30,20)
 for(let k=-15;k<=15;k+=5)line(24*j+k,-10,24*j+k,10,'#a2adbc',.7)
 line(24*j-15,0,24*j+15,0,'#a2adbc',.8)
 }
 C.fillStyle='#ab987f';C.fillRect(-7,-8,14,17);C.fillStyle='#ddd1b9';C.fillRect(-7,-8,14,4)
 }else{
 polygon([[-9,4],[-4,-10],[10,-3],[5,5]],'#777b83')
 polygon([[-9,4],[-4,-10],[0,-7]],'#efd7af')
 }
 C.restore()
 }
}
