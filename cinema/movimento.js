// Entradas e efeitos ligados à rolagem.
// Filmes: basta pôr o caminho do .mp4 em data-filme; toca só quando aparece na tela.
if(!calm)document.querySelectorAll('[data-filme]').forEach(e=>{const f=e.dataset.filme;if(!f)return;const v=Object.assign(document.createElement('video'),{className:'fv',muted:true,loop:true,playsInline:true,preload:'none',src:f});v.addEventListener('playing',()=>v.classList.add('ok'));v.addEventListener('error',()=>v.remove());e.prepend(v);new IntersectionObserver(l=>l[0].isIntersecting?v.play().catch(()=>{}):v.pause(),{rootMargin:'30% 0px'}).observe(e)});
(()=>{
document.querySelectorAll('[data-w]').forEach(e=>{const t=e.textContent;e.setAttribute('aria-label',t);e.innerHTML=t.split(' ').map((w,i)=>`<span class="w" aria-hidden="true"><i style="--i:${i}">${w}</i></span>`).join(' ')});
if(calm||!window.IntersectionObserver){document.documentElement.classList.remove('js')}
const io=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in-v');io.unobserve(e.target)}}),{rootMargin:'0px 0px -12% 0px'});
window.ver=()=>document.querySelectorAll('[data-w]:not(.in-v),.fx:not(.in-v),#pick:not(.in-v),#grid li:not(.in-v),#perfumes .g:not(.in-v),#perfumes .v:not(.in-v)').forEach(e=>io.observe(e));ver();
const fr=$('#frase'),p=fr.querySelector('p');p.setAttribute('aria-label',p.textContent);p.innerHTML=p.textContent.split(' ').map(w=>`<span aria-hidden="true">${w}</span>`).join(' ');const ws=[...p.children],em=$('#empresas'),ed=em.firstElementChild,pi=$('[data-p]');
const fi=$('#fim');const c=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));let q=0;
function roll(){q=0;const H=innerHeight;if(calm){ws.forEach(w=>w.style.opacity=1);return}
let r=fr.getBoundingClientRect();if(r.bottom>-H&&r.top<H){const u=c((H*.35-r.top)/(r.height-H*.75));ws.forEach((w,i)=>w.style.opacity=.16+.84*c(u*(ws.length+4)-i,0,4)/4)}
r=em.getBoundingClientRect();if(r.bottom>0&&r.top<H){const u=1-c((H-r.top)/(H*.85)),e=u*u;ed.style.clipPath=`inset(${e*40}px ${e*7}vw 0 ${e*7}vw round ${e*14}px)`;pi.style.transform=`translateY(${c((r.top)/H,-1,1)*5}%)`}
r=fi.getBoundingClientRect();if(innerWidth>820&&r.top<H)fi.firstElementChild.style.transform=`translateY(${c(r.top/H,-1,1)*-5}%) scale(${1+.07*c(r.top/H)})`}
const ask=()=>{q=q||requestAnimationFrame(roll)};addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);roll();
})();
