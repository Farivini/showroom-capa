import gsap from 'gsap';
import './style.css';

const palette = [
  { key:'ink', name:'Preto Ônix', base:'#313834', bright:'#626c64', dark:'#101713' },
  { key:'ocean', name:'Azul Elétrico', base:'#3559ed', bright:'#8ca4ff', dark:'#152885' },
  { key:'moss', name:'Verde Musgo', base:'#67816a', bright:'#a9bd9a', dark:'#233d2a' },
  { key:'clay', name:'Terracota', base:'#b3583c', bright:'#ea9d74', dark:'#682719' },
];
const designs = [
  { name:'Lisa', key:'none' }, { name:'Ondas', key:'wave' }, { name:'Órbita', key:'orbit' },
];
const app = document.querySelector('#app');
const stage = document.querySelector('#stage');
const track = document.querySelector('#track');
const nav = document.querySelector('#navigation');
const reelButton = document.querySelector('#reel');
const controlPanel = document.querySelector('#controls');
const endCard = document.querySelector('#end-card');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const byId = id => document.getElementById(id);
const cases = [{color:3,print:1},{color:0,print:0},{color:2,print:2}];
let active = 1, loop, isReel = false, pointer = null;

const art = {
  none:'',
  wave:'<path d="M-18 274C58 174 119 196 230 130M-22 293C59 193 133 217 230 149M-22 312C65 211 137 238 230 168M-22 331C71 229 142 259 230 187M-22 350C78 245 145 280 230 206M-22 369C79 269 150 299 230 225M-22 388C83 293 155 319 230 244M-22 407C88 317 155 340 230 263" stroke="#f6f7ea" stroke-width="2.6" opacity=".78" fill="none"/>',
  orbit:'<g transform="rotate(-27 105 226)" fill="none" stroke="#f6f7ea" opacity=".8"><ellipse cx="105" cy="226" rx="75" ry="40" stroke-width="2"/><ellipse cx="105" cy="226" rx="58" ry="67" stroke-width="1.5"/><circle cx="105" cy="226" r="34" stroke-dasharray="2 6"/><circle cx="151" cy="257" r="5" fill="#f6f7ea"/><circle cx="49" cy="204" r="3" fill="#f6f7ea"/><path d="M105 220v12m-6-6h12" stroke-width="2"/></g>',
};

function caseSVG(i){
  return `<svg viewBox="0 0 208 382" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <defs>
  <linearGradient id="rim${i}" x2="1" y2=".84" gradientUnits="objectBoundingBox"><stop stop-color="var(--bright)"/><stop offset=".17" stop-color="var(--base)"/><stop offset=".81" stop-color="var(--dark)"/><stop offset=".95" stop-color="var(--base)"/><stop offset="1" stop-color="var(--dark)"/></linearGradient>
  <linearGradient id="face${i}" x1="0" y1="0" x2="1" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="var(--bright)"/><stop offset=".4" stop-color="var(--base)"/><stop offset="1" stop-color="var(--dark)"/></linearGradient>
  <linearGradient id="edge${i}" x2="0" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#f6f9f0" stop-opacity=".63"/><stop offset=".62" stop-color="#fff" stop-opacity=".07"/><stop offset="1" stop-color="#070908" stop-opacity=".55"/></linearGradient>
  <linearGradient id="shine${i}" x2="1" y2="0" gradientUnits="objectBoundingBox"><stop stop-color="#fff" stop-opacity="0"/><stop offset=".55" stop-color="#fff" stop-opacity=".45"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <radialGradient id="glass${i}" cx=".34" cy=".29" r=".79"><stop stop-color="#4e6576"/><stop offset=".29" stop-color="#17273c"/><stop offset=".56" stop-color="#172131"/><stop offset=".82" stop-color="#0b0f15"/><stop offset="1" stop-color="#30363a"/></radialGradient>
  <pattern id="grain${i}" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".28" fill="#fff" opacity=".45"/><circle cx="3" cy="3" r=".26" fill="#000" opacity=".7"/></pattern>
  <clipPath id="skin${i}"><rect x="14" y="8" width="177" height="357" rx="28"/></clipPath>
  </defs>
  <rect x="189" y="87" width="9" height="43" rx="4" fill="var(--dark)"/><rect x="189" y="142" width="10" height="34" rx="4" fill="var(--dark)"/>
  <rect x="10" y="4" width="185" height="368" rx="32" fill="url(#rim${i})" stroke="var(--dark)" stroke-width="1.5"/>
  <rect x="14" y="8" width="177" height="357" rx="28" fill="url(#face${i})"/>
  <g clip-path="url(#skin${i})"><rect x="14" y="8" width="177" height="357" fill="url(#grain${i})" opacity=".37"/><g class="print-art"></g><rect class="foil" x="-125" y="-35" width="100" height="455" transform="rotate(24 100 180)" fill="url(#shine${i})" opacity="0"/></g>
  <rect x="14" y="8" width="177" height="357" rx="28" fill="none" stroke="url(#edge${i})" stroke-width="2"/>
  <rect x="23" y="19" width="159" height="101" rx="23" fill="#121719" opacity=".38" transform="translate(1.5 3)"/>
  <rect x="23" y="17" width="159" height="102" rx="24" fill="var(--dark)" stroke="url(#edge${i})" stroke-width="2.6"/>
  <rect x="29" y="23" width="147" height="90" rx="18" fill="#232a2a" stroke="#0f1515" stroke-width="1.8"/>
  ${[[55,46],[55,89],[91,67]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="20" fill="#555e61" stroke="#101518" stroke-width="2"/><circle cx="${x}" cy="${y}" r="16.5" fill="url(#glass${i})" stroke="#14191d" stroke-width="2.5"/><ellipse cx="${x-4}" cy="${y-5}" rx="5" ry="2.3" transform="rotate(-24 ${x-4} ${y-5})" fill="#a2bed8" opacity=".32"/>`).join('')}
  <circle cx="153" cy="48" r="8" fill="#d9d2b8" stroke="#5f655d" stroke-width="2"/><circle cx="145" cy="84" r="9" fill="#161c22" stroke="#4b5158" stroke-width="1.5"/><circle cx="163" cy="85" r="2.5" fill="#929891"/>
  <text x="103" y="336" text-anchor="middle" fill="#fff" opacity=".53" font-size="6.5" font-family="sans-serif" letter-spacing="2.2">CAPA / STUDIO</text>
  </svg>`;
}

track.innerHTML = cases.map((_,i)=>`<div class="case-slot"><div class="case-art">${caseSVG(i)}</div></div>`).join('');
const slots = [...track.children];
const colorButtons = byId('colors');
const printButtons = byId('prints');
colorButtons.innerHTML = palette.map((c,i)=>`<button class="swatch" aria-label="${c.name}" aria-pressed="false" data-i="${i}" type="button" style="--color:${c.base}"><span></span></button>`).join('');
printButtons.innerHTML = designs.map((p,i)=>`<button class="print" type="button" aria-pressed="false" data-i="${i}">${p.name}</button>`).join('');

function setMaterial(i,animate=false) {
  const el=slots[i].firstElementChild, c=palette[cases[i].color];
  const tone={'--base':c.base,'--bright':c.bright,'--dark':c.dark};
  gsap.killTweensOf(el,'--base,--bright,--dark');
  if (animate && !reduced.matches) {
    gsap.to(el,{...tone,duration:.56,ease:'sine.inOut',overwrite:'auto'});
    const foil=el.querySelector('.foil');
    gsap.killTweensOf(foil);
    gsap.fromTo(foil,{x:0,opacity:.05},{x:365,opacity:.9,duration:.59,ease:'power2.inOut',onComplete:()=>gsap.set(foil,{opacity:0})});
  } else gsap.set(el,tone);
}
function setPrint(i,j=cases[i].print,animate=false) {
  const item=slots[i].firstElementChild;
  const layer=item.querySelector('.print-art');
  gsap.killTweensOf(item,'rotationY,rotationZ');
  gsap.killTweensOf(layer);
  const swap=()=>{layer.innerHTML=art[designs[j].key]};
  if (animate && !reduced.matches) {
    gsap.timeline({defaults:{overwrite:'auto'}}).to(item,{rotationY:46,rotationZ:4,duration:.27,ease:'power2.in'})
      .call(swap).fromTo(layer,{opacity:.18},{opacity:1,duration:.42,ease:'power2.out'},'>')
      .to(item,{rotationY:0,rotationZ:0,duration:.58,ease:'back.out(1.75)'},'<');
  } else {gsap.set(item,{rotationY:0,rotationZ:0});gsap.set(layer,{opacity:1});swap()}
}
function update(announce=true) {
  const {color,print}=cases[active]; const c=palette[color],p=designs[print];
  app.dataset.tone=c.key;
  byId('position').textContent=`0${active+1} / 03`;
  byId('case-label').textContent=p.key==='none'?c.name:`${c.name} · ${p.name}`;
  [...colorButtons.children].forEach((el,i)=>el.setAttribute('aria-pressed',i===color));
  [...printButtons.children].forEach((el,i)=>el.setAttribute('aria-pressed',i===print));
  if(announce&&!isReel) byId('announce').textContent=`Capa ${active+1} de 3: ${c.name}, ${p.name}.`;
}
function coverflow(animate=true) {
  const gap=Math.min(stage.clientWidth*.33,260);
  slots.forEach((el,i)=>{
    const offset=i===active?0:((i-active+3)%3===1?1:-1);
    const values={xPercent:-50,yPercent:-50,x:offset*gap,y:offset===0?0:12,scale:offset===0?1:.79,rotationY:offset*-26,rotationZ:offset*7,opacity:offset===0?1:.53,zIndex:offset===0?3:1};
    if(animate&&!reduced.matches) gsap.to(el,{...values,duration:.62,ease:'power3.out',overwrite:true});
    else {gsap.killTweensOf(el);gsap.set(el,values)}
  });
}
function goTo(i,animate=true) {
  active=(i+cases.length)%cases.length;
  coverflow(animate);update();
}
function color(i) { if(cases[active].color===i)return;cases[active].color=i;setMaterial(active,true);update() }
function print(i) { if(cases[active].print===i)return;cases[active].print=i;setPrint(active,i,true);update() }
function collectButton(group,receive){group.addEventListener('click',event=>{const b=event.target.closest('[data-i]');if(b&&!isReel)receive(Number(b.dataset.i))})}
collectButton(colorButtons,color);collectButton(printButtons,print);
byId('prev').onclick=()=>goTo(active-1);byId('next').onclick=()=>goTo(active+1);
stage.addEventListener('keydown',e=>{if(isReel||!['ArrowLeft','ArrowRight'].includes(e.key))return;e.preventDefault();goTo(active+(e.key==='ArrowLeft'?-1:1))});
stage.addEventListener('pointerdown',e=>{if(!isReel&&e.isPrimary&&e.button===0&&!e.target.closest('button')){pointer={id:e.pointerId,x:e.clientX,y:e.clientY};stage.setPointerCapture(e.pointerId)}});
stage.addEventListener('pointerup',e=>{if(pointer?.id!==e.pointerId)return;const dx=e.clientX-pointer.x, dy=e.clientY-pointer.y;pointer=null;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.25)goTo(active+(dx<0?1:-1))});
stage.addEventListener('pointercancel',()=>{pointer=null});
new ResizeObserver(()=>coverflow(false)).observe(stage);

let saved;
function toggleReel(start = !isReel) {
  if(start===isReel)return;
  isReel=start;app.classList.toggle('is-reel',start);
  controlPanel.inert=start;nav.inert=start;
  reelButton.innerHTML=start?'■ &nbsp; Sair do Reel':'<span aria-hidden="true"></span> Modo Reel';
  if(!start){
    loop?.kill();gsap.set(endCard,{autoAlpha:0});
    cases.splice(0,cases.length,...saved.cases);
    cases.forEach((_,i)=>{gsap.killTweensOf(slots[i].querySelector('.foil'));gsap.set(slots[i].querySelector('.foil'),{opacity:0});setMaterial(i);setPrint(i)});
    goTo(saved.active,false);return;
  }
  saved={active,cases:cases.map(x=>({...x}))};
  const reset=()=>{Object.assign(cases[1],{color:0,print:0});setMaterial(1);setPrint(1);goTo(0,false)};
  reset();
  loop=gsap.timeline({repeat:-1})
    .call(reset,[],0)
    .call(()=>goTo(1),[],1.45)
    .call(()=>color(1),[],3.6)
    .call(()=>print(1),[],5.6)
    .call(()=>print(2),[],7.4)
    .to(endCard,{autoAlpha:1,duration:reduced.matches?.01:.45},9.35)
    .to(endCard,{autoAlpha:0,duration:reduced.matches?.01:.45},11.55);
}
reelButton.addEventListener('click',()=>toggleReel());
document.addEventListener('keydown',e=>{if(isReel&&e.key==='Escape')toggleReel(false)});
cases.forEach((_,i)=>{setMaterial(i);setPrint(i)});
coverflow(false);update(false);
if(new URLSearchParams(location.search).get('reel')==='1')toggleReel(true);
