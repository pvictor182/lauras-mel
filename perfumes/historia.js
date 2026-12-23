// História em quatro cenas: o frasco fica preso na tela e o cenário muda em volta dele.
(()=>{
const el=$('#topo'),nav=$('nav'),jar=$('#jar'),hand=$('#hand'),s0=$('#s0'),s1=$('#s1'),s2=$('#s2'),s3=$('#s3'),mark=$('#mark'),JR=1812/990,HR=262/858;
$('#s1').innerHTML=[['vip','Sr. VIP Black','Eau de Parfum, 50 ml'],['valayla','Valayla','Body splash'],['scand','Scand Lauras','Body splash'],['lavie','La Vie Lauras','Body splash'],['vanilla','Vanilla VS','Body splash']].map(c=>`<div class="chip"><div><div class="ci"><img src="img/k-${c[0]}.jpg" alt=""></div><b>${c[1]}</b><span>${c[2]}</span></div></div>`).join('');
$('#rows').innerHTML=[['sr','Eau de Parfum, 100 ml','Frasco de vidro com válvula spray e tampa metalizada.'],['cap','Presença e sofisticação','Uma fragrância inspirada em referências marcantes.'],['mao','Feito à mão em Lins, SP','Produção artesanal, com essências premium.']].map(r=>`<div class="row"><div class="rt"><img src="img/k-${r[0]}.jpg" alt=""></div><div><h3>${r[1]}</h3><p>${r[2]}</p></div></div>`).join('');
const N=['Sr. S','A linha','O perfume','Levar'];$('#dots').innerHTML=N.map((n,i)=>`<button data-g="${i}" aria-label="Cena ${i+1}: ${n}"></button>`).join('');
// curvas
const bz=(a,b,c,d)=>{const f=(p,q,t)=>3*(1-t)*(1-t)*t*p+3*(1-t)*t*t*q+t*t*t;return x=>{if(x<=0)return 0;if(x>=1)return 1;let l=0,h=1,t=x;for(let i=0;i<22;i++){t=(l+h)/2;f(a,c,t)<x?l=t:h=t}return f(b,d,t)}};
const EJ=bz(.3,0,.05,1),EP=bz(.3,0,.15,1),EF=bz(.25,.1,.25,1),EY=bz(.5,0,.1,1),EI=bz(.5,0,0,1);
const ch={x:0,y:0,w:0,hero:1,bene:0,out:0,rows:0,scene:0,intro:0},tw={};
const to=(k,v,d,e,dl=0)=>{if(calm||!d){ch[k]=v;delete tw[k]}else tw[k]={a:ch[k],b:v,d,e,t:performance.now()+dl}};
let st=0,K=[],hw,hx,ht,W,vw,vh,s,fl,ft,tm=0,lock=0;
const V=(o,n)=>{for(const k in o)el.style.setProperty('--'+k,typeof o[k]==='number'?o[k]+'px':o[k])};
function layout(){vw=el.clientWidth;vh=el.clientHeight;const port=vw/vh<1.08;s=Math.max(vw/1440,vh/900);const c=Math.min(vw/1440,vh/900);fl=(vw-1440*s)/2;ft=(vh-900*s)/2;const ul=(vw-1440*c)/2,ut=(vh-900*c)/2,F=(x,y,w)=>[fl+x*s,ft+y*s,w*s],U=(x,y,w)=>[ul+x*c,ut+y*c,w*c],mx=Math.max,mn=Math.min;
const lb=vh<720?82:101,w0=188*s,f0=port?ft+46*s:Math.min(Math.max(ft,122+w0*JR-492*s),0);el.style.setProperty('--ft0',f0+'px');K[0]=[fl+720*s,f0+492*s,w0];K[3]=F(720,697,143);const chips=[...document.querySelectorAll('.chip')],put=(i,x,y)=>{chips[i].style.left=x+'px';chips[i].style.top=y+'px'};let chip;
if(port){K[3][2]=mn(K[3][2],.36*vw);chip=mn(mx(54,.18*vw),.112*vh,104);const cn=mn(mx(13,.036*vw),18),top=lb+8+chip/2,r2=top+chip+mx(58,.095*vh);
put(1,.19*vw,top+.3*chip);put(2,.5*vw,top);put(3,.81*vw,top+.3*chip);put(0,.25*vw,r2+.25*chip);put(4,.75*vw,r2+.25*chip);chips.forEach(e=>e.style.width=.33*vw+'px');
V({chip,cn,cs:mn(mx(12,.03*vw),16),rt:mn(mx(44,.13*vw),.09*vh,80),rh:mn(mx(17,.048*vw),26),rp:mn(mx(14,.036*vw),18),rg:mn(mx(10,.022*vh),28),rw:'none',th:mn(mx(28,.085*vw),.052*vh,52),tb:mn(mx(12,.026*vh),24)});
const tp=r2+.25*chip+chip*.5+mx(50,.075*vh),w1=mn(.44*vw,(.945*vh-tp)/JR);K[1]=[vw/2,.945*vh,w1];
const rw=$('#rows');rw.style.cssText=`left:max(20px,6vw);right:24px;top:${lb+mx(8,.03*vh)}px`;const rb=rw.offsetTop+rw.offsetHeight,by=.86*vh,w=mn(.31*vw,.2*vh,(by-rb-14)/JR);hw=mx(w*4.4,.8*vw);K[2]=[vw/2,by,hw/4.4];
$('#cta').style.top=lb+mx(6,.03*vh)+'px'}
else{chip=mx(44,116*c);chips.forEach(e=>e.style.width='');V({chip,cn:mx(13,21*c),cs:mx(12,17*c),rt:mx(48,100*c),rh:mx(17,28*c),rp:mx(13,17.5*c),rg:mx(14,42*c),rw:mn(mx(210,350*c),vw-ul-960*c-mx(48,100*c)*1.28-54),th:mx(28,54*c),tb:mx(14,26*c)});
const kx=mx(c,.94*vw/1440),dy=mx(0,100-(ut+196*c-chip/2));[[230,440],[442,272],[720,196],[998,272],[1210,440]].forEach((p,i)=>put(i,vw/2+(p[0]-720)*kx,ut+p[1]*c+dy));
{const y=ut+846*c,tp=ut+(196+58)*c+dy+mx(62,58*c)+12,w=mn(246*c,(y-tp)/JR);K[1]=[vw/2,y,w]}K[2]=U(465,692,203);hw=mx(K[2][2]*4.4,(K[2][0]+14)/.6);K[2][2]=hw/4.4;$('#rows').style.cssText=`left:${mx(ul+880*c,K[2][0]+.4*hw+26)}px;top:50%;transform:translateY(-46%)`;$('#cta').style.top=mx(112,ut+112*c)+'px'}
hx=mn(K[2][0]-(port?.63:.6)*hw,0);K[2][0]=hx+.63*hw;ht=K[2][1]-84/858*hw;$('#handf').style.width=hw+'px';{const a=$('#hs').style;a.width=hw*2236/1716+'px';const m=$('#mesa').style,z=$('#sm').style,k=K[1];m.top=k[1]-k[2]*.24+'px';z.width=k[2]*1500/420+'px';z.left=k[0]-k[2]*500/420+'px';z.top=k[1]-k[2]*150/420+'px'}hand.style.width=hw+'px';W=Math.max(...K.map(k=>k[2]));jar.style.width=W+'px';
// marca atrás do frasco
const [a,b]=mark.children,jt=K[0][1]-K[0][2]*JR;mark.style.fontSize='100px';const wa=a.offsetWidth/100,wb=b.offsetWidth/100;
if(port){const fs=mn(.82*vw/(wa+wb+.24),(jt-lb-8)/.8);mark.style.fontSize=fs+'px';mark.style.top=jt-3-.92*fs-mx(0,(jt-lb-.8*fs)*.3)+'px';const l=(vw-fs*(wa+wb+.24))/2;a.style.left=l+'px';b.style.left=l+fs*(wa+.24)+'px'}
else{const g=K[0][2]*.56,fs=Math.min(178*s,(vw/2-g-40)/wa);mark.style.fontSize=fs+'px';mark.style.top=Math.max(80-.2*fs,jt+.44*K[0][2]*JR-.55*fs)+'px';a.style.left=vw/2-g-wa*fs+'px';b.style.left=vw/2+g+'px'}
V({s,fl,ft});gl?.size()}
function draw(){const near=(k,r)=>Math.max(0,1-(Math.abs(ch.x-K[k][0])+Math.abs(ch.y-K[k][1])+Math.abs(ch.w-K[k][2]))/r);const h=ch.intro*vh;jar.style.transform=`translate3d(${ch.x-W/2}px,${ch.y-W*JR+h}px,0) scale(${ch.w/W})`;
s0.style.opacity=ch.hero;s0.style.visibility=ch.hero<.004?'hidden':'';const lp=$('#lip');lp.style.opacity=near(0,14)*ch.hero;lp.style.transform=`translateY(${h}px)`;$('#snoite').style.opacity=near(3,vh*.35);s0.querySelector('.frame').style.transform=`translateY(${h}px) scale(${1+(1-ch.hero)*.06})`;
s2.style.transform=`translateY(${(1-ch.bene)*100}%)`;hand.style.transform=`translate3d(${hx-ch.out*(hx+1.05*hw)}px,${ht+(1-ch.bene)*vh}px,0)`;{const v=ch.bene<.003||ch.out>.995?'hidden':'',f=$('#handf'),q=$('#hs');f.style.transform=hand.style.transform;f.style.visibility=v;q.style.visibility=v;q.style.opacity=near(2,vh*.5);q.style.transform=`translate3d(${hx-ch.out*(hx+1.05*hw)-350/1716*hw}px,${ht+(1-ch.bene)*vh-973/1716*hw}px,0)`}$('#sm').style.opacity=near(1,vh*.25);$('#jm').style.opacity=ch.scene>.995?0:ch.bene;hand.style.visibility=ch.bene<.003||ch.out>.995?'hidden':'';$('#rows').style.opacity=ch.rows;
s3.style.transform=`translateY(${(1-ch.scene)*100}%)`;$('#jn').style.opacity=Math.max(0,ch.scene*1.4-.4);nav.classList.toggle('light',ch.scene>.96||ch.hero>.5);$('#dots').classList.toggle('light',ch.scene>.5||ch.hero>.5);$('#jd').style.opacity=ch.hero>.004?1:0;$('#jl').style.opacity=ch.bene>.995?0:1-ch.hero}
let act=true,px=0,py=0,gx=0,gy=0;el.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){gx=e.clientX/vw-.5;gy=e.clientY/vh-.5}});el.addEventListener('pointerleave',()=>gx=gy=0);
const pc=$('#po'),pg=pc.getContext('2d'),mt=Array.from({length:34},(_,i)=>({a:(i*.618)%1,b:(i*.377)%1,r:.6+(i%5)*.35,v:.25+(i%7)*.09}));
function dust(n){const w=pc.clientWidth,h=pc.clientHeight;if(pc.width!==w||pc.height!==h){pc.width=w;pc.height=h}pg.clearRect(0,0,w,h);for(const m of mt){const u=(m.a+n*.00001*m.v)%1,x=w*(.45+.6*((m.b+n*.000006*m.v)%1)),y=h*(.72-.62*u),beam=Math.exp(-Math.pow((y/h-(.95-.62*x/w))/.17,2));pg.globalAlpha=beam*Math.sin(Math.PI*u)*(.35+.35*Math.sin(n*.0012*m.v+m.a*20));pg.fillStyle='#ffcf94';pg.beginPath();pg.arc(x,y,m.r,0,7);pg.fill()}}
function depth(){px+=(gx-px)*.05;py+=(gy-py)*.05;const t=`translate3d(${px*-10}px,${py*-6}px,0)`;$('#world').style.transform=t+` scale(${1.024+.10*(ch.intro/.276)+.004*Math.sin(performance.now()*.0004)})`;mark.style.transform=`translate3d(${px*16}px,${py*8}px,0)`}
function tick(n){for(const k in tw){const t=tw[k],u=(n-t.t)/t.d;if(u<0)continue;ch[k]=t.a+(t.b-t.a)*t.e(u);if(u>=1)delete tw[k]}if(act){draw();if(!calm){depth();if(ch.scene>.02)dust(n)}if(ch.hero>.01&&!calm)gl?.draw(n)}requestAnimationFrame(tick)}
function go(n,now){n=Math.max(0,Math.min(3,n));const p=st;st=n;const q=d=>now?0:d,J=(d,e=EJ)=>{to('x',K[n][0],q(d),e);to('y',K[n][1],q(d),e);to('w',K[n][2],q(d),e)};
if(n===3&&p===2&&!now){to('x',K[3][0],700,EJ);to('y',K[3][1],1600,EY);to('w',K[3][2],1600,EJ)}else J(1150);
to('hero',n?0:1,q(700),EP);to('bene',n>1?1:0,q(650),EP);to('out',n===3?1:0,q(n===3?600:650),EP,n===2&&p===3?150:0);to('rows',n===2?1:0,q(n===2?500:400),EF,n===2&&p===3?300:0);to('scene',n===3?1:0,q(650),EP,n===3?350:0);
[s1,s2,s3].forEach(e=>e.classList.remove('on'));clearTimeout(tm);if(n){const f=()=>[0,s1,s2,s3][n].classList.add('on');now||calm?f():tm=setTimeout(f,n===1?(p>1?600:1000):n===2?(p>2?350:550):1350)}
[s0,s1,s2,s3].forEach((e,i)=>e.inert=i!==n);document.querySelectorAll('#dots button').forEach((b,i)=>b.setAttribute('aria-current',i===n));if(now)draw()}
// entrada: um gesto, uma cena; depois da última, a página segue para a loja
const free=()=>!$('#cart').open&&!$('#mn').open,sair=()=>$('#frase').scrollIntoView({behavior:calm?'auto':'smooth'});
function step(d){const n=performance.now();if(n<lock)return;if(st===3&&d>0){lock=n+900;return sair()}if(st===0&&d<0)return;lock=n+1000;go(st+d)}
let lw=0,ld=0,acc=0,fresh=true;
addEventListener('wheel',e=>{if(!free()||e.ctrlKey)return;const n=performance.now(),d=e.deltaY*(e.deltaMode?40:1),nw=n-lw>160||Math.abs(d)>ld*1.6+4;lw=n;ld=Math.abs(d);
if(scrollY>2){fresh=false;return}e.preventDefault();if(nw){acc=0;fresh=true}if(n<lock||!fresh)return;acc+=d;if(Math.abs(acc)>24){fresh=false;step(Math.sign(acc));acc=0}},{passive:false});
let ty=null,tx;el.addEventListener('touchstart',e=>{ty=e.touches[0].clientY;tx=e.touches[0].clientX},{passive:true});
el.addEventListener('touchend',e=>{if(ty===null)return;const d=ty-e.changedTouches[0].clientY,x=tx-e.changedTouches[0].clientX;ty=null;if(Math.abs(d)<40||Math.abs(d)<Math.abs(x))return;if(scrollY>2)return d>0?sair():scrollTo({top:0,behavior:'smooth'});step(d>0?1:-1)});
addEventListener('keydown',e=>{if(!free()||scrollY>2||/INPUT|TEXTAREA/.test(e.target.tagName))return;const d=['ArrowDown','PageDown'].includes(e.key)||(e.key===' '&&!e.target.closest('button,a'))?1:['ArrowUp','PageUp'].includes(e.key)?-1:0;if(d){e.preventDefault();step(d)}});
el.addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(b)go(+b.dataset.g)});$('nav .logo').addEventListener('click',()=>go(0));
$('#hadd').onclick=()=>fly($('#jd').cloneNode(),jar.getBoundingClientRect(),'srs');
const sc=()=>{const fb=$('#frase').offsetTop+$('#frase').offsetHeight;nav.classList.toggle('solid',scrollY>fb-90);nav.classList.toggle('esc',scrollY>vh*.5&&scrollY<=fb-90);act=scrollY<vh};addEventListener('scroll',sc,{passive:true});
// água: ondulação e névoa por cima da foto
function water(){const c=$('#agua'),g=c.getContext('webgl',{antialias:false,premultipliedAlpha:false});if(!g)return null;const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);return o},p=g.createProgram();
g.attachShader(p,sh(g.VERTEX_SHADER,'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}'));
g.attachShader(p,sh(g.FRAGMENT_SHADER,`precision highp float;varying vec2 v;uniform sampler2D i;uniform float t;
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float n(vec2 p){vec2 f=fract(p),b=floor(p);f=f*f*(3.-2.*f);return mix(mix(h(b),h(b+vec2(1,0)),f.x),mix(h(b+vec2(0,1)),h(b+1.),f.x),f.y);}
void main(){vec2 q=v;float d=clamp((v.y-.54)/.46,0.,1.);float inx=smoothstep(.295,.32,v.x)*(1.-smoothstep(.672,.70,v.x));float rock=inx*(1.-smoothstep(.640,.662,v.y));
float k=1./(.10+d);float w=sin(d*k*70.-t*1.1+3.*n(vec2(v.x*5.,t*.25)))+.6*sin(v.x*26.+d*k*46.+t*.8);float a=smoothstep(0.,.12,d)*(1.-rock)*(.25+d);
q.x+=w*.0024*a;q.y+=(sin(d*k*52.+t*1.4+v.x*9.)*.0017+(n(vec2(v.x*9.+t*.3,d*k*9.-t*.5))-.5)*.003)*a;
vec3 c=texture2D(i,clamp(q,0.,1.)).rgb;c+=w*.006*a;float m=n(vec2(v.x*2.6-t*.05,v.y*7.+t*.02))*.6+n(vec2(v.x*6.+t*.07,v.y*15.))*.4;float b=smoothstep(.40,.55,v.y)*(1.-smoothstep(.56,.72,v.y));c=mix(c,vec3(.60,.66,.78),b*m*.34*(1.-inx));gl_FragColor=vec4(c,1.);}`));
g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))return null;g.useProgram(p);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.bindAttribLocation(p,0,'a');const l=g.getAttribLocation(p,'a');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,g.FLOAT,false,0,0);
g.bindTexture(g.TEXTURE_2D,g.createTexture());g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,$('#s0 img'));const u=g.getUniformLocation(p,'t');
return{size(){const r=Math.min(devicePixelRatio,1.5),w=Math.min(1800,c.clientWidth*r|0);if(c.width!==w){c.width=w;c.height=w*688/1024|0;g.viewport(0,0,c.width,c.height)}},draw(n){g.uniform1f(u,n/1000);g.drawArrays(g.TRIANGLES,0,3)}}}
let gl=null,ok=false;const load=i=>i.decode().catch(()=>{});
Promise.race([Promise.all([document.fonts.load('400 80px "Playfair Display"'),load($('#s0 img')),load($('#jd')),load(hand)]),new Promise(r=>setTimeout(r,3500))]).then(()=>{if(!calm)try{gl=water()}catch{gl=null}if(!gl)$('#agua').hidden=true;layout();ch.intro=calm||scrollY>2?0:.276;go(0,true);to('intro',0,calm||!ch.intro?0:1600,EI);el.classList.remove('pre');el.classList.add('cine');if(!calm)setTimeout(()=>$('#jar').classList.add('gl'),1500);ok=true;requestAnimationFrame(tick);sc();
new ResizeObserver(()=>{if(el.clientWidth!==vw||el.clientHeight!==vh){layout();go(st,true)}}).observe(el)});
layout();go(0,true);window.lauras={go,get state(){return st}};
})();
