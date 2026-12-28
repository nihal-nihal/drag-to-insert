let p=0,target=0,v=0,y0,initial;
run(380,600,dt=>{
  if(!pointer.down){v+=((target-p)*230-v*25)*dt;p+=v*dt}
  const q=clamp(p),bend=sin(Math.PI*q);
  const g=c.createRadialGradient(190,377,4,190,377,178);
  g.addColorStop(0,'rgba(255,185,30,'+bend*.68+')');g.addColorStop(1,'transparent');
  box(0,180,380,370,0,g);
  box(55,366,270,24,12,'#353649');box(61,371,258,12,6,'#9babe3');
  c.save();c.beginPath();c.rect(0,0,380,377);c.clip();
  c.translate(190,146+235*q);
  const w=134+34*bend,h=202-42*bend;
  const paper=c.createLinearGradient(0,0,0,h);
  paper.addColorStop(0,'#b3c9fc');paper.addColorStop(.84,'#e0eaff');paper.addColorStop(1,bend>.3?'#ffdc76':'#cfdaff');
  c.beginPath();c.moveTo(-w+18,0);c.lineTo(w-18,0);c.quadraticCurveTo(w,0,w,18);
  c.lineTo(127-34*bend,h-18);c.quadraticCurveTo(127-34*bend,h,109-34*bend,h);
  c.lineTo(-109+34*bend,h);c.quadraticCurveTo(-127+34*bend,h,-127+34*bend,h-18);
  c.lineTo(-w,18);c.quadraticCurveTo(-w,0,-w+18,0);c.fillStyle=paper;c.fill();c.clip();
  for(let i=0;i<4;i++)box(-85+i*12,65+i*13,135-i*16,12,6,'#abbff542');
  c.restore();
  c.shadowColor='#ffbc00';c.shadowBlur=28*bend;
  box(62,377,256,6,3,'rgba(255,213,86,'+bend+')');
},(type,x,y)=>{
  if(type==='start'){y0=y;initial=p;v=0}
  if(type==='move')p=clamp(initial+(y-y0)/225);
  if(type==='end')target=abs(y-y0)<6?1-target:+(p>.5);
});
