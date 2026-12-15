let ac,master,enabled=false,beat=0,due=0
const chords=[[38,45,52,57,60,64],[34,41,50,53,57,60],[41,48,55,57,60,64],[36,43,50,55,60,62]]
function note(key,start,length,level,attack){
 const env=ac.createGain(),end=start+length
 env.gain.setValueAtTime(0,start)
 env.gain.linearRampToValueAtTime(level,start+attack)
 env.gain.exponentialRampToValueAtTime(.00001,end)
 env.connect(master)
 for(let detune of [-3,3]){
 let osc=ac.createOscillator()
 osc.frequency.value=440*2**((key-69)/12);osc.detune.value=detune
 osc.connect(env);osc.start(start);osc.stop(end+.05)
 }
}
function schedule(){
 if(!enabled)return
 due=Math.max(due,ac.currentTime+.04)
 while(due<ac.currentTime+.6){
 let chord=chords[Math.floor(beat/8)%4],i=beat%8
 if(i===0)chord.slice(0,5).forEach((n,j)=>note(n,due+j*.19,16,.048,3.8))
 if([1,4,6].includes(i)){
 let key=chord[i===1?4:i===4?5:3]+(beat%16<8?12:0)
 note(key,due,5,.039,.19);note(key,due+.78,5,.012,.32)
 }
 beat++;due+=1.12
 }
}
function volumeChange(){if(master)master.gain.setTargetAtTime(enabled?+$('volume').value/100:0,ac.currentTime,enabled?.48:.18)}
document.getElementById('volume').oninput=volumeChange
document.getElementById('sound').onclick=async()=>{
 if(!ac){
 ac=new AudioContext();master=ac.createGain();master.gain.value=0;master.connect(ac.destination)
 let delay=ac.createDelay(2),feedback=ac.createGain(),filter=ac.createBiquadFilter()
 delay.delayTime.value=.61;feedback.gain.value=.24;filter.frequency.value=1250
 master.connect(delay).connect(filter).connect(feedback);feedback.connect(delay);feedback.connect(ac.destination)
 setInterval(schedule,220)
 }
 await ac.resume();enabled=!enabled;volumeChange();schedule()
 $('sound').textContent=enabled?'音乐 开':'音乐 关'
}
