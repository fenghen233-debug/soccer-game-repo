import {P,PHYSICS,clamp,distance,unit} from './config.js';
export class Player{
 constructor(team,i,x,y,keeper=false){Object.assign(this,{team,i,x,y,homeX:x,homeY:y,keeper,stamina:1,facing:{x:team==='home'?1:-1,y:0},vx:0,vy:0,cooldown:0,dive:0,step:0,aiClock:.5+i*.16,exhausted:false})}
 move(dx,dy,speed,dt){const l=Math.hypot(dx,dy);if(l>0){const u=unit(dx,dy);this.vx=u.x*speed;this.vy=u.y*speed;this.facing=u;this.x+=this.vx*dt;this.y+=this.vy*dt;this.step+=dt*speed*.055}else{this.vx=0;this.vy=0}this.x=clamp(this.x,P.x+17,P.x+P.w-17);this.y=clamp(this.y,P.y+16,P.y+P.h-16)}
 update(dt,g){this.cooldown=Math.max(0,this.cooldown-dt);this.dive=Math.max(0,this.dive-dt);this.aiClock-=dt;const ball=g.ball,dir=this.team==='home'?1:-1,possession=ball.owner?.team===this.team;
 if(this.keeper){const goalX=this.team==='home'?P.x+22:P.x+P.w-22;let targetY=clamp(P.cy+(ball.y-P.cy)*.7,P.goalTop+15,P.goalBottom-15);let speed=156;const coming=ball.vx*dir<0&&Math.abs(ball.x-goalX)<260&&!ball.owner;
 if(coming){const impact=(goalX-ball.x)/(ball.vx||1);targetY=clamp(ball.y+ball.vy*impact,P.goalTop+8,P.goalBottom-8);speed=300;this.dive=.35}
 const dx=goalX-this.x,dy=targetY-this.y;this.move(Math.abs(dx)>3?dx:0,Math.abs(dy)>4?dy:0,speed,dt);if(ball.owner===this&&this.aiClock<=0){const mates=g.players.filter(p=>p.team===this.team&&!p.keeper).sort((a,b)=>distance(a,this)-distance(b,this));g.pass(this,mates[0]);this.aiClock=1.2}return}
 if(this===g.controlled){let dx=(g.input('d','arrowright')?1:0)-(g.input('a','arrowleft')?1:0),dy=(g.input('s','arrowdown')?1:0)-(g.input('w','arrowup')?1:0);if(dx||dy)g.moveTarget=null;else if(g.moveTarget){dx=g.moveTarget.x-this.x;dy=g.moveTarget.y-this.y;if(Math.hypot(dx,dy)<7){g.moveTarget=null;dx=dy=0}}
 if(this.stamina<.015)this.exhausted=true;if(this.stamina>.25)this.exhausted=false;const sprint=g.input('shift')&&!this.exhausted&&(dx||dy);this.move(dx,dy,sprint?PHYSICS.sprint:this.exhausted?PHYSICS.exhausted:PHYSICS.walk,dt);this.stamina=clamp(this.stamina+(sprint?-.3:dx||dy?.035:.19)*dt,0,1);return}
 this.stamina=clamp(this.stamina+dt*.08,0,1);
 if(ball.owner===this){const goal={x:this.team==='home'?P.x+P.w:P.x,y:P.cy};const close=Math.abs(this.x-goal.x)<335;if(close&&this.aiClock<=0){g.shoot(this,.55+.25*Math.random());this.aiClock=1.1;return}if(this.aiClock<=0){const mates=g.players.filter(p=>p.team===this.team&&!p.keeper&&p!==this);const ahead=mates.filter(p=>(p.x-this.x)*dir>45&&distance(p,this)<360).sort((a,b)=>distance(a,goal)-distance(b,goal))[0];if(ahead&&g.players.some(p=>p.team!==this.team&&distance(p,this)<85)){g.pass(this,ahead);this.aiClock=1.3;return}this.aiClock=.5}
 const lane=P.cy+Math.sin(g.elapsed*.9+this.i)*65;this.move(dir,lane-this.y>20?.22:lane-this.y< -20?-.22:0,156,dt);return}
 const mates=g.players.filter(p=>p.team===this.team&&!p.keeper);const nearest=mates.reduce((a,b)=>distance(a,ball)<distance(b,ball)?a:b);let tx,ty;
 if(!possession&&nearest===this){tx=ball.x+ball.vx*.12;ty=ball.y+ball.vy*.12}
 else if(possession){const leader=ball.owner;tx=clamp(leader.x+dir*(this.i===0?-135:110),P.x+95,P.x+P.w-95);ty=clamp(this.homeY+Math.sin(g.elapsed*.7+this.i)*38,P.y+45,P.y+P.h-45);if(distance(this,leader)<100)ty+=this.i%2?70:-70}
 else{const opponent=g.players.find(p=>p.team!==this.team&&!p.keeper&&p.i===this.i);tx=this.homeX+(ball.x-P.cx)*.36;ty=this.homeY+(ball.y-P.cy)*.28;if(opponent&&Math.abs(ball.x-(this.team==='home'?P.x:P.x+P.w))<400){tx=opponent.x-dir*36;ty=opponent.y}}
 const dx=tx-this.x,dy=ty-this.y;this.move(Math.hypot(dx,dy)>9?dx:0,Math.hypot(dx,dy)>9?dy:0,!possession&&nearest===this?162:139,dt);
 }
}
export function makeTeams(kicking='home'){
 const formation=[[330,422],[460,275],[460,568],[610,422]],players=[];
 for(const team of ['home','away'])for(let i=0;i<5;i++){const base=i===4?[128,422]:formation[i];const x=team==='home'?base[0]:1280-base[0];players.push(new Player(team,i,x,base[1],i===4))}
 const starter=players.find(p=>p.team===kicking&&p.i===3);starter.x=P.cx+(kicking==='home'?-24:24);return players;
}
