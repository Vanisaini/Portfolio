/* polish.js – small, optional enhancements. Safe to remove; the site works without it. */
(function(){
  var fine=window.matchMedia('(hover:hover) and (pointer:fine)').matches;
  var calm=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  if(!fine||calm)return;                      // no tilt on touch screens or reduced-motion
  document.querySelectorAll('.lp-clip,.cd.rv,.mk3').forEach(function(el){
    if(el.classList.contains('mk3'))return;
    el.classList.add('tilt');
    el.addEventListener('pointermove',function(e){
      var r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
      el.classList.add('is-tilting');
      el.style.transform='perspective(900px) rotateY('+(x*5).toFixed(2)+'deg) rotateX('+(-y*5).toFixed(2)+'deg) translateZ(0)';
    });
    el.addEventListener('pointerleave',function(){el.classList.remove('is-tilting');el.style.transform='';});
  });
})();