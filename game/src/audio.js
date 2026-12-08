let ctx,enabled=true,master;
export function initAudio(){if(!ctx){ctx=new AudioContext();master=ctx.createGain();master.gain.value=.35;master.connect(ctx.destination)}if(ctx.state==='suspended')ctx.resume()}
export function toggleAudio(){enabled=!enabled;if(master)master.gain.value=enabled?.35:0;return enabled}
function tone(f,d,type='sine',volume=.15,delay=0,end=f){if(!ctx)return;const o=ctx.createOscillator(),a=ctx.createGain(),t=ctx.currentTime+delay;o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,end),t+d);a.gain.setValueAtTime(volume,t);a.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(a).connect(master);o.start(t);o.stop(t+d)}
function noise(d,volume,frequency){if(!ctx)return;const b=ctx.createBuffer(1,ctx.sampleRate*d,ctx.sampleRate),data=b.getChannelData(0);for(let i=0;i<data.length;i++)data[i]=(Math.random()*2-1);const s=ctx.createBufferSource(),f=ctx.createBiquadFilter(),a=ctx.createGain();s.buffer=b;f.type='bandpass';f.frequency.value=frequency;f.Q.value=.65;a.gain.setValueAtTime(volume,ctx.currentTime);a.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+d);s.connect(f).connect(a).connect(master);s.start()}
export function whistle(){tone(1800,.18,'sine',.2);tone(2100,.22,'sine',.14,.13)}
export function kick(){tone(150,.1,'triangle',.6,0,45);noise(.055,.13,1700)}
export function cheer(){noise(2.6,.75,1100);for(let i=0;i<10;i++){tone(270+i*32,.5,'triangle',.07,i*.1,390+i*22)}tone(660,.45,'sine',.14,.4);tone(880,.6,'sine',.15,.8)}
export function endWhistle(){[0,.23,.5].forEach((t,i)=>tone(1850,i===2?.65:.17,'sine',.2,t,2000))}
export function tackleSound(){noise(.09,.25,500)}
