/* kway1n: terminal cards that type themselves, scroll reveal, roadmap progress line. No dependencies.
   Without JS (or with reduced motion) every line stays visible as written in the HTML. */
(function(){
var d=document,root=d.documentElement,red=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches,IO='IntersectionObserver' in window;

/* terminal cards */
var tms=d.querySelectorAll('.tm:not(.tm-s)');
if(!red&&IO&&tms.length){
 root.classList.add('tm-on');
 var play=function(t){
  if(t._busy)return;t._busy=1;t._n=(t._n||0)+1;
  var ls=t.querySelectorAll('.ln'),cmd=t.querySelector('.cmd'),full=cmd.getAttribute('data-c'),ty=cmd.querySelector('.ty'),rs=cmd.querySelector('.rs'),n=0,i;
  for(i=0;i<ls.length;i++)ls[i].classList.remove('in');
  cmd.classList.add('in','cur');ty.textContent='';rs.textContent=full;
  var type=function(){n++;ty.textContent=full.slice(0,n);rs.textContent=full.slice(n);
   if(n<full.length){setTimeout(type,45+Math.random()*40);return}
   cmd.classList.remove('cur');var k=1;
   var next=function(){if(k>=ls.length){t._busy=0;t._done=Date.now();return}ls[k].classList.add('in');k++;setTimeout(next,260)};
   setTimeout(next,350)};
  setTimeout(type,300);
 };
 var vis=[];
 var io=new IntersectionObserver(function(es){es.forEach(function(e){e.target._vis=e.isIntersecting;if(e.isIntersecting&&!e.target._done&&!e.target._n)play(e.target)})},{threshold:.4});
 for(var i=0;i<tms.length;i++){var c=tms[i].querySelector('.cmd');
  var rs0=d.createElement('span');rs0.className='rs';rs0.textContent=c.getAttribute('data-c');c.innerHTML='<span class="ty"></span>';c.appendChild(rs0);io.observe(tms[i]);vis.push(tms[i])}
 setInterval(function(){if(d.hidden)return;for(var i=0;i<vis.length;i++){var t=vis[i];if(t._vis&&t._done&&t._n<3&&Date.now()-t._done>7000){t._done=0;play(t)}}},1000);
}

/* scroll reveal */
var rv=d.querySelectorAll('.kick,section h2,#tools .card,#approach .card,#work .wk a,#blog .card,#roadmap .road li,#arch .ar li,#dev .gl,#contact .ea');
if(!red&&IO&&rv.length){
 root.classList.add('rv-on');
 var ro=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var el=e.target,idx=Array.prototype.indexOf.call(el.parentNode.children,el);
  el.style.transitionDelay=(idx%4)*80+'ms';el.classList.add('in');ro.unobserve(el)})},{threshold:.1,rootMargin:'0px 0px -40px 0px'});
 for(var j=0;j<rv.length;j++){rv[j].classList.add('rv');ro.observe(rv[j])}
}

/* how it works: steps light up in order as they come into view */
var hw=d.querySelector('.hw');
if(hw&&!red&&IO){
 var st=[],c0=hw.children;for(var q0=0;q0<c0.length;q0++)if(c0[q0].tagName=='LI')st.push(c0[q0]);var want=[],k=0,busy=0;
 root.classList.add('hw-on');
 var adv=function(){busy=0;if(k<st.length&&want[k]){st[k].classList.add('lit');k++;busy=1;setTimeout(adv,650)}};
 var ho=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;for(var w=st.indexOf(e.target);w>=0;w--)want[w]=1;ho.unobserve(e.target)});if(!busy)adv()},{threshold:.5});
 for(var q=0;q<st.length;q++)ho.observe(st[q]);
}

/* roadmap progress line */
var r=d.querySelector('.road.tl');
if(r){
  var li=r.querySelectorAll('li'),tick=0;
 var set=function(px){r.style.setProperty('--fill',px+'px');for(var i=0;i<li.length;i++)li[i].classList.toggle('lit',li[i].offsetTop+14<=px+6)};
 var up=function(){tick=0;var h=Math.max(0,r.offsetHeight-16);
  if(red){var last=0;for(var i=0;i<li.length;i++)if(/\b(done|prog)\b/.test(li[i].className))last=li[i].offsetTop+14;set(Math.min(last,h));return}
  var p=(innerHeight*.7-r.getBoundingClientRect().top)/h;set(Math.max(0,Math.min(1,p))*h)};
 if(!red)addEventListener('scroll',function(){if(!tick)tick=requestAnimationFrame(up)},{passive:true});
 addEventListener('resize',function(){if(!tick)tick=requestAnimationFrame(up)});up();
}
})();
