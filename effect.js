// Map progress to a foreshortened ticket, clipped at the mouth of the reader.
let p=0,target=0,velocity=0,initial,y0,lean=0;
run(380,520,(dt)=>{
  if(!pointer.down){
    velocity+=((target-p)*210-25*velocity)*dt;p+=velocity*dt;
    lean*=exp(-16*dt);
  }
  const q=ease(clamp(p)),tilt=sin(q*Math.PI);
  c.save();c.shadowColor='#27262a35';c.shadowBlur=24;c.shadowOffsetY=9;
  box(42,306,296,138,32,'#222226');c.restore();
  box(52,314,276,18,9,'#111');
  c.save();c.beginPath();c.rect(0,0,380,324);c.clip();
  c.translate(190+lean*26,78+213*q);
  c.transform(1-.17*q,lean*.08,lean*-.15,1-.34*tilt,0,0);
  c.shadowColor='#0003';c.shadowBlur=20;c.shadowOffsetY=14;
  const g=c.createLinearGradient(-109,0,109,218);
  g.addColorStop(0,'#ffc270');g.addColorStop(1,'#fe6644');
  box(-107,0,214,216,18,g);c.shadowColor='transparent';
  box(-20,12,40,4,2,'#0004');
  text('ADMIT ONE',0,53,25,'#341e15',800);
  text('Gallery 01   /   Studio pass',0,83,13,'#341e15',500);
  for(let i=-100;i<106;i+=10)box(i,114,5,1,0,'#341e15');
  for(let i=0;i<45;i++)box(-89+i*4,140,1+(i*7%3),40,0,'#341e15');
  c.restore();
  box(42,326,296,118,28,'#28282b');
  box(61,326,258,2,1,'#ffffff45');
  dot(98,385,5,p>.94?'#9af680':'#ff9465');
  text(p>.94?'Accepted':'Insert pass',195,386,18,'white');
},(type,x,y)=>{
  if(type==='start'){initial=p;y0=y;velocity=0}
  if(type==='move'){p=clamp(initial+(y-y0)/194);lean=clamp((x-190)/156,-1,1)*(1-p)}
  if(type==='end')target=abs(y-y0)<6?1-target:+(p>.48);
});
