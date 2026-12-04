'use strict';
const $=id=>document.getElementById(id);
const products=[
 {name:'Silicone',short:'SILICONE MACIO',material:'Toque macio',price:89.9,asset:'silicone',bg:'#e79b71',glow:'#ffd1a1',colors:[['Brasa','#f45329','none'],['Pulso','#3867f6','hue-rotate(215deg)'],['Lima','#afdf35','hue-rotate(70deg) brightness(1.11)']]},
 {name:'Clear',short:'POLICARBONATO',material:'Transparente',price:99.9,asset:'clear',bg:'#88a7b4',glow:'#e4edf2',colors:[['Cristal','#b3d2e1','none'],['Lavanda','#ae9bd8','hue-rotate(58deg)'],['Fumê','#677d89','saturate(.3) brightness(.59)']]},
 {name:'Armor',short:'FIBRA E BORRACHA',material:'Bordas reforçadas',price:129.9,asset:'armor',bg:'#827f75',glow:'#c6bdad',colors:[['Grafite','#3c3d3f','none'],['Oliva','#788552','sepia(.8) hue-rotate(33deg) saturate(.9) brightness(1.3)'],['Bronze','#926751','sepia(.85) saturate(1.16) brightness(1.35)']]}
];
const devices=[['iPhone 15','base15'],['iPhone 15 Pro','pro'],['iPhone 16','base16'],['iPhone 16 Pro','pro'],['iPhone 17 Pro','pro17']];
const styles=[['Lisa','plain'],['Estampa','pattern'],['Iniciais','text'],['Minha foto','photo']];
const patterns=[
 ['Órbita','<g fill="none" stroke="#fff2da" stroke-width="2"><circle cx="50" cy="60" r="35"/><ellipse cx="50" cy="60" rx="47" ry="16" transform="rotate(-32 50 60)"/><circle cx="77" cy="35" r="4" fill="#fff2da"/><path d="M30 17v12m-6-6h12m48 68v12m-6-6h12"/></g>'],
 ['Onda','<g fill="none" stroke="#fff2da" stroke-width="2"><path d="M-9 35Q16 15 50 40T108 44M-9 46Q16 26 50 51T108 55M-9 57Q16 37 50 62T108 66M-9 68Q16 48 50 73T108 77M-9 79Q16 59 50 84T108 88M-9 90Q16 70 50 95T108 99"/></g>'],
 ['Raio','<path fill="#fff2da" d="M58 14 19 65l31-5-9 42 42-53-31 4z"/><path d="M19 26v12m-6-6h12m58 55v12m-6-6h12" stroke="#fff2da" stroke-width="2"/>']
];
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const money=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const state={device:3,product:0,color:0,style:'plain',pattern:0,text:'',font:'sans',photo:''};
let cart=[],oldFrame=0,photoEpoch=0,workingAnimations=[];
const button=(name,attr={})=>{const b=document.createElement('button');b.type='button';b.textContent=name;for(const [k,v] of Object.entries(attr))b.setAttribute(k,v);return b;};
const el=(tag,className)=>{const n=document.createElement(tag);if(className)n.className=className;return n;};
function shell(o){
 const div=el('div','shell'),p=products[o.product],d=devices[o.device],c=p.colors[o.color];
 const image=new Image();image.src='/'+p.asset+'.webp';image.alt='';image.draggable=false;image.style.filter=c[2];div.append(image);
 const camera=el('div','camera '+d[1]);camera.setAttribute('aria-hidden','true');
 for(let i=0;i<(d[1].startsWith('base')?2:3);i++)camera.append(el('span'));
 camera.append(el('i'));div.append(camera);
 const art=el('div','decoration');
 if(o.style==='pattern')art.innerHTML='<svg viewBox="0 0 100 120" aria-hidden="true">'+patterns[o.pattern][1]+'</svg>';
 if(o.style==='text'&&o.text){const mark=el('span','letters '+o.font);mark.textContent=o.text;art.append(mark);}
 if(o.style==='photo'&&o.photo){const photo=new Image();photo.className='photo';photo.src=o.photo;photo.alt='';art.append(photo);}
 div.append(art);return div;
}
function backdrop(root,o){
 const p=products[o.product],tone=p.colors[o.color][1];
 root.style.setProperty('--showglow',tone+'b0');root.style.setProperty('--showbase','#161413');
}
function hero(){
 $('hero-art').replaceChildren(shell({...state,product:2,style:'pattern',pattern:2}),shell({...state,product:0,style:'pattern',pattern:1}),shell({...state,product:1,style:'text',text:'FK'}));
}
devices.forEach(([name],i)=>{const o=el('option');o.value=i;o.textContent=name;$('model').append(o);});
$('model').value=state.device;
$('model').onchange=()=>{state.device=Number($('model').value);catalog();view(true);};
function catalog(){
 $('compatibility').textContent='PARA '+devices[state.device][0].toUpperCase();
 const cards=products.map((p,i)=>{
  const article=el('article','product'),art=el('div','product-art'),copy=el('div','product-copy');
  art.dataset.number='0'+(i+1);art.style.setProperty('--base',p.bg);art.style.setProperty('--glow',p.glow);
  art.append(shell({...state,product:i,color:0,style:'plain'}));
  const label=el('span'),title=el('h3'),price=el('small');
  label.textContent=p.short;title.textContent=p.name;price.textContent=money(p.price);
  const customize=button('Personalizar',{ 'aria-label':'Personalizar '+p.name,'aria-pressed':String(i===state.product) });
  const arrow=el('b');arrow.innerHTML='<svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 13 13 3m-7 0h7v7" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>';customize.append(arrow);
  customize.onclick=()=>{
   const change=i!==state.product;state.product=i;if(change)state.color=0;
   [...$('catalog').querySelectorAll('button')].forEach((b,x)=>b.setAttribute('aria-pressed',String(x===i)));
   controls();view(change);$('studio').scrollIntoView({block:'start',behavior:reduce.matches?'instant':'smooth'});
  };
  copy.append(label,title,price,customize);article.append(art,copy);return article;
 });
 $('catalog').replaceChildren(...cards);
}
function view(animate=false){
 const p=products[state.product],root=$('viewer'),slot=$('studio-art'),incoming=shell(state),prev=slot.lastElementChild;
 backdrop(root,state);
 $('current-model').textContent=devices[state.device][0];
 $('current-case').textContent=p.name;
 $('current-price').textContent=money(p.price);
 $('viewlabel').textContent=p.material.toUpperCase()+' / '+p.colors[state.color][0].toUpperCase();
 $('color-name').textContent=p.colors[state.color][0];
 workingAnimations.forEach(a=>a.cancel());workingAnimations=[];
 if(!animate||!prev||reduce.matches){slot.replaceChildren(incoming);return;}
 slot.replaceChildren(prev,incoming);incoming.style.zIndex='4';
 const motion=[{transform:'translateX(-50%) rotate(-14deg)'},{transform:'translateX(-50%) rotate(-24deg) scale(.93)',offset:.26},{transform:'translateX(-50%) rotate(6deg) scale(1.07)',offset:.61},{transform:'translateX(-50%) rotate(-14deg)'}];
 const timings={duration:790,easing:'cubic-bezier(.20,.64,.28,1)'};
 workingAnimations.push(prev.animate(motion,timings));
 const effect=incoming.animate(motion.map((f,i)=>({...f,clipPath:['polygon(0 0,0 0,0 0,0 0)','polygon(0 0,62% 0,0 68%,0 68%)','polygon(0 0,100% 0,100% 63%,49% 100%)','polygon(0 0,100% 0,100% 100%,0 100%)'][i]})),{...timings,fill:'both'});
 effect.onfinish=()=>{if(incoming.parentNode===slot){slot.replaceChildren(incoming);effect.cancel();}};
 workingAnimations.push(effect,$('wipe').animate([{opacity:0,transform:'translateX(-52%)'},{opacity:.74,offset:.38},{opacity:0,transform:'translateX(49%)'}],{duration:670,easing:'ease-out'}));
}
function controls(){
 const colors=products[state.product].colors.map(([name,hex],i)=>{
  const b=button('',{'aria-label':name,'aria-pressed':String(i===state.color)}),c=el('i');
  c.style.setProperty('--swatch',hex);b.append(c);b.onclick=()=>{
   if(state.color===i)return;state.color=i;[...$('swatches').children].forEach((x,j)=>x.setAttribute('aria-pressed',String(i===j)));view(true);
  };return b;
 });
 const types=styles.map(([name,key])=>{
  const b=button(name,{'aria-pressed':String(key===state.style)});b.onclick=()=>{
   if(state.style===key)return;state.style=key;
   [...$('styles').children].forEach((x,j)=>x.setAttribute('aria-pressed',String(styles[j][1]===key)));
   editor();view(true);
  };return b;
 });
 $('swatches').replaceChildren(...colors);$('styles').replaceChildren(...types);editor();
}
function editor(){
 const ed=$('editor');ed.replaceChildren();if(state.style==='plain')return;
 if(state.style==='pattern'){
  const variants=el('div','style-list');
  for(const [i,[name]] of patterns.entries()){
   const b=button(name,{'aria-pressed':String(i===state.pattern)});b.onclick=()=>{
    if(i===state.pattern)return;state.pattern=i;
    [...variants.children].forEach((x,j)=>x.setAttribute('aria-pressed',String(j===i)));view(true);
   };variants.append(b);
  }
  ed.append(variants);return;
 }
 if(state.style==='text'){
  const row=el('div','editor-pair'),tl=el('label'),fl=el('label'),inp=el('input'),font=el('select');
  tl.textContent='Até 8 caracteres';fl.textContent='Letra';
  inp.maxLength=8;inp.placeholder='Ex.: VF';inp.value=state.text;inp.autocomplete='off';inp.setAttribute('aria-label','Iniciais ou nome');
  [['Forte','sans'],['Clássica','serif'],['Digital','mono']].forEach(([name,value])=>{const o=el('option');o.value=value;o.textContent=name;font.append(o);});
  font.value=state.font;inp.oninput=()=>{state.text=inp.value.trim();view(false);};font.onchange=()=>{state.font=font.value;view(true);};
  tl.append(inp);fl.append(font);row.append(tl,fl);ed.append(row);return;
 }
 const l=el('label'),inp=el('input'),help=el('small');l.textContent='Escolha uma imagem';inp.type='file';inp.accept='image/png,image/jpeg,image/webp';
 help.textContent='JPG, PNG ou WebP, até 10 MB. A imagem fica só no seu navegador.';
 inp.onchange=()=>{
  const f=inp.files[0];if(!f)return;const epoch=++photoEpoch;
  if(!/^image\/(jpeg|png|webp)$/.test(f.type)||f.size>10485760){help.textContent='Use JPG, PNG ou WebP de até 10 MB.';inp.value='';return;}
  const next=URL.createObjectURL(f),check=new Image();
  check.onload=()=>{
   if(epoch!==photoEpoch){URL.revokeObjectURL(next);return;}
   const old=state.photo;state.photo=next;if(old)URL.revokeObjectURL(old);
   help.textContent='Foto aplicada. Nada foi enviado.';if(state.style==='photo')view(true);
  };
  check.onerror=()=>{URL.revokeObjectURL(next);help.textContent='Não consegui abrir essa imagem.';};
  check.src=next;
 };
 l.append(inp);ed.append(l,help);
 if(state.photo){const clear=button('Remover foto');clear.onclick=()=>{++photoEpoch;URL.revokeObjectURL(state.photo);state.photo='';editor();view(true);};ed.append(clear);}
}
function customizeLabel(o){
 if(o.style==='text'&&o.text)return 'Iniciais: '+o.text;
 if(o.style==='pattern')return 'Estampa '+patterns[o.pattern][0];
 if(o.style==='photo'&&o.photo)return 'Minha foto';
 return 'Lisa';
}
function bag(){
 $('bag-count').textContent=String(cart.length);
 $('bag-items').replaceChildren(...cart.map((item,index)=>{
  const row=el('div','bag-row'),copy=el('div'),name=el('strong'),text=el('p'),price=el('b'),remove=button('Remover',{'aria-label':'Remover '+item.name});
  name.textContent=item.name;text.textContent=item.detail;price.textContent=money(item.price);
  remove.onclick=()=>{cart.splice(index,1);bag();const buttons=$('bag-items').querySelectorAll('button');(buttons[Math.min(index,buttons.length-1)]||$('bag-close')).focus();};
  copy.append(name,text,price);row.append(copy,remove);return row;
 }));
 if(cart.length===0){const note=el('p','bag-empty');note.textContent='Sua sacola está vazia.';$('bag-items').append(note);}
 $('bag-total').className='bag-total';$('bag-total').textContent=cart.length?'Total demonstrativo: '+money(cart.reduce((a,x)=>a+x.price,0)):'';
}
$('add').onclick=()=>{
 if((state.style==='photo'&&!state.photo)||(state.style==='text'&&!state.text)){
  $('status').textContent=state.style==='photo'?'Escolha uma foto antes de adicionar.':'Digite as iniciais antes de adicionar.';$('editor').querySelector('input').focus();return;
 }
 const p=products[state.product];cart.push({name:p.name,detail:[devices[state.device][0],p.colors[state.color][0],customizeLabel(state)].join(' · '),price:p.price});bag();$('status').textContent=p.name+' adicionada à sacola de demonstração.';$('bag-dialog').showModal();
};
$('bag').onclick=()=>{bag();$('bag-dialog').showModal();};$('bag-close').onclick=()=>$('bag-dialog').close();
function reel(){
 const dialog=$('reel-dialog'),stage=$('reel-stage'),art=$('reel-art'),title=$('reel-copy');
 const picked={...state},first={...picked,style:'plain'},second={...first,color:(picked.color+1)%3};
 const takes=[[first,'Escolha\nsua base.'],[second,'Troque\na cor.'],[picked,'Assine\ndo seu jeito.'],[picked,'Não veio pronta.\nVocê fez.']];
 dialog.showModal();let start=performance.now(),last=-1;
 function run(now){
  if(!dialog.open)return;
  const t=(now-start)%12000,i=t<2200?0:t<4700?1:t<9250?2:3;
  if(i!==last){last=i;const [o,line]=takes[i],s=shell(o);art.replaceChildren(s);backdrop(stage,o);title.textContent=line;
   if(!reduce.matches){s.animate([{transform:'translateX(-50%) rotate(-28deg) scale(.67)',opacity:.25},{transform:'translateX(-50%) rotate(7deg) scale(1.08)',opacity:1,offset:.52},{transform:'translateX(-50%) rotate(-13deg)'}],{duration:760,easing:'cubic-bezier(.17,.8,.3,1)'});title.animate([{opacity:0,translate:'0 15px'},{opacity:1,translate:'0 0'}],{duration:440,easing:'ease-out'});}
  }
  $('reel-progress').style.width=t/120+'%';oldFrame=requestAnimationFrame(run);
 }
 oldFrame=requestAnimationFrame(run);
}
$('reel').onclick=reel;$('reel-close').onclick=()=>$('reel-dialog').close();
$('reel-dialog').addEventListener('close',()=>cancelAnimationFrame(oldFrame));
hero();catalog();controls();view();
if(new URLSearchParams(location.search).get('reel')==='1')reel();

