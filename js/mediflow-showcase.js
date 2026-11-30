(function(){
var $=function(s){return document.querySelector(s)},$$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
var SC=[0,7,17,27,39,51],END=60;
var TITLES=["Platform Introduction","Order & Leave Management","Store & Inventory Management","Field Force & GPS Tracking","Challan Verification & Surgery Planner","Final Platform Reveal"];
var frame=$('#frame'),stage=$('#stage'),scenes=$$('.scene');
var clamp=function(x,a,b){a=a==null?0:a;b=b==null?1:b;return Math.min(b,Math.max(a,x))};
var ease=function(x){return x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2};
function fit(){stage.style.transform='scale('+(frame.clientWidth/1920)+')'}
window.addEventListener('resize',fit);fit();

/* ---- builders ---- */
var MODS=["Order Management","My Leave Status","Leave Approval","Store & Inventory","Coordinator","Field Tracking","Challan Verification","Surgery Planner"];
$$('.side').forEach(function(s){var a=+s.dataset.active;s.innerHTML='<div class="sl">MODULES</div>'+MODS.map(function(m,i){return '<div class="si'+(i===a?' on':'')+'"><i>'+(i+1)+'</i>'+m+'</div>'}).join('')+'<div class="sf">v2.4 · Demo data only</div>'});

var pts='';for(var i=0;i<34;i++){var sz=2+Math.random()*3;pts+='<i class="pt" style="left:'+(Math.random()*100)+'%;top:'+(Math.random()*100)+'%;width:'+sz+'px;height:'+sz+'px;animation-duration:'+(6+Math.random()*9)+'s;animation-delay:-'+(Math.random()*8)+'s"></i>'}
$('#pts').innerHTML=pts;

var LV={7:['l1','2'],8:['l1','2'],9:['l1','1'],14:['l2','1'],15:['l2','2'],17:['l3','1'],21:['l1','1'],22:['l1','2'],23:['l1','1'],28:['l4','2'],29:['l4','1'],30:['l4','1']};
var ch='';['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].forEach(function(d){ch+='<div class="dw">'+d+'</div>'});
for(var c=0;c<35;c++){var day=c,blank=(day<1||day>31),lv=LV[day];
  ch+='<div class="d '+(blank?'e ':'')+(lv?lv[0]+' ':'')+((c%7)>=5?'we ':'')+'a a-fade" style="--d:'+(7.3+c*.015).toFixed(3)+'s">'+(blank?'':day)+(lv?'<small>'+lv[1]+' on leave</small>':'')+'</div>'}
$('#cal').innerHTML=ch;

/* map */
var bl='';for(var x=0;x<1100;x+=120)for(var y=0;y<766;y+=100){var o=.35+((x*7+y*3)%5)*.07;bl+='<rect x="'+(x+12)+'" y="'+(y+12)+'" width="96" height="76" rx="10" fill="rgba(24,42,98,'+o.toFixed(2)+')"/>'}
$('#blocks').innerHTML=bl;
var rd='';[60,150,330,470,620,700].forEach(function(yy){rd+='<line x1="0" y1="'+yy+'" x2="1100" y2="'+yy+'" stroke-width="16"/>'});
[140,270,400,550,700,830,960].forEach(function(xx){rd+='<line x1="'+xx+'" y1="0" x2="'+xx+'" y2="766" stroke-width="16"/>'});
$('#roads').innerHTML=rd;

/* ecosystem */
var CX=960,CY=525,RX=650,RY=345,FLOW=[0,3,4,5,6,7,2,1];
var DESC=["Create & track orders","Status & history","Department calendar","Availability & preparation","Assign deliveries","GPS routes & trips","Document matching","Schedules & duties"];
var es='<defs><radialGradient id="hg"><stop offset="0" stop-color="#2f6bff"/><stop offset="1" stop-color="#0b1a4a"/></radialGradient><filter id="eg" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>';
es+='<ellipse class="rr" cx="'+CX+'" cy="'+CY+'" rx="'+RX+'" ry="'+RY+'" fill="none" stroke="rgba(120,170,255,.3)" stroke-width="2" stroke-dasharray="4 10"/>';
var NP=[];
FLOW.forEach(function(m,k){var a=(-90+k*45)*Math.PI/180,nx=CX+RX*Math.cos(a),ny=CY+RY*Math.sin(a);NP.push([nx,ny]);
 es+='<line x1="'+CX+'" y1="'+CY+'" x2="'+nx.toFixed(1)+'" y2="'+ny.toFixed(1)+'" pathLength="1" stroke="rgba(34,211,238,.45)" stroke-width="2" stroke-dasharray="1" style="animation:draw 1s '+(.6+k*.2)+'s both"/>'});
FLOW.forEach(function(m,k){var n=NP[k];
 es+='<g transform="translate('+n[0].toFixed(1)+','+n[1].toFixed(1)+')"><g class="nd" style="animation-delay:'+(1+k*.2)+'s"><rect x="-140" y="-44" width="280" height="88" rx="22" fill="rgba(14,26,64,.92)" stroke="rgba(110,160,255,.45)" stroke-width="1.5"/><circle cx="-96" cy="0" r="23" fill="url(#hg)"/><text x="-96" y="6" text-anchor="middle" fill="#fff" font-family="Space Grotesk" font-weight="700" font-size="19">'+(m+1)+'</text><text x="-60" y="-4" fill="#fff" font-family="Space Grotesk" font-weight="600" font-size="21">'+MODS[m].replace('My Leave Status','Leave Management').replace('Field Tracking','Field Force Tracking').replace('Challan Verification','Challan Verification')+'</text><text x="-60" y="22" fill="#8fa0c9" font-size="14">'+DESC[m]+'</text></g></g>'});
for(var p=0;p<8;p++)es+='<circle id="pl'+p+'" r="6" fill="#22d3ee" filter="url(#eg)" opacity="0"/>';
es+='<g transform="translate('+CX+','+CY+')"><circle class="hubp" r="120" fill="rgba(47,107,255,.35)"/><circle r="120" fill="url(#hg)" stroke="rgba(160,200,255,.6)" stroke-width="2"/><text y="4" text-anchor="middle" fill="#fff" font-family="Space Grotesk" font-weight="700" font-size="38">MediFlow</text><text y="34" text-anchor="middle" fill="#9fc2ff" font-size="15" letter-spacing="3">CORE PLATFORM</text></g>';
$('#eco').innerHTML=es;

/* ---- caches ---- */
scenes.forEach(function(s){s._t=[].slice.call(s.querySelectorAll('[data-at]'));s._d=[].slice.call(s.querySelectorAll('[data-at2]'));s._c=[].slice.call(s.querySelectorAll('.cnt'))});

/* ---- engine ---- */
var t=0,playing=true,cur=-1,last=performance.now(),force=false;
function resetScene(s){s._t.forEach(function(e){e.classList.remove('t')});s._d.forEach(function(e){e.classList.remove('d')})}
function enter(i){
  var old=scenes[cur];
  if(old&&cur!==i){old.classList.remove('show');(function(o){setTimeout(function(){if(scenes[cur]!==o){o.classList.remove('run');resetScene(o)}},800)})(old)}
  var n=scenes[i];resetScene(n);n.classList.remove('run','show');void n.offsetWidth;n.classList.add('run','show');
  cur=i;$('#hn').textContent=('0'+(i+1)).slice(-2);$('#ht').textContent=TITLES[i];
  $$('#chips button').forEach(function(b,k){b.classList.toggle('on',k===i)});
}
var routeP=$('#routeP'),routeL=routeP.getTotalLength(),veh=$('#veh'),dist=$('#dist'),eta=$('#eta');
function route(lt){
  var p=ease(clamp((lt-3.2)/6.2));
  routeP.setAttribute('stroke-dashoffset',(1-p).toFixed(4));routeP.setAttribute('opacity',p>0.002?1:0);
  var pt=routeP.getPointAtLength(p*routeL);veh.setAttribute('transform','translate('+pt.x.toFixed(1)+','+pt.y.toFixed(1)+')');
  dist.textContent=(14.8*(1-p)).toFixed(1);eta.textContent=Math.round(32*(1-p));
}
function eco(lt){
  for(var i=0;i<8;i++){var el=document.getElementById('pl'+i);if(!el)continue;
    if(lt<2.6){el.setAttribute('opacity',0);continue}
    var f=((lt-2.6)*.4+i/8)%1,n=NP[i];
    el.setAttribute('cx',(CX+(n[0]-CX)*f).toFixed(1));el.setAttribute('cy',(CY+(n[1]-CY)*f).toFixed(1));el.setAttribute('opacity',(Math.sin(f*Math.PI)*.95).toFixed(2));
  }
}
function update(lt){
  var s=scenes[cur];
  s._t.forEach(function(e){e.classList.toggle('t',lt>=+e.dataset.at)});
  s._d.forEach(function(e){e.classList.toggle('d',lt>=+e.dataset.at2)});
  s._c.forEach(function(e){var f=+e.dataset.from,to=+e.dataset.to,at=+e.dataset.start||0,du=+e.dataset.dur||2,p=ease(clamp((lt-at)/du));e.textContent=(f+(to-f)*p).toFixed(+e.dataset.dec||0)});
  if(cur===3)route(lt);
  if(cur===5)eco(lt);
}
function fmt(x){x=Math.floor(x);return ('0'+Math.floor(x/60)).slice(-2)+':'+('0'+(x%60)).slice(-2)}
var bf=$('#bf'),tc=$('#tc');
function tick(now){
  var dt=Math.min(.1,(now-last)/1000);last=now;
  if(playing){t+=dt;if(t>=END)t=0}
  var i=0;for(var k=0;k<SC.length;k++)if(t>=SC[k])i=k;
  if(i!==cur||force){enter(i);force=false}
  update(t-SC[i]);
  bf.style.width=(t/END*100)+'%';tc.textContent=fmt(t)+' / 01:00';
  requestAnimationFrame(tick);
}
function seek(x){t=clamp(x,0,END-.01);force=true}
function setPlay(v){playing=v;frame.classList.toggle('paused',!v);$('#pp').textContent=v?'❚❚':'▶'}

/* ---- controls ---- */
var bar=$('#bar');SC.slice(1).forEach(function(s){var u=document.createElement('u');u.style.left=(s/END*100)+'%';bar.appendChild(u)});
var chips=$('#chips');SC.forEach(function(s,i){var b=document.createElement('button');b.textContent=i+1;b.title=TITLES[i];b.onclick=function(){seek(s)};chips.appendChild(b)});
bar.addEventListener('click',function(e){var r=bar.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*END,k=0;for(var j=0;j<SC.length;j++)if(x>=SC[j])k=j;seek(SC[k])});
$('#pp').onclick=function(){setPlay(!playing)};
$('#rp').onclick=function(){seek(0);setPlay(true)};
$('#fs').onclick=function(){var el=document.documentElement;if(!document.fullscreenElement){(el.requestFullscreen||el.webkitRequestFullscreen||function(){}).call(el)}else{document.exitFullscreen()}};
var hide;function showUI(){frame.classList.add('ui');clearTimeout(hide);hide=setTimeout(function(){frame.classList.remove('ui')},2600)}
['mousemove','touchstart','click'].forEach(function(ev){frame.addEventListener(ev,showUI,{passive:true})});showUI();
window.addEventListener('keydown',function(e){
  if(e.code==='Space'){e.preventDefault();setPlay(!playing)}
  else if(e.key==='ArrowRight'){seek(SC[Math.min(5,cur+1)])}
  else if(e.key==='ArrowLeft'){seek(SC[Math.max(0,cur-1)])}
  else if(e.key==='r'||e.key==='R'){seek(0);setPlay(true)}
  else if(e.key==='f'||e.key==='F'){$('#fs').click()}
});
document.addEventListener('visibilitychange',function(){last=performance.now()});
if(document.fonts&&document.fonts.ready){document.fonts.ready.then(function(){fit()})}
requestAnimationFrame(function(n){last=n;tick(n)});
})();
