/* hotel-video.js - Hotel Management System video dialog. Plain JS, no autoplay (plays only after a click).
   If neither the poster nor the video file exists, the card shows no video UI at all. */
(function(){
  var d=document,card=d.getElementById('hotel-management'),dlg=d.getElementById('hmsDialog');
  if(!card||!dlg)return;
  var open=d.getElementById('hmsOpen'),cta=d.getElementById('hmsCta'),close=d.getElementById('hmsClose'),
      fs=d.getElementById('hmsFs'),vid=d.getElementById('hmsVideo'),err=d.getElementById('hmsErr'),
      ch=d.getElementById('hmsCh'),img=card.querySelector('.hms-poster'),opener=null;

  /* The card shows a player only if real media exists: the poster image, or else the first frame of the mp4. */
  var VIDEO='assets/hotel-management-demo.mp4';
  /* No play button unless the demo video really loads: the card starts as "no-demo" and drops it only after the file is verified. */
  card.classList.add('no-demo');
  function demoOk(){card.classList.remove('no-demo');open.disabled=false;cta.disabled=false}
  function checkDemo(){
    var saver=navigator.connection&&navigator.connection.saveData;
    if(saver){demoOk();return}   /* data-saver: skip the probe; the player still reports errors itself */
    var p=d.createElement('video');
    p.preload='metadata';p.muted=true;p.setAttribute('playsinline','');
    p.addEventListener('loadedmetadata',function(){if(p.videoWidth>0)demoOk();p.removeAttribute('src');p.load()},{once:true});
    p.src=VIDEO;
  }
  function ready(){
    card.classList.add('is-ready');
    checkDemo();
  }
  var probe=new Image();
  probe.onload=function(){img.src=probe.src;ready()};
  probe.onerror=function(){
    var t=d.createElement('video');
    t.className='hms-thumb';t.muted=true;t.setAttribute('playsinline','');t.preload='metadata';t.tabIndex=-1;t.setAttribute('aria-hidden','true');
    t.addEventListener('loadeddata',function(){open.insertBefore(t,open.firstChild);img.remove();ready()},{once:true});
    t.src=VIDEO+'#t=0.5';
  };
  probe.src=img.getAttribute('data-src');

  function show(trigger){
    opener=trigger;err.hidden=true;
    if(typeof dlg.showModal==='function')dlg.showModal();else dlg.setAttribute('open','');
    d.documentElement.classList.add('hms-lock');
    close.focus();
    /* started by the user's click, so this is not autoplay; if the browser refuses, the controls are right there */
    if(!err.hidden)return;
    var pr=vid.play();if(pr&&pr.catch)pr.catch(function(){});
  }
  function hide(){
    if(dlg.open){if(typeof dlg.close==='function')dlg.close();else dlg.removeAttribute('open')}
  }
  dlg.addEventListener('close',function(){
    vid.pause();
    d.documentElement.classList.remove('hms-lock');
    if(d.fullscreenElement&&d.exitFullscreen)d.exitFullscreen();
    if(opener&&opener.focus)opener.focus();
  });
  open.addEventListener('click',function(){show(open)});
  cta.addEventListener('click',function(){show(cta)});
  close.addEventListener('click',hide);
  /* click on the dark backdrop closes; clicks inside the pane do not */
  dlg.addEventListener('click',function(e){if(e.target===dlg)hide()});

  /* missing/broken video file: say so instead of showing a dead player */
  var src=vid.querySelector('source');
  if(src)src.addEventListener('error',function(){err.hidden=false});
  vid.addEventListener('error',function(){err.hidden=false});

  /* fullscreen (standard, WebKit prefix, iOS video fallback) */
  fs.addEventListener('click',function(){
    var el=vid.parentNode;
    if(d.fullscreenElement||d.webkitFullscreenElement){(d.exitFullscreen||d.webkitExitFullscreen).call(d);return}
    if(el.requestFullscreen)el.requestFullscreen().catch(function(){});
    else if(el.webkitRequestFullscreen)el.webkitRequestFullscreen();
    else if(vid.webkitEnterFullscreen)vid.webkitEnterFullscreen();
  });
  if(!(d.fullscreenEnabled||d.webkitFullscreenEnabled||vid.webkitEnterFullscreen))fs.hidden=true;

  /* optional chapters: <li data-t="seconds"> becomes a seek button */
  [].forEach.call(ch.querySelectorAll('li[data-t]'),function(li){
    var t=parseFloat(li.getAttribute('data-t'));if(isNaN(t))return;
    var b=d.createElement('button');b.type='button';b.textContent=li.textContent;
    b.addEventListener('click',function(){
      var go=function(){vid.currentTime=t;vid.play().catch(function(){})};
      /* only (re)load a video that has never loaded; load() on a loaded video resets it to 0:00 and cancels the seek */
      if(vid.readyState>0){go();return}
      vid.addEventListener('loadedmetadata',go,{once:true});
      if(vid.preload==='none')vid.load();
    });
    li.textContent='';li.appendChild(b);
  });
})();