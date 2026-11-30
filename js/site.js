/* site.js — nav, reveal, split text, counters, typed roles, 3D globe, cube, tilt, cursor glow */
(function(){
var d=document,$=function(s,c){return[].slice.call((c||d).querySelectorAll(s))},
fine=matchMedia('(hover:hover) and (pointer:fine)').matches,
rm=matchMedia('(prefers-reduced-motion: reduce)').matches,
EMAIL='vanisaini01615@gmail.com',EASE='cubic-bezier(.2,.8,.2,1)';

/* ---------- mobile nav ---------- */
var b=d.getElementById('bg'),n=d.getElementById('nav');
if(b&&n){
b.addEventListener('click',function(e){e.stopPropagation();b.setAttribute('aria-expanded',n.classList.toggle('open'))});
d.addEventListener('click',function(e){if(!n.contains(e.target)){n.classList.remove('open');b.setAttribute('aria-expanded','false')}});
d.addEventListener('keydown',function(e){if(e.key==='Escape'){n.classList.remove('open');b.setAttribute('aria-expanded','false')}})}

/* ---------- header, progress, back-to-top, timeline line ---------- */
var hd=d.querySelector('.hd'),pg=d.getElementById('prog'),tp=d.getElementById('top'),tk=false,tlw=d.querySelector('.tlw');
function sc(){var y=window.scrollY,h=d.documentElement.scrollHeight-innerHeight;
if(hd)hd.classList.toggle('sc',y>20);if(tp)tp.classList.toggle('on',y>600);if(pg)pg.style.width=(h>0?y/h*100:0)+'%';
if(tlw){var r=tlw.getBoundingClientRect(),p=(innerHeight*.7-r.top)/r.height;tlw.style.setProperty('--p',Math.max(.04,Math.min(1,p)).toFixed(3))}
tk=false}
addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(sc)}},{passive:true});sc();
if(tp)tp.addEventListener('click',function(){scrollTo({top:0,behavior:rm?'auto':'smooth'})});

/* ---------- split headings into words ---------- */
var wi;
function split(node){
[].slice.call(node.childNodes).forEach(function(c){
if(c.nodeType===3){var f=d.createDocumentFragment();
c.textContent.split(/(\s+)/).forEach(function(t){if(!t)return;
if(/^\s+$/.test(t))f.appendChild(d.createTextNode(' '));
else{var o=d.createElement('span'),i=d.createElement('span');o.className='wd';i.textContent=t;i.style.setProperty('--i',wi++);o.appendChild(i);f.appendChild(o)}});
node.replaceChild(f,c)}
else if(c.nodeType===1)split(c)})}
$('.sp').forEach(function(el){wi=0;el.setAttribute('aria-label',el.textContent);split(el)});
setTimeout(function(){$('h1.sp').forEach(function(e){e.classList.add('in')})},120);

/* ---------- counters ---------- */
function cnt(el){var to=+el.dataset.to,s=el.dataset.sfx||'',t0=null;
if(rm){el.textContent=to.toLocaleString('en-IN')+s;return}
(function f(t){t0=t0||t;var p=Math.min((t-t0)/1700,1);el.textContent=Math.round(to*(1-Math.pow(1-p,4))).toLocaleString('en-IN')+s;if(p<1)requestAnimationFrame(f)})(performance.now())}

/* ---------- reveal on scroll ---------- */
$('.rv').forEach(function(el){var sib=[].filter.call(el.parentNode.children,function(c){return c.classList.contains('rv')});el.style.setProperty('--d',(Math.min(sib.indexOf(el),5)*.09)+'s')});
var els=$('.rv,[data-to]');
if('IntersectionObserver' in window&&!rm){
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');[].forEach.call(e.target.querySelectorAll('.sp'),function(h){h.classList.add('in')});if(e.target.dataset.to)cnt(e.target);io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -5% 0px'});
els.forEach(function(e){io.observe(e)})
}else{els.forEach(function(e){e.classList.add('in');if(e.dataset.to)cnt(e)});$('.sp').forEach(function(e){e.classList.add('in')})}

/* ---------- typed roles ---------- */
var ty=d.getElementById('typed');
if(ty){var roles=(ty.dataset.roles||'').split('|').filter(Boolean);
if(rm||!roles.length)ty.textContent=roles[0]||'';
else{var ri=0,ci=0,del=false;setTimeout(function tick(){var r=roles[ri],t=del?30:68;ty.textContent=r.slice(0,ci);
if(!del&&ci===r.length){del=true;t=1600}else if(del&&ci===0){del=false;ri=(ri+1)%roles.length;t=350}else ci+=del?-1:1;
setTimeout(tick,t)},1200)}}

/* ---------- demo video: shows when assets/fms-demo.mp4 exists ---------- */
var dv=d.getElementById('demoVid');
if(dv){var vb=dv.parentNode,okv=function(){dv.hidden=false;vb.classList.add('ready')};dv.addEventListener('loadedmetadata',okv);if(dv.readyState>0)okv()}

/* ---------- copy buttons + contact form ---------- */
$('.cp').forEach(function(c){c.addEventListener('click',function(){var o=c.textContent;
(navigator.clipboard?navigator.clipboard.writeText(c.dataset.copy):Promise.reject()).then(function(){c.textContent='Copied ✓';setTimeout(function(){c.textContent=o},1500)},function(){})})});
var f=d.getElementById('mailform');
if(f){var fst=d.getElementById('formStatus'),fmm=d.getElementById('fm'),fcn=d.getElementById('fmCount');
var say=function(t,bad){if(fst){fst.textContent=t;fst.className='fst'+(bad?' err':'')}};
if(fmm&&fcn){var upd=function(){fcn.textContent=fmm.value.length+' / '+fmm.maxLength};fmm.addEventListener('input',upd);upd()}
f.addEventListener('submit',function(e){e.preventDefault();var nm=d.getElementById('fn').value.trim().slice(0,80),msg=d.getElementById('fm').value.trim().slice(0,1000);
if(!nm||!msg){say('Please add your name and a message first.',true);return}
say('Your email app should open with this message ready. It is not sent until you press Send there. If nothing opens, write to '+EMAIL+' directly.');
location.href='mailto:'+EMAIL+'?subject='+encodeURIComponent('Portfolio message from '+nm)+'&body='+encodeURIComponent(msg+'\n\n— '+nm)})}

/* ---------- hero portrait fallback (was an inline onerror attribute; moved here so the CSP can block inline handlers) ---------- */
$('.arch img').forEach(function(im){function bad(){var hv=im.closest('.hv');if(hv)hv.classList.add('noimg');im.remove()}im.addEventListener('error',bad);if(im.complete&&im.naturalWidth===0)bad()});

/* ---------- pointer (shared) ---------- */
var mx=0,my=0;
addEventListener('pointermove',function(e){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5},{passive:true});

/* ---------- IT-themed 3D scene: server racks + cloud core + data packets + code glyphs (canvas, no libs) ---------- */
function scene(cv){
var x=cv.getContext('2d');if(!x)return;
var hero=cv.dataset.mode==='hero',W,H,DPR=Math.min(devicePixelRatio||1,2),cmx=0,cmy=0,run=true,pk=[],lastSp=0,ay=0,ax=0,R=1,cx=0,cy=0,i,
FL=.85,GL=['{ }','</>','SQL','API','01','py','GCP','git'],
FS=[[0,1,2,3],[4,5,6,7],[0,4,7,3],[1,5,6,2],[0,1,5,4],[3,2,6,7]],
NM=[[0,0,-1],[0,0,1],[-1,0,0],[1,0,0],[0,-1,0],[0,1,0]],
SX=[-1,1,1,-1,-1,1,1,-1],SY=[-1,-1,1,1,-1,-1,1,1],SZ=[-1,-1,-1,-1,1,1,1,1],
BX=[],CORE={x:0,y:-.15,z:0,w:.52,h:.52,d:.52,ph:0,core:true};
for(i=0;i<7;i++){var an0=i/7*6.2832+.3,hh=.85+((i*37)%5)*.17;BX.push({x:Math.cos(an0)*2.1,z:Math.sin(an0)*1.45,y:FL-hh/2,w:.4,h:hh,d:.4,ph:i*1.3})}
function size(){W=cv.clientWidth;H=cv.clientHeight;cv.width=W*DPR;cv.height=H*DPR;x.setTransform(DPR,0,0,DPR,0,0)}
size();addEventListener('resize',size);
function rt(px,py,pz){var c=Math.cos(ay),s=Math.sin(ay),x1=px*c+pz*s,z1=-px*s+pz*c,ca=Math.cos(ax),sa=Math.sin(ax);return[x1,py*ca+z1*sa,-py*sa+z1*ca]}
function pj(p){var s=1/(1-p[2]*.16);return[cx+p[0]*R*s,cy+p[1]*R*s,p[2],s]}
function pr(a,b,c){return pj(rt(a,b,c))}
function box(b,t){var V=[],k,f,n,br,q,col=b.core?[34,100,112]:[18,68,82];
for(k=0;k<8;k++)V.push(pr(b.x+SX[k]*b.w/2,b.y+SY[k]*b.h/2,b.z+SZ[k]*b.d/2));
for(f=0;f<6;f++){n=rt(NM[f][0],NM[f][1],NM[f][2]);if(n[2]<=.02)continue;
br=.5+.5*Math.max(0,-n[0]*.35-n[1]*.6+n[2]*.7);q=FS[f];
x.fillStyle='rgb('+(col[0]*br|0)+','+(col[1]*br|0)+','+(col[2]*br|0)+')';x.strokeStyle=b.core?'rgba(243,196,90,.9)':'rgba(243,196,90,.38)';x.lineWidth=b.core?1.6:1;
x.beginPath();x.moveTo(V[q[0]][0],V[q[0]][1]);for(k=1;k<4;k++)x.lineTo(V[q[k]][0],V[q[k]][1]);x.closePath();x.fill();x.stroke();
if(f<4&&!b.core){var tA=V[q[0]],tB=V[q[1]],bB=V[q[2]],bA=V[q[3]];
for(k=1;k<=3;k++){var u=k/4,yy=u-.125,l0x=tA[0]+(bA[0]-tA[0])*u,l0y=tA[1]+(bA[1]-tA[1])*u,l1x=tB[0]+(bB[0]-tB[0])*u,l1y=tB[1]+(bB[1]-tB[1])*u;
x.strokeStyle='rgba(0,0,0,.38)';x.lineWidth=1;x.beginPath();x.moveTo(l0x,l0y);x.lineTo(l1x,l1y);x.stroke();
var m0x=tA[0]+(bA[0]-tA[0])*yy,m0y=tA[1]+(bA[1]-tA[1])*yy,m1x=tB[0]+(bB[0]-tB[0])*yy,m1y=tB[1]+(bB[1]-tB[1])*yy,lx=m0x+(m1x-m0x)*.15,ly=m0y+(m1y-m0y)*.15,on=Math.sin(t*.004+b.ph+k*1.7)>-.25;
x.fillStyle=on?(k%2?'#5EEAD4':'#F3C45A'):'rgba(255,255,255,.18)';if(on){x.shadowColor=x.fillStyle;x.shadowBlur=8}
x.beginPath();x.arc(lx,ly,1.8*tA[3],0,6.283);x.fill();x.shadowBlur=0}}}}
function draw(t){
cmx+=(mx-cmx)*.05;cmy+=(my-cmy)*.05;ay=t*.00013+cmx*1.2+.6;ax=.42+cmy*.35;
R=Math.min(W,H)*(hero?.3:.25);cx=W/2;cy=H*.47;x.clearRect(0,0,W,H);
/* floor grid */
x.lineWidth=1;x.strokeStyle='rgba(127,219,255,.11)';x.beginPath();
for(i=-6;i<=6;i++){var p1=pr(-3.4,FL,i*.5),p2=pr(3.4,FL,i*.5),p3=pr(i*.5,FL,-3),p4=pr(i*.5,FL,3);x.moveTo(p1[0],p1[1]);x.lineTo(p2[0],p2[1]);x.moveTo(p3[0],p3[1]);x.lineTo(p4[0],p4[1])}x.stroke();
/* core glow */
var cp=pr(CORE.x,CORE.y,CORE.z),pulse=.8+.2*Math.sin(t*.003),g=x.createRadialGradient(cp[0],cp[1],0,cp[0],cp[1],R*1.5);
g.addColorStop(0,'rgba(243,196,90,'+(.22*pulse).toFixed(3)+')');g.addColorStop(.5,'rgba(20,160,190,.1)');g.addColorStop(1,'rgba(20,160,190,0)');x.fillStyle=g;x.fillRect(0,0,W,H);
/* cables rack -> core */
var CB=[];x.lineWidth=1.2;x.strokeStyle='rgba(243,196,90,.28)';
BX.forEach(function(b,k){var p0=pr(b.x,b.y-b.h/2,b.z),c=pr(b.x*.5,Math.min(b.y-b.h/2,CORE.y)-.55,b.z*.5);CB[k]=[p0,c,cp];x.beginPath();x.moveTo(p0[0],p0[1]);x.quadraticCurveTo(c[0],c[1],cp[0],cp[1]);x.stroke()});
/* boxes far -> near */
var L=BX.concat([CORE]).map(function(b){return[rt(b.x,b.y,b.z)[2],b]});L.sort(function(a,b){return a[0]-b[0]});L.forEach(function(e){box(e[1],t)});
/* data packets */
if(t-lastSp>420){lastSp=t;pk.push({k:(Math.random()*BX.length)|0,p:0,d:Math.random()<.5?1:-1});if(pk.length>11)pk.shift()}
for(i=pk.length-1;i>=0;i--){var q=pk[i];q.p+=.011;if(q.p>=1){pk.splice(i,1);continue}
var u=q.d>0?q.p:1-q.p,c2=CB[q.k],o=1-u,px=o*o*c2[0][0]+2*o*u*c2[1][0]+u*u*c2[2][0],py=o*o*c2[0][1]+2*o*u*c2[1][1]+u*u*c2[2][1];
x.fillStyle=q.d>0?'#FFE29A':'#5EEAD4';x.shadowColor=x.fillStyle;x.shadowBlur=14;x.beginPath();x.arc(px,py,2.8,0,6.283);x.fill();x.shadowBlur=0}
/* floating code glyphs */
x.textAlign='center';
GL.forEach(function(gl,j){var an=t*.00035*(j%2?-1:1)+j*(6.2832/GL.length),p=pr(Math.cos(an)*3,-1.1+((j*53)%7)*.34,Math.sin(an)*2),al=Math.max(.12,Math.min(.9,(p[2]+2.4)/4.4));
x.font='600 '+Math.round(15*p[3])+'px "JetBrains Mono",ui-monospace,monospace';x.fillStyle=(j%2?'rgba(127,219,255,':'rgba(243,196,90,')+al.toFixed(2)+')';x.fillText(gl,p[0],p[1])})}
var _lt=0,_gap=(innerWidth<760)?33:0;
function loop(t){if(run){requestAnimationFrame(loop);if(t-_lt>=_gap){_lt=t;draw(t)}}}
if(rm){draw(2600);return}
if('IntersectionObserver' in window)new IntersectionObserver(function(es){var v=es[0].isIntersecting;if(v&&!run){run=true;requestAnimationFrame(loop)}else if(!v)run=false}).observe(cv);
requestAnimationFrame(loop)}
$('.g3d').forEach(scene);

/* ---------- 3D cube (auto-spin + drag) ---------- */
var cube=d.getElementById('cube');
if(cube){var st=cube.parentNode,rx=-22,ry=30,vx=0,vy=.35,drag=false,lx=0,ly=0,vis=true;
function ap(){cube.style.transform='rotateX('+rx.toFixed(1)+'deg) rotateY('+ry.toFixed(1)+'deg)'}ap();
if(!rm){
st.addEventListener('pointerdown',function(e){drag=true;lx=e.clientX;ly=e.clientY;st.setPointerCapture&&st.setPointerCapture(e.pointerId)});
st.addEventListener('pointermove',function(e){if(!drag)return;vy=(e.clientX-lx)*.45;vx=-(e.clientY-ly)*.45;lx=e.clientX;ly=e.clientY;ry+=vy;rx+=vx;ap()});
['pointerup','pointercancel','pointerleave'].forEach(function(ev){st.addEventListener(ev,function(){drag=false})});
if('IntersectionObserver' in window)new IntersectionObserver(function(es){vis=es[0].isIntersecting}).observe(st);
(function spin(){requestAnimationFrame(spin);if(!vis||drag)return;ry+=vy;rx+=vx;vy+=(.35-vy)*.03;vx*=.96;rx+=(-22-rx)*.008;ap()})()}}

if(!fine||rm)return;

/* ---------- cursor glow ---------- */
var cg=d.createElement('div');cg.className='cg';cg.setAttribute('aria-hidden','true');d.body.appendChild(cg);
var cxp=0,cyp=0,tx=0,ty2=0;
addEventListener('pointermove',function(e){tx=e.clientX;ty2=e.clientY;cg.classList.add('on')},{passive:true});
d.addEventListener('pointerleave',function(){cg.classList.remove('on')});
(function mv(){cxp+=(tx-cxp)*.12;cyp+=(ty2-cyp)*.12;cg.style.transform='translate3d('+cxp.toFixed(1)+'px,'+cyp.toFixed(1)+'px,0)';requestAnimationFrame(mv)})();

/* ---------- hero: 3D tilt + depth parallax ---------- */
var h=d.getElementById('hero'),v=d.getElementById('hv');
if(h&&v){var deps=$('[data-d]',v);
h.addEventListener('pointermove',function(e){var r=h.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;
v.style.transform='perspective(1200px) rotateY('+(px*8).toFixed(2)+'deg) rotateX('+(-py*5).toFixed(2)+'deg)';
deps.forEach(function(el){var k=+el.dataset.d;el.style.transform='translate3d('+(px*k).toFixed(1)+'px,'+(py*k).toFixed(1)+'px,0)'})});
h.addEventListener('pointerleave',function(){v.style.transform='';deps.forEach(function(el){el.style.transform=''})})}

/* ---------- magnetic buttons ---------- */
$('.btn').forEach(function(el){
el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2);el.style.translate=(dx*.2).toFixed(1)+'px '+(dy*.3).toFixed(1)+'px'});
el.addEventListener('pointerleave',function(){el.style.translate=''})});

/* ---------- card spotlight + 3D tilt ---------- */
$('.cd').forEach(function(el){if(el.tagName==='FORM')return;var back;
el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect(),px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height,k=r.width>560?1.4:5;
clearTimeout(back);el.style.transition='transform .12s ease-out,border-color .3s,box-shadow .4s';
el.style.setProperty('--mx',(px*100).toFixed(1)+'%');el.style.setProperty('--my',(py*100).toFixed(1)+'%');
el.style.transform='perspective(900px) rotateX('+((.5-py)*k*2).toFixed(2)+'deg) rotateY('+((px-.5)*k*2).toFixed(2)+'deg) translateY(-4px) scale(1.01)'});
el.addEventListener('pointerleave',function(){el.style.transition='transform .7s '+EASE+',border-color .3s,box-shadow .4s';el.style.transform='';back=setTimeout(function(){el.style.transition=''},720)})});
})();