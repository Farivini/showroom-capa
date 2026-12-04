'use strict';
const $=id=>document.getElementById(id);
const lab=$('lab'), rig=$('rig'), turn=$('turn'), base=$('base'), incoming=$('incoming'), beam=$('beam'), poster=$('poster');
const palette=[
 {name:'Brasa',tag:'LARANJA MINERAL',tone:'#ff7849',rgb:'255,87,40',filter:'none'},
 {name:'Pulso',tag:'AZUL ELÉTRICO',tone:'#7aabff',rgb:'50,120,255',filter:'hue-rotate(210deg) saturate(1.16)'},
 {name:'Ácido',tag:'VERDE CITRINO',tone:'#d6fc69',rgb:'175,232,50',filter:'hue-rotate(68deg) saturate(1.13) brightness(1.07)'}
];
const stripes='<path d="M-24 109C10 160 90 160 126 94M-27 97C10 148 90 148 123 82M-30 85C10 136 90 136 120 70M-33 73C10 124 90 124 117 58M-36 61C10 112 90 112 114 46M-39 49C10 100 90 100 111 34" fill="none" stroke="currentColor" stroke-width="1.1"/><path d="M22 124v12m-6-6h12M79 58v12m-6-6h12" stroke="currentColor" stroke-width="1"/>';
const flash='<g transform="translate(49 81) rotate(-15)"><path d="M1-51 9-12 35-28 16-3 50 5 17 13 30 37 5 22-4 56-12 22-39 35-25 11-54 3-21-6-39-28-12-12Z" fill="currentColor"/><path d="M-28 50 24-46m-61 48 71 13" stroke="currentColor" stroke-width="1"/></g><path d="M75 127v15m-7-7h14M24 18v12m-6-6h12" stroke="currentColor"/>';
const prints=[
 {name:'Lisa',body:'',icon:'<circle cx="12" cy="8" r="3" fill="none" stroke="currentColor"/>'},
 {name:'Onda',body:stripes,icon:'<path d="M2 10q5-8 10 0t10 0M2 14q5-8 10 0t10 0" stroke="currentColor" fill="none"/>'},
 {name:'Raio',body:flash,icon:'<path d="m13 1-7 9h6l-1 5 7-9h-6z" fill="currentColor"/>'}
];
const still='rotateZ(-13deg) rotateY(-12deg)';
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let color=0, print=0, seq=0, running=[], phase=0, reel=false, before=[0,0], frame=0, drag=null;
function makeBtn(root,name,content,index,on,swatch){
 const el=document.createElement('button');
 el.type='button';el.setAttribute('aria-label',name);el.setAttribute('aria-pressed',String(index===0));el.innerHTML=content||'';
 if(swatch)el.style.setProperty('--swatch',swatch);
 el.onclick=on;root.append(el);
}
palette.forEach((x,i)=>makeBtn($('colors'),x.name,'',i,()=>set(i,print),x.tone));
prints.forEach((x,i)=>makeBtn($('prints'),x.name,'<svg viewBox="0 0 24 16" aria-hidden="true">'+x.icon+'</svg><span>'+x.name+'</span>',i,()=>set(color,i)));
for(const node of [base,incoming])node.innerHTML='<img src="/case.webp" alt="" draggable="false"><svg class="print" viewBox="0 0 100 150" preserveAspectRatio="none"></svg>';
function render(node,c,p){
 node.firstElementChild.style.filter=palette[c].filter;
 node.lastElementChild.innerHTML=prints[p].body;
}
function animate(node,frames,opt){
 const a=node.animate(frames,opt);running.push(a);return a;
}
function sparks(){
 const fragment=document.createDocumentFragment();
 for(let i=0;i<14;i++){
  const e=document.createElement('i'),x=41+(i*13%24),y=30+(i*17%38);
  e.style.setProperty('--x',x+'%');e.style.setProperty('--y',y+'%');
  fragment.appendChild(e);
 }
 const root=$('debris');root.replaceChildren(fragment);
 [...root.children].forEach((e,i)=>{
  const dx=(i%2?1:-1)*(16+(i*13)%98),dy=((i*23)%138)-68;
  animate(e,[{opacity:0,transform:'translate(0,0) rotate(46deg) scale(.4)'},{opacity:.9,offset:.2},{opacity:0,transform:'translate('+dx+'px,'+dy+'px) rotate(46deg) scale(.05)'}],{duration:440+((i*47)%250),delay:80+i*9,easing:'ease-out'});
 });
}
const clips=['polygon(0 0, 0 0, 0 0, 0 0)','polygon(0 0, 66% 0, 0 85%, 0 85%)','polygon(0 0, 100% 0, 100% 100%, 0 100%)'];
function set(c,p,instant=false){
 if(!instant&&c===color&&p===print)return;
 const oldC=color,oldP=print,id=++seq;
 running.forEach(a=>a.cancel());running=[]; incoming.style.visibility='hidden';color=c;print=p;
 const item=palette[c];lab.style.setProperty('--tone',item.tone);lab.style.setProperty('--rgb',item.rgb);
 $('current').textContent=item.name;$('note').textContent=item.tag;$('count').textContent='0'+(c+1);poster.textContent=item.name.toUpperCase();
 [...$('colors').children].forEach((el,i)=>el.setAttribute('aria-pressed',String(c===i)));
 [...$('prints').children].forEach((el,i)=>el.setAttribute('aria-pressed',String(p===i)));
 if(instant||reduced.matches){render(base,c,p);return;}
 render(base,oldC,oldP);render(incoming,c,p);incoming.style.visibility='visible';
 animate(turn,[{transform:still},{transform:'rotateZ(-19deg) rotateY(-35deg) scale(.93)',offset:.27},{transform:'rotateZ(3deg) rotateY(17deg) scale(1.09)',offset:.60},{transform:still}],{duration:790,easing:'cubic-bezier(.23,.63,.27,1)'});
 const a=animate(incoming,[{clipPath:clips[0]},{clipPath:clips[1],offset:.36},{clipPath:clips[2]}],{duration:680,easing:'cubic-bezier(.3,.1,.25,1)',fill:'both'});
 animate(beam,[{opacity:0,backgroundPosition:'0 -85%'},{opacity:.85,offset:.37},{opacity:0,backgroundPosition:'0 95%'}],{duration:660,easing:'ease-in-out'});
 animate(poster,[{opacity:.19,transform:'translateX(-5%) scale(.96)'},{opacity:1,transform:'translateX(0) scale(1)'}],{duration:640,easing:'ease-out'});
 sparks();
 a.onfinish=()=>{if(id===seq){render(base,c,p);incoming.style.visibility='hidden';a.cancel();}};
}
function showEnd(on){$('endcard').classList.toggle('on',on);$('endcard').setAttribute('aria-hidden',String(!on));}
const cuts=[[0,0,0],[1300,1,1],[3450,2,2],[5750,0,2],[7750,1,1]];
function play(now){
 if(!reel)return;
 const t=(now-phase)%12000, j=cuts.findLastIndex(k=>t>=k[0]);
 set(cuts[j][1],cuts[j][2]);showEnd(t>=9600&&t<11600);
 $('progress').style.width=t/120+'%';frame=requestAnimationFrame(play);
}
function setReel(on){
 if(on===reel)return;
 reel=on;lab.dataset.reel=String(on);$('reel').setAttribute('aria-pressed',String(on));$('reel').querySelector('b').textContent=on?'Sair do Reel':'Modo Reel';
 if(on){before=[color,print];phase=performance.now();set(0,0,true);frame=requestAnimationFrame(play);}
 else{cancelAnimationFrame(frame);showEnd(false);set(...before,true);}
}
$('reel').onclick=()=>setReel(!reel);
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&reel)setReel(false);
 if(!reel&&e.target===document.body&&['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();set((color+(e.key==='ArrowRight'?1:2))%3,print);}
});
rig.addEventListener('pointerdown',e=>{if(reel)return;drag={x:e.clientX,id:e.pointerId};rig.setPointerCapture(e.pointerId);});
rig.addEventListener('pointerup',e=>{if(!drag||e.pointerId!==drag.id)return;const dx=e.clientX-drag.x;drag=null;if(Math.abs(dx)>24)set((color+(dx<0?1:2))%3,print);});
rig.addEventListener('pointercancel',()=>{drag=null;});
render(base,0,0);render(incoming,0,0);
if(new URLSearchParams(location.search).get('reel')==='1')setReel(true);

