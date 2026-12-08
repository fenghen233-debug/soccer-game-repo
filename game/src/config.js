export const W=1280,H=800;
export const P={x:105,y:177,w:1070,h:490,cx:640,cy:422,goalTop:352,goalBottom:492,goalDepth:31};
export const TEAMS={home:{name:'SUNSET',color:'#ffd16b',dark:'#c58428',shorts:'#704e35',keeper:'#f19285'},away:{name:'HARBOUR',color:'#76a5eb',dark:'#234b7c',shorts:'#152b4b',keeper:'#8be4c1'}};
export const MATCH_SECONDS=120;
export const PHYSICS={gravity:590,friction:.66,walk:188,sprint:296,exhausted:132};
export const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
export const unit=(x,y)=>{const l=Math.hypot(x,y)||1;return {x:x/l,y:y/l}};
