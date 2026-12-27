const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const parado=matchMedia('(prefers-reduced-motion:reduce)').matches;

// vapor: as ferramentas sobem da caneca e desviam do mouse
const tela=$('#vapor'),c=tela.getContext('2d'),abre=$('.abre'),caneca=$('.caneca');
const PALAVRAS=['Python','SQL','RAG','LLMs','MCP','Flask','agentes','Pandas','LangChain','LangGraph','React','Power BI','JavaScript','APIs','ETL','prompts','{ }','=>','SELECT','def','TypeScript','SQLite'];
let L,A,boca,teto=0,lado=0,g=[],mouse={x:-999,y:-999},ligado=true,ult=0,prox=0,k=0;
function medir(){const r=abre.getBoundingClientRect(),q=caneca.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);L=r.width;A=r.height;tela.width=L*d;tela.height=A*d;c.setTransform(d,0,0,d,0,0);boca={x:q.left-r.left+q.width*.41,y:q.top-r.top+q.height*.13,w:q.width*.5};teto=L<861?$('.abre .botoes').getBoundingClientRect().bottom-r.top+6:0}
function nova(y){const cel=L<861;return{t:PALAVRAS[k++%PALAVRAS.length],x:boca.x+((lado=(lado+1)%3)-1+(Math.random()-.5)*.5)*boca.w*.52,y:y??boca.y,vx:0,v:34+Math.random()*5,f:Math.random()*6.3,s:(cel?12:17)+Math.random()*(cel?5:12),a:0}}
function desenhar(dt){c.clearRect(0,0,L,A);c.textAlign='center';
 for(const p of g){p.y-=p.v*dt*(teto?.55:1);const sub=(boca.y-p.y)/Math.max(boca.y-teto,1);p.f+=dt*.9;p.vx*=.95;
  const dx=p.x-mouse.x,dy=p.y-mouse.y,d=Math.hypot(dx,dy);if(d<130)p.vx+=dx/(d||1)*(130-d)*dt*7;
  p.x+=(Math.sin(p.f)*12*(0.3+sub)+p.vx)*dt;
  c.globalAlpha=Math.max(0,Math.min(1,sub*7)*Math.min(1,(1-sub)*2.2));c.fillStyle='#fff';c.font=`700 ${p.s*(1+sub*.5)}px "Bricolage Grotesque",sans-serif`;c.save();c.translate(p.x,p.y);c.rotate(Math.sin(p.f)*.12);c.fillText(p.t,0,0);c.restore()}
 c.globalAlpha=1;g=g.filter(p=>p.y>teto-30)}
function rodar(t){if(!ligado)return;const dt=Math.min((t-ult)/1000,.05);ult=t;if(t>prox&&g.length<40){g.push(nova());prox=t+(teto?1500:1050)}desenhar(dt);requestAnimationFrame(rodar)}
function encher(){g=[];const n=teto?5:13;for(let i=0;i<n;i++)g.push(nova(boca.y-(boca.y-teto)*(i+.5)/n))}
medir();encher();
(document.fonts?.ready||Promise.resolve()).then(()=>{medir();encher();desenhar(0)});
addEventListener('resize',()=>{medir();if(parado){encher();desenhar(0)}});
if(!parado){
 requestAnimationFrame(t=>{ult=t;rodar(t)});
 abre.addEventListener('pointermove',e=>{const r=abre.getBoundingClientRect();mouse.x=e.clientX-r.left;mouse.y=e.clientY-r.top});
 abre.addEventListener('pointerleave',()=>mouse.x=mouse.y=-999);
 new IntersectionObserver(([e])=>{const v=e.isIntersecting;if(v&&!ligado){ligado=true;requestAnimationFrame(t=>{ult=t;rodar(t)})}else if(!v)ligado=false}).observe(abre);
 caneca.addEventListener('click',()=>{for(let i=0;i<9;i++){const p=nova();p.v+=30+Math.random()*50;p.vx=(Math.random()-.5)*160;g.push(p)}});
}

// o café baixa conforme a leitura
const nivel=$('.nivel'),liq=$('#liquido');
function baixar(){const m=document.documentElement.scrollHeight-innerHeight,f=Math.min(1,scrollY/m);liq.setAttribute('y',10+f*27);nivel.classList.toggle('vis',scrollY>innerHeight*.7)}
addEventListener('scroll',baixar,{passive:true});baixar();

// vídeos: carregam antes de aparecer e só tocam na tela
const v=$$('video');
if(parado||!('IntersectionObserver'in window))v.forEach(x=>{if(x.classList.contains('d'))x.controls=true});
else{
 const antes=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.preload='auto';antes.unobserve(e.target)}}),{rootMargin:'1200px'});
 const toca=new IntersectionObserver(l=>l.forEach(e=>e.isIntersecting?e.target.play().catch(()=>{}):e.target.pause()),{rootMargin:'100px'});
 v.forEach(x=>{antes.observe(x);toca.observe(x)});
}

// filtros
$$('.filtros button').forEach(b=>b.addEventListener('click',()=>{
 $$('.filtros button').forEach(x=>x.setAttribute('aria-pressed',x===b));const f=b.dataset.f;
 $$('[data-t]').forEach(p=>p.hidden=f!=='todos'&&!p.dataset.t.split(' ').includes(f));
 $('.codigos').hidden=!$$('.c').some(x=>!x.hidden);baixar();
}));
