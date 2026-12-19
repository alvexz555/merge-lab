window.MergeLabAudio = (() => {
 let context=null,enabled=window.MergeLabStorage.get().sound;
 function audio(){if(!enabled)return null;try{context=context||new(window.AudioContext||window.webkitAudioContext)();if(context.state==='suspended')context.resume();return context}catch(_){return null}}
 function tone(freq,duration,type,volume,delay=0){
  const ctx=audio();if(!ctx)return;try{const start=ctx.currentTime+delay,o=ctx.createOscillator(),g=ctx.createGain();o.type=type||'sine';o.frequency.setValueAtTime(freq,start);g.gain.setValueAtTime(.0001,start);g.gain.exponentialRampToValueAtTime(volume||.025,start+.012);g.gain.exponentialRampToValueAtTime(.0001,start+duration);o.connect(g);g.connect(ctx.destination);o.start(start);o.stop(start+duration+.02)}catch(_){}
 }
 function chord(notes,duration,type,volume,spacing=.035){notes.forEach((n,i)=>tone(n,duration,type,volume,i*spacing))}
 return {
  setEnabled(v){enabled=Boolean(v);window.MergeLabStorage.setSound(enabled)},isEnabled(){return enabled},
  place(){tone(210,.07,'sine',.014)},
  merge(level){const base=260+level*105;chord([base,base*1.25,base*1.5],.19,'triangle',.026,.045)},
  combo(){chord([620,780,980],.2,'sine',.022,.055)},
  boss(){chord([110,165,220,330],.48,'sawtooth',.025,.075)}
 };
})();