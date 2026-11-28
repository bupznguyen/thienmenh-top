/* Lightweight mouse-only magic: no cursor replacement and no hit targets. */
(function(){
 'use strict';
 var fine=matchMedia('(hover:hover) and (pointer:fine)'),reduced=matchMedia('(prefers-reduced-motion:reduce)');
 var canvas=document.createElement('canvas');canvas.className='tm-magic-cursor';canvas.setAttribute('aria-hidden','true');document.body.appendChild(canvas);
 var ctx=canvas.getContext('2d');if(!ctx){canvas.remove();return;}
 var particles=[],raf=0,previous=0,lastEmit=0,orb={x:0,y:0,life:0},colors=['#f0d795','#c5a9ff','#fff1ce'];
 function enabled(){return fine.matches&&!reduced.matches&&!document.documentElement.classList.contains('rm')&&!document.hidden;}
 function size(){var d=Math.min(devicePixelRatio||1,1.5);canvas.width=Math.round(innerWidth*d);canvas.height=Math.round(innerHeight*d);canvas.style.width=innerWidth+'px';canvas.style.height=innerHeight+'px';ctx.setTransform(d,0,0,d,0,0);}
 function clear(){cancelAnimationFrame(raf);raf=0;previous=0;particles=[];orb.life=0;ctx.clearRect(0,0,innerWidth,innerHeight);}
 function add(x,y,burst){var a=Math.random()*Math.PI*2,s=burst?35+Math.random()*65:8+Math.random()*20;particles.push({x:x,y:y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-12,life:1,size:burst?2+Math.random()*2.3:1.4+Math.random()*2,color:colors[Math.floor(Math.random()*colors.length)],angle:Math.random()});if(particles.length>48)particles.shift();}
 function start(){if(!raf)raf=requestAnimationFrame(draw);}
 function draw(now){
  raf=0;if(!enabled()){clear();return;}var dt=Math.min((now-(previous||now))/1000,.04);previous=now;ctx.clearRect(0,0,innerWidth,innerHeight);
  if(orb.life>0){orb.life=Math.max(0,orb.life-dt*2.4);var g=ctx.createRadialGradient(orb.x,orb.y,0,orb.x,orb.y,19);g.addColorStop(0,'rgba(226,198,129,'+(orb.life*.13)+')');g.addColorStop(.45,'rgba(154,112,245,'+(orb.life*.08)+')');g.addColorStop(1,'rgba(154,112,245,0)');ctx.fillStyle=g;ctx.fillRect(orb.x-19,orb.y-19,38,38);}
  for(var i=particles.length-1;i>=0;i--){var p=particles[i];p.life-=dt*1.6;if(p.life<=0){particles.splice(i,1);continue;}p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=18*dt;var r=p.size*(.4+p.life*.6);ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.angle+now*.0005);ctx.globalAlpha=p.life*.8;ctx.fillStyle=p.color;ctx.beginPath();ctx.moveTo(0,-r*1.7);ctx.quadraticCurveTo(r*.2,-r*.2,r*1.2,0);ctx.quadraticCurveTo(r*.2,r*.2,0,r*1.7);ctx.quadraticCurveTo(-r*.2,r*.2,-r*1.2,0);ctx.quadraticCurveTo(-r*.2,-r*.2,0,-r*1.7);ctx.fill();ctx.restore();}
  if(particles.length||orb.life>0)raf=requestAnimationFrame(draw);else previous=0;
 }
 document.addEventListener('pointermove',function(e){if(e.pointerType!=='mouse'||!enabled())return;orb.x=e.clientX;orb.y=e.clientY;orb.life=1;var now=performance.now();if(now-lastEmit>28){add(e.clientX,e.clientY,false);lastEmit=now;}start();},{passive:true});
 document.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse'||!enabled()||e.button!==0)return;for(var i=0;i<10;i++)add(e.clientX,e.clientY,true);orb.x=e.clientX;orb.y=e.clientY;orb.life=1;start();},{passive:true});
 window.addEventListener('resize',size,{passive:true});document.addEventListener('visibilitychange',clear);
 new MutationObserver(function(){if(!enabled())clear();}).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
 if(reduced.addEventListener)reduced.addEventListener('change',clear);if(fine.addEventListener)fine.addEventListener('change',clear);size();
})();
