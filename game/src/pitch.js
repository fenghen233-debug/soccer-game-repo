import {P,W,H} from './config.js';
function line(c,x1,y1,x2,y2){c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke()}
export function drawPitch(c,time=0,celebration=false){
 const sky=c.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#342c36');sky.addColorStop(.35,'#23343d');sky.addColorStop(1,'#11242d');c.fillStyle=sky;c.fillRect(0,0,W,H);
 c.fillStyle='#141e29';c.fillRect(35,108,1210,49);c.fillRect(35,695,1210,39);c.strokeStyle='#ffffff0c';c.lineWidth=1;
 for(let row=0;row<4;row++){for(let col=0;col<110;col++){const n=(col*73+row*31)%19;const jump=celebration?Math.abs(Math.sin(time*11+col))*(row+2):Math.sin(time*1.8+col)*1.1;const x=45+col*10.9,y=115+row*10-jump;c.fillStyle=['#d6a975','#9aacb5','#d1bb8a','#697c91','#c67c6b'][n%5];c.fillRect(x,y,4,4);c.fillStyle=n%3?'#657b87':'#b0aa83';c.fillRect(x-1,y+4,6,4);if(celebration){c.strokeStyle=c.fillStyle;line(c,x-3,y+2,x,y+6);line(c,x+6,y+1,x+3,y+6)}}}
 c.fillStyle='#263b3e';c.fillRect(62,160,1156,524);c.fillStyle='#152f2c';c.fillRect(P.x-9,P.y-9,P.w+18,P.h+18);
 for(let i=0;i<14;i++){c.fillStyle=i%2?'#2f7055':'#34785a';c.fillRect(P.x+i*P.w/14,P.y,P.w/14,P.h)}
 const light=c.createRadialGradient(640,360,20,640,410,620);light.addColorStop(0,'#dceea114');light.addColorStop(1,'#071c242b');c.fillStyle=light;c.fillRect(P.x,P.y,P.w,P.h);
 c.fillStyle='#ffffff04';for(let i=0;i<320;i++){const x=P.x+((i*157)%P.w),y=P.y+((i*83)%P.h);c.fillRect(x,y,1,3)}
 c.strokeStyle='#e5f1d8b3';c.lineWidth=2;c.strokeRect(P.x,P.y,P.w,P.h);line(c,P.cx,P.y,P.cx,P.y+P.h);c.beginPath();c.arc(P.cx,P.cy,72,0,Math.PI*2);c.stroke();
 for(const left of [true,false]){const x=left?P.x:P.x+P.w;c.strokeRect(left?x:x-157,P.cy-145,157,290);c.strokeRect(left?x:x-57,P.cy-76,57,152);c.beginPath();c.arc(left?x+118:x-118,P.cy,3,0,7);c.fillStyle='#e5f1d8';c.fill();c.beginPath();c.arc(left?x+118:x-118,P.cy,64,left?-1.0:Math.PI-1,left?1:Math.PI+1);c.stroke();
 for(const y of [P.y,P.y+P.h]){c.beginPath();c.arc(x,y,13,left?(y===P.y?0:-Math.PI/2):(y===P.y?Math.PI/2:Math.PI),left?(y===P.y?Math.PI/2:0):(y===P.y?Math.PI:Math.PI*1.5));c.stroke()}
 const gx=left?x-P.goalDepth:x;c.fillStyle='#d7e7e51d';c.fillRect(gx,P.goalTop,P.goalDepth,P.goalBottom-P.goalTop);c.strokeStyle='#b4c9c557';c.lineWidth=1;for(let ny=P.goalTop;ny<=P.goalBottom;ny+=10)line(c,gx,ny,gx+P.goalDepth,ny);for(let nx=gx;nx<=gx+P.goalDepth;nx+=8)line(c,nx,P.goalTop,nx,P.goalBottom);c.strokeStyle='#f2ead6';c.lineWidth=4;c.strokeRect(gx,P.goalTop,P.goalDepth,P.goalBottom-P.goalTop);c.strokeStyle='#e5f1d8b3';c.lineWidth=2;
 }
 c.fillStyle='#e5f1d8';c.beginPath();c.arc(P.cx,P.cy,3,0,7);c.fill();
 c.save();c.translate(640,710);c.fillStyle='#8ca49a';c.textAlign='center';c.font='bold 10px Arial';c.letterSpacing='4px';c.fillText('SUNSET PARK   /   THE BEAUTIFUL EVENING',0,0);c.restore();
 for(const x of [55,1225]){c.strokeStyle='#6d7c7d';c.lineWidth=3;line(c,x,185,x,97);c.fillStyle='#ffecbb';c.shadowColor='#ffdd9d';c.shadowBlur=22;c.fillRect(x-15,92,30,5);c.shadowBlur=0}
}
