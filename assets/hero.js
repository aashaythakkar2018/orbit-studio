/* Homepage hero: trajectory layout (positions the gold line, gliding dot and planet blink from the real orbit)
   and the 5E "Swoosh" loader (used by main.js through window.osPreloader). */
(function(){
  var box=document.getElementById('hx5arc'); if(!box) return;
  var orbit=document.getElementById('orbit'), svg=box.querySelector('svg'), path=svg.querySelector('path'), dot=box.querySelector('.hx5-dot'), blink=box.querySelector('.hx5-blink'), nodes=box.querySelectorAll('.hx5-node');
  function layout(){
    if(getComputedStyle(svg).display==='none') return;
    var w=box.offsetWidth,h=box.offsetHeight, ox=orbit.offsetLeft+orbit.offsetWidth/2-box.offsetLeft, oy=orbit.offsetTop+orbit.offsetHeight/2-box.offsetTop,
        R=orbit.offsetWidth*.6429*.42, cx=w*.56, cy=h, dx=cx-ox, dy=cy-oy, dl=Math.hypot(dx,dy)||1, ex=ox+dx/dl*R, ey=oy+dy/dl*R,
        d='M0 '+h+' Q'+cx.toFixed(1)+' '+cy.toFixed(1)+' '+ex.toFixed(1)+' '+ey.toFixed(1);
    svg.setAttribute('width',w); svg.setAttribute('height',h); svg.setAttribute('viewBox','0 0 '+w+' '+h);
    path.setAttribute('d',d); dot.style.offsetPath="path('"+d+"')";
    var g=R*2.5; blink.style.width=blink.style.height=g+'px'; blink.style.left=(ox-g/2)+'px'; blink.style.top=(oy-g/2)+'px';
    var L=path.getTotalLength();
    var sm=innerWidth<=900,fm={'1':.2,'2':.47,'3':.7};
    nodes.forEach(function(n){var pt=path.getPointAtLength(L*(sm?fm[n.dataset.n]:+n.dataset.f));n.style.left=pt.x+'px';n.style.top=pt.y+'px'});
  }
  layout(); addEventListener('load',layout); var rt; addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(layout,120)});
  if('IntersectionObserver' in window) new IntersectionObserver(function(es){box.classList.toggle('paused',!es[0].isIntersecting)}).observe(box);
})();

window.osPreloader=function(o){var g=gsap,p=o.pre,sys=p.querySelector('.pl5-sys'),trail=p.querySelector('.pl5e-trail'),line=p.querySelector('.pl5e-line'),glow=p.querySelector('.pl5e-glow');
  /* landing spot = the banner's real orbit; start = where the banner's trajectory begins (bottom left of the arc), with a phone fallback */
  var orb=document.getElementById('orbit'),orr=orb.getBoundingClientRect(),W=orb.offsetWidth,ox=orr.left+orr.width/2,oy=orr.top+orr.height/2;
  var arc=document.getElementById('hx5arc'),ar=arc&&arc.getBoundingClientRect(),vw=innerWidth,vh=innerHeight,sx,sy;
  if(ar&&ar.width>40&&ar.bottom<=vh){sx=ar.left;sy=ar.bottom}else{sx=Math.min(24,vw*.06);sy=vh-Math.max(40,vh*.08)}
  var cx=sx+(ox-sx)*.58,cy=sy,d='M'+sx+' '+sy+' Q'+cx+' '+cy+' '+ox+' '+oy;
  trail.setAttribute('viewBox','0 0 '+vw+' '+vh);line.setAttribute('d',d);glow.setAttribute('d',d);
  var L=line.getTotalLength(),size=W*(208/200),s={u:0};
  g.set(sys,{width:size,xPercent:-50,yPercent:-50,x:sx,y:sy,scale:.16,rotation:-30,transformOrigin:'50% 50%'});
  function place(){var pt=line.getPointAtLength(L*s.u);g.set(sys,{x:pt.x,y:pt.y});line.style.strokeDashoffset=1-s.u;glow.style.strokeDashoffset=1-s.u}
  var t=g.timeline({onComplete:o.finish});
  t.to(sys,{opacity:1,duration:.35,ease:'power1.out'},.1)
   .to(p.querySelector('.pl5-spin'),{rotation:540,svgOrigin:'0 0',duration:2.2,ease:'power2.inOut'},.1)
   /* the swoosh: slow start, fast through the middle, soft landing; the system grows into its real size as it arrives */
   .to(s,{u:1,duration:1.45,ease:'power3.inOut',onUpdate:place},.35)
   .to(sys,{scale:1,rotation:0,duration:1.45,ease:'power2.inOut'},.35)
   .to(glow,{opacity:0,duration:.6,ease:'power1.out'},1.5)
   .to(line,{opacity:0,duration:.7,ease:'power1.out'},1.75)
   .to(p.querySelector('.pl5-bg'),{opacity:0,duration:.75,ease:'power1.inOut'},1.8)
   .add(o.done,1.85)
   .to(sys,{opacity:0,duration:.6,ease:'power1.in'},2.3);
  /* if the window is resized or rotated mid-flight, the landing spot moves: skip straight to the site */
  var w0=innerWidth;addEventListener('resize',function rs(){if(Math.abs(innerWidth-w0)>40){removeEventListener('resize',rs);t.progress(1)}});
};
