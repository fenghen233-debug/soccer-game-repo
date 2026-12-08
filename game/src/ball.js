import {P,PHYSICS} from './config.js';
export class Ball{
 constructor(){this.trail=[];this.reset()}
 reset(){this.x=P.cx;this.y=P.cy;this.vx=0;this.vy=0;this.z=0;this.vz=0;this.owner=null;this.lastTeam='home';this.lock=0;this.lastKicker=null;this.trail=[];this.spin=0}
 launch(player,dx,dy,speed,lift=0){const l=Math.hypot(dx,dy)||1;this.x=player.x+dx/l*23;this.y=player.y+dy/l*23;this.z=2;this.vx=dx/l*speed;this.vy=dy/l*speed;this.vz=lift;this.owner=null;this.lastTeam=player.team;this.lastKicker=player;this.lock=.23;player.cooldown=.34;this.trail=[]}
 update(dt){this.lock=Math.max(0,this.lock-dt);this.spin+=Math.hypot(this.vx,this.vy)*dt*.03;if(this.owner){this.x=this.owner.x+this.owner.facing.x*22;this.y=this.owner.y+this.owner.facing.y*22;this.z=0;this.vx=this.owner.vx;this.vy=this.owner.vy;this.vz=0;this.lastTeam=this.owner.team;this.trail=[];return null}
 this.trail.push({x:this.x,y:this.y,z:this.z});if(this.trail.length>13)this.trail.shift();this.x+=this.vx*dt;this.y+=this.vy*dt;const f=Math.pow(this.z>0?.9:PHYSICS.friction,dt);this.vx*=f;this.vy*=f;this.z+=this.vz*dt;this.vz-=PHYSICS.gravity*dt;if(this.z<0){this.z=0;this.vz=-this.vz*.38;if(this.vz<35)this.vz=0}
 if(this.y<P.y+7){this.y=P.y+7;this.vy=Math.abs(this.vy)*.78}if(this.y>P.y+P.h-7){this.y=P.y+P.h-7;this.vy=-Math.abs(this.vy)*.78}
 const mouth=this.y>P.goalTop+6&&this.y<P.goalBottom-6&&this.z<94;
 if(this.x<P.x+6){if(mouth&&this.x<P.x-11)return 'away';if(!mouth){this.x=P.x+6;this.vx=Math.abs(this.vx)*.78}}
 if(this.x>P.x+P.w-6){if(mouth&&this.x>P.x+P.w+11)return 'home';if(!mouth){this.x=P.x+P.w-6;this.vx=-Math.abs(this.vx)*.78}}
 return null;
 }
}
