const curtain=$('curtain'),speaker=$('speech'),choices=$('choices')
const chapters=[
 ['序幕　/　旧航道','只是漂流者稀松平常的一天。','','循着信号，停靠疑似研究所的孤独建筑。'],
 ['第一章　/　环影塔','出去转一圈。','利亚在一张纸上算了几行。我凑过去看，他把纸翻了个面，压在那只圆钟底下。','先对时，再绕一光年外的灯塔折返。'],
 ['第二章　/　星雾塔','这次，听光的。','利亚花了一整班，把激光测距仪改成一只光钟。等我再抬起头，舷窗里只剩下船队的几盏尾灯。','沿旧航线飞到十光年外，对照两份光路记录。'],
 ['第三章　/　暮光塔','末班船还有多久？','一张回程船票夹在观测日志里。乘员栏写着利亚的名字。我把它放回原处。','最后一座灯塔距离二十光年。先算算还能不能赶回来。']
]
function card(n){
 if(n===0)return openingShot(0)
 if(n===3){
  chapters[3][1]=base>=76?'末班船已经走了。':'末班船还有多久？'
  chapters[3][2]=base>=76?'观测日志里夹着半张票根。利亚走的那天，九号泊位还替我留着。':'一张回程船票夹在观测日志里。乘员栏写着利亚的名字。这一次，我记下了日期。'
  chapters[3][3]=base>=76?'去二十光年外的暮光塔，看看旧船队出发的地方。':'最后一座灯塔距离二十光年。先算算还能不能赶回来。'
 }
 if(n===4)chapters[4]=['尾声　/　结局 0'+(ending()+1),finales[ending()][0],finales[ending()][1],'回到九号观测廊。']
 record('章节',chapters[n].join('　'))

 const [num,title,text,goal]=chapters[n]
 curtain.innerHTML=deckCG(n)+'<article><b>'+num+'</b><h2>'+title+'</h2><p>'+text+'</p><div>这一程　 /　'+goal+'</div><button id="begin">'+(n?'进入章节':'申请对接')+'　→</button></article>'
 curtain.showModal()
 $('begin').onclick=()=>{curtain.close();if(n===4)endingStart=performance.now()}
}
let reply='',page=0,pages=[],reading=false
const seen=new Map()
function chapterDialogue(chapter,title,body,hint){
 const free=moving()||step==='race'
 const key=[leg,step,reply,step==='sync'&&synced,step==='report'&&loaded,external,map,opened].join('/')
 const meeting=step==='meet'&&!map
 const who=opened?'仪表说明':map?'航线记录':step==='report'&&loaded?'我':step==='sync'?'利亚':'导航系统'
 let lines=[title,...(body||"").split(/(?<=。|？)/),hint].filter(Boolean).map(s=>[who,s])
 if(meeting)lines=reply?[
 ['我',reply],
 ...(reply===choices.children[0].textContent?['忘记关麦了？……事实上通常不会有人听到。']:'的确，或许偶尔有漂流来的小船会听到。或者像你一样的人会在此停泊。很高兴这个同样久远的研究所对你有用。'.split(/(?<=。)/)).map(s=>['利亚',s]),
 ['我','报时台嵌着一只圆钟。旁边挂着一只方表，我对这种古老的造物看得出神。'],
 ['利亚','七年来，这两个老古董可一秒都没差过。'],
 ['我','要是借我一只，绕外面那座灯塔跑一趟呢？'],
 ['利亚','按相对论算，跟你走的那只，回来时会少走一截。我每天给飞船校时，都得算这个。'],
 ['我','相对论吗……事实上我没有接受过太多教育。'],
 ['利亚','你要是想亲眼看看，今天泊位空着。'],
 ['我','我有的是时间。'],
 ['利亚','那就试试。我给你留着泊位。'],
 ]:[['旁白','气闸两侧的压力读数变为相同。'],['旁白','内门打开，如我所料，这里有人。'],['利亚','第九研究所，利亚。'],['利亚','……请稍等一下，我得先把这句念完。'],['利亚','旧航道标准时，零点整。祝各位一路顺风。']]
 if(mode==='end')lines=[
  [finales[ending()][2],finales[ending()][3]],
  ...[
   [['我','他把耳机分给我一边。我听见他轻轻咳了一声。'],['我','这次我知道，麦克风开着。'],['利亚','旧航道标准时，零点整。'],['我','祝各位一路顺风。']],
   [['我','广播第二次叫到利亚的名字。'],['我','……请稍等一下，我得先把这句念完。'],['我','旧航道标准时，零点整。'],['我','我看着气闸那头的利亚。'],['我','祝你一路顺风。']],
   [['我','交接簿上，利亚替我填好了到站地点。日期空着。'],['我','我填上今天的日期，在值班员那一栏签了名。'],['我','我又读了一遍流放政策。研究所不算宜居星球。'],['我','旧航道标准时，零点整。祝各位一路顺风。'],['我','我没关麦。']]
  ][ending()]
 ]
 if(free&&!map&&!opened)lines=[['导航系统',body]]
 if(step==='sync'&&synced&&!map)lines=[['利亚','两只钟都归零了。带上右边那只吧。途中点左上角的小屏，就能查看读数。']]
 if(step==='speed'&&!map&&!opened){
 lines.pop()
 lines.push(['我',leg===2?(base>=76?'利亚搭上末班船那一年，是我第一次出发后的第 76 年。':'第一次出发后第 66 年，利亚退休。再过十年，他就搭末班船回地球。'):'调一下速度，看看右侧的日历要翻过多少年。'])
 }
 if(step==='observe'&&!leg&&!map&&!opened)lines=[
 ['我','光当然比我快。可如果我开得很快，再向前照一束光呢？'],
 ['利亚 · 录音','你在船里测，和我在站里测，真空中的光都一样快。'],
 ['我','原来光速不会再加上飞船的速度。那会变的是什么？']]
 if(step==='compare'&&!map&&!opened&&leg===1&&external)lines.push(['利亚 · 录音','同一束光，你量到 1 秒，我量到 '+fmt(1/k())+' 秒。这就叫时间膨胀。'])
 if(step==='compare'&&!map&&!opened&&leg===2)lines.push(['我','沿着飞行方向，站和灯塔之间的距离变短了。这叫长度收缩。'])
 if(step==='listen'&&!map&&!opened)lines.push(['航行笔记',[
 '左上角显示的是按空间站的时间算出的读数。真要从窗口看远处的钟，光还得飞一阵子。',
 '两种视角的动画都放慢了。比较一次往返要多久，请看秒数。',
 '这是狭义相对论的一对结果。不同的人量出的时间和距离可以不同，真空中的光速却相同。'
 ][leg]])
 if(step==='turn'&&!map&&!opened)lines.push(['我',['灯塔上竟然也有一只钟。算了，先不管它。','光路记录拷好了。利亚会先打开哪一份呢？','我把船头转向那扇还看不见的窗。'][leg]])
 if(step==='report'&&loaded&&!opened&&!map){
 if(leg===0)lines.push(
 ['我','那张纸还压在圆钟底下。'],['利亚','现在可以翻过来了。'],['我','相差 '+fmt(duration()*(1-k()))+' 年。和仪表上一样。'],
 ['我','可我在船上也听过这只表走动。听起来，还是一秒一秒的。'],['利亚','当然。你和钟在一起，心跳、呼吸，连打个哈欠都和平常一样。'],
 ['我','我把方表贴到耳边。要是能看见这一秒是怎么过去的就好了。'],
 ['利亚','倒也可以。两面镜子，让光来回跑。光走一个来回，钟就走一格。'],
 ['我','那我在船里，看见的光该是一上一下的。利亚，你从船外看呢？'],
 ['利亚','十光年外的灯塔能记录飞船的位置。走那条线，就能把两种视角放在一起看。'],
 ['我','我把方表挂回了原处。走到气闸，又折了回来。'],
 ['我','利亚，能再借我一趟吗？'],
 ['利亚','方表？'],
 ['我','嗯。还有你的工具箱。'])
 if(leg===1)lines.push(
 ['我','收拾工具箱的时候，我在箱盖内侧看见了一张旧航图。'],
 ['我','航图边缘有一行小字。暮光塔，迁徙船队集合处。'],
 [station()<76?'利亚':'利亚 · 留言','二十光年。你在船上量，未必有那么远。'],
 ['我','当年跟着船队往外走的时候，我一直低着头。'],
 ['我','原来我还没见过自己出发的地方。'])
 }
 if(opened||map)lines=[[who,body],[who,hint]]
 pages=lines;page=seen.get(key)||0
 reading=page<lines.length-1
 const [name,sentence]=lines[page]
 setHatch(step==='meet'&&!reply&&!map?page:-1)
 if(!(meeting&&curtain.open))record(name,sentence)
 $('chapter').textContent=meeting?'场景一 · 初次相遇':chapter
 $('portrait').hidden=!name.startsWith('利亚')
 $('titleText').textContent=name
 $('story').textContent=sentence
 $('story').getAnimations().forEach(a=>a.cancel())
 if(speaker.dataset.last!==sentence)$('story').animate([{opacity:.1,transform:'translateY(4px)'},{opacity:1,transform:'none'}],{duration:230})
 speaker.dataset.last=sentence
 $('tip').textContent=reading?'点击下一句　 '+(page+1)+' / '+lines.length+'　▾':step==='speed'&&!map&&!opened?hint:free&&!map&&!opened?'自动演示 · 可随时暂停':''
 speaker.classList.toggle('waiting',reading)
 speaker.onclick=()=>{if(reading){seen.set(key,page+1);ui()}}
 choices.hidden=!(meeting&&!reply&&!reading)
 if(meeting&&reply)$('go').textContent='借一只钟 →'
 $('actions').hidden=reading||!choices.hidden
 $('linkClocks').hidden=reading
 $('period').hidden=reading||step==='sync'
 $('receipt').disabled=reading
 $('bubble').hidden=true;instruments();cabinUI()
}
for(const btn of choices.children)btn.onclick=()=>{reply=btn.textContent;ui()}
function radio(){
 const bubble=$('bubble')
 if(sleeping||mailOpen||historyPanel.open||!moving()||opened||manual.open||map||paused||curtain.open){bubble.hidden=true;return}
 const lastLine=base+duration()>=76
 const item={
 outbound:['利亚 · 出发前录音',['抽屉里放了几封信。睡不着就拆一封。','看好那两面镜子。别眨眼。','最后一趟了。一路平安。'][leg]],
 approach:['我',['那颗彗星，像有人在舷窗上轻轻划了一笔。','蓝色的星云把两面镜子映得像一对小窗。','远处那圈光，像给黑暗镶了一道金边。'][leg]],
 inbound:['利亚 · 出发前录音','听见那两声短音了吗？那是九号泊位在叫你。'],
 final:['我',base>=76?'我试着念了一遍报时词。念到最后，还是快了两秒。':lastLine?'报时台的灯还亮着。利亚还在那里吗？':'不知道利亚会不会觉得，我才刚刚离开。']
 }[step]
 if(base>=76&&item[0].startsWith("利亚")){item[0]="我";item[1]="这一次，得由我自己开灯了。"}
 const note=step==='approach'&&demo>=5.9&&demo<17.7?(demo<11.5?1:2):0
 if(note){
  item[0]='舷窗笔记 · '+phenomena[leg][0]
  item[1]=phenomena[leg][note]
  noteSky(note)
 }
 const show=note||demo>.65&&demo<5.65
 bubble.classList.toggle('info',!!note)
 if(show&&(bubble.hidden||bubble.dataset.line!==item[1])){bubble.dataset.line=item[1];if(!note)record(...item);bubble.innerHTML=(item[0].startsWith('利亚')?'<img src="lin.svg" alt="利亚" width="45" height="45" style="float:left;margin:0 12px 4px 0">':'')+'<b>'+item[0]+'</b><br>'+item[1];bubble.hidden=false}
 if(!show)bubble.hidden=true
}

