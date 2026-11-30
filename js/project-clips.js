/* project-clips.js - short, silent, looping preview clips on the project cards.
   A card only shows a clip if its file exists (video[data-clip]); otherwise the card keeps its original preview.
   Clips load when the card is near the screen, play only while visible, and stay still for
   reduced-motion or data-saver users. The full walkthrough (with controls) opens from the HMS card. */
(function(){
  /* Clip files that really exist in /assets. A card only requests a clip that is listed here, so a missing
     file never causes a 404. After uploading a clip, add its path to this list, e.g. 'assets/taskify-clip.mp4'. */
  var AVAILABLE=[];
  /* Real project screenshots. Key = clip name from data-clip, value = image path. Leave empty until the file exists;
     listed images replace the drawn preview on that card, and a failed load puts the drawn preview back.
     Example: SHOTS['taskify']='assets/screens/taskify.jpg'. Use only genuine screenshots of the real project. */
  var SHOTS={};
  [].forEach.call(document.querySelectorAll('video[data-clip]'),function(v){
    var m=/([a-z0-9-]+)-clip\.mp4$/.exec(v.getAttribute('data-clip')||''),box=v.parentNode;
    if(!m||!SHOTS[m[1]]||!box||!box.classList.contains('pv'))return;
    var im=new Image();im.className='pv-shot';im.alt='';im.decoding='async';
    im.onload=function(){box.insertBefore(im,box.firstChild);box.classList.add('has-shot')};
    im.src=SHOTS[m[1]];
  });
  var clips=[].slice.call(document.querySelectorAll('video[data-clip]')).filter(function(v){return AVAILABLE.indexOf(v.getAttribute('data-clip'))>-1});
  if(!clips.length)return;
  var calm=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  var saver=navigator.connection&&navigator.connection.saveData;
  var visible=new WeakMap();

  function live(v){
    v.parentNode.classList.add('clip-live');
    v.setAttribute('data-live','1');
    if(visible.get(v))play(v);
  }
  function play(v){
    if(calm||saver||document.hidden||!v.getAttribute('data-live'))return;
    var p=v.play();if(p&&p.catch)p.catch(function(){});
  }
  function load(v){
    if(v.getAttribute('data-started'))return;
    v.setAttribute('data-started','1');
    v.muted=true;
    v.preload='auto';   /* HTML has preload=none, which stops load() from fetching, so loadeddata never fired */
    v.addEventListener('loadeddata',function(){live(v)},{once:true});
    v.addEventListener('error',function(){},{once:true});   /* missing file: card keeps its old preview */
    v.src=v.getAttribute('data-clip');
    v.load();
  }

  if(!('IntersectionObserver' in window)){clips.forEach(function(v){visible.set(v,true);load(v)});return}
  /* observe the container: the video itself is display:none until its file has loaded */
  var byBox=new Map();
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){
      var v=byBox.get(e.target);if(!v)return;
      visible.set(v,e.isIntersecting);
      if(e.isIntersecting){load(v);play(v)}else v.pause();
    });
  },{rootMargin:'200px 0px',threshold:.25});
  clips.forEach(function(v){byBox.set(v.parentNode,v);io.observe(v.parentNode)});
  document.addEventListener('visibilitychange',function(){
    clips.forEach(function(v){if(document.hidden)v.pause();else if(visible.get(v))play(v)});
  });
})();