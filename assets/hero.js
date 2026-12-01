/* kway1n hero: background dot grid that reacts to the pointer, and a sliding interface sketch. No dependencies. */
(function(){
var hero=document.querySelector('.hero.hx');if(!hero)return;
var red=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;

/* dot grid */
var c=hero.querySelector('canvas'),x=c&&c.getContext&&c.getContext('2d');
if(x){
 var W,H,D=Math.min(window.devicePixelRatio||1,2),S=26,mx=-999,my=-999,t=0,auto=true,vis=true,raf=0;
 var size=function(){if(getComputedStyle(c).position!=='absolute'){c.style.display='none';if(raf)cancelAnimationFrame(raf);raf=0;vis=false;return}W=Math.min(c.clientWidth,2400);H=Math.min(c.clientHeight,1400);c.width=W*D;c.height=H*D;x.setTransform(D,0,0,D,0,0);if(red||!raf)draw()};
 var draw=function(){
  raf=0;if(c.style.display==='none')return;x.clearRect(0,0,W,H);
  if(auto){mx=W*(.62+.28*Math.cos(t/90));my=H*(.5+.35*Math.sin(t/70))}
  for(var gx=S/2;gx<W;gx+=S)for(var gy=S/2;gy<H;gy+=S){
   var dx=gx-mx,dy=gy-my,d=Math.sqrt(dx*dx+dy*dy),k=red?0:Math.max(0,1-d/200);
   var w=Math.sin((gx+gy)/60+t/40)*.5+.5,px=gx-dx*k*.12,py=gy-dy*k*.12,r=1+k*2.4;
   x.fillStyle=k>0?'rgba(224,120,58,'+(.18+k*.8)+')':'rgba(154,163,178,'+(.22+w*.16)+')';
   if(k>.25&&((gx+gy)/S)%3<1)x.fillRect(px-r,py-r,r*2,r*2);else{x.beginPath();x.arc(px,py,r,0,6.283);x.fill()}
  }
  t++;if(!red&&vis&&!document.hidden)raf=requestAnimationFrame(draw);
 };
 hero.addEventListener('pointermove',function(e){var b=c.getBoundingClientRect();mx=e.clientX-b.left;my=e.clientY-b.top;auto=false});
 hero.addEventListener('pointerleave',function(){auto=true});
 window.addEventListener('resize',size);
 if('IntersectionObserver' in window)new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(vis&&!red&&!raf)draw()}).observe(hero);
 document.addEventListener('visibilitychange',function(){if(!document.hidden&&vis&&!red&&!raf)draw()});
 size();
}

/* sliding interface sketch */
var p=document.getElementById('pw');if(!p)return;
var rows=p.querySelectorAll('.row'),pv=p.querySelector('.prev'),pb=p.querySelector('.bar2 i'),st=p.querySelector('.st'),btn=p.querySelector('.btn.pri');
var done='Scan complete · nothing changed';
var end=function(){p.classList.add('on');pb.style.width='100%';st.textContent=done;for(var i=0;i<rows.length;i++)rows[i].classList.add('in');rows[1].classList.add('sel');pv.classList.add('in')};
if(red||!('IntersectionObserver' in window)){end();return}
var run=function(){
 p.classList.add('anim');p.classList.remove('on');pv.classList.remove('in');btn.classList.remove('in');pb.style.width='0';st.textContent='Scanning…';
 for(var i=0;i<rows.length;i++)rows[i].classList.remove('in','sel');
 setTimeout(function(){p.classList.add('on')},200);
 var k=0,iv=setInterval(function(){k+=4;pb.style.width=k+'%';
  if(k===32)rows[0].classList.add('in');if(k===64)rows[1].classList.add('in');if(k===96)rows[2].classList.add('in');
  if(k>=100){clearInterval(iv);st.textContent=done;
   setTimeout(function(){rows[1].classList.add('sel');pv.classList.add('in')},400);
   setTimeout(function(){btn.classList.add('in')},1000)}},70);
};
p.classList.add('anim');
var io=new IntersectionObserver(function(e){if(e[0].isIntersecting){io.disconnect();run()}});io.observe(p);
})();
