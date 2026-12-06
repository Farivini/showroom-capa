'use strict';
const $=x=>document.getElementById(x), stage=$('stage'), track=$('track'), app=$('app');
const rtl=matchMedia('(prefers-reduced-motion: reduce)');
const wraps=(x,n)=>((x%n)+n)%n, num=x=>String(x).padStart(2,'0');
const list=[
 {name:'Tangerina',type:'Silicone fosco',price:89,color:2,asset:'silicone.webp',print:'line'},
 {name:'Lilás',type:'Silicone fosco',price:89,color:0,asset:'silicone.webp',print:'coil',text:'VF'},
 {name:'Canário',type:'Silicone fosco',price:89,color:3,asset:'silicone.webp',print:'spark'},
 {name:'Crystal',type:'Translúcida',price:99,color:5,asset:'clear.webp',print:'none'},
 {name:'Grafite',type:'Fibra texturizada',price:129,color:6,asset:'armor.webp',print:'grid'}
];
const palette=[
 ['Lilás','#c5a3e8','#e8dcf8','#eadfc9'],
 ['Creme','#e6d8be','#efe8d6','#fff0d5'],
 ['Tangerina','#f15830','#ffe1ce','#f8d0a6'],
 ['Canário','#eec834','#f7efbf','#fff1bd'],
 ['Pistache','#98a55c','#e4e9c8','#f3e9c1'],
 ['Cristal','#87a7c6','#e2ebf4','#c4dbe5'],
 ['Grafite','#35353a','#e1e0dc','#5b5a5b']
];
const devices=[
 ['iPhone 15',8.5,6.4,50,25,7,4],['iPhone 15 Pro',8,6,56,28,8,4.3],['iPhone 16',10,7.4,30,25,11,5],['iPhone 16 Pro',8,6,57,28,8,4.3],['iPhone 17 Pro',6,6.2,88,27,8,4.6]
];
const stickers=[
 ['Órbita','<g fill="none" stroke="currentColor" stroke-width="7"><ellipse cx="49" cy="34" rx="38" ry="14" transform="rotate(-12 49 34)"/><ellipse cx="50" cy="52" rx="40" ry="14" transform="rotate(-12 50 52)"/><ellipse cx="51" cy="70" rx="38" ry="14" transform="rotate(-12 51 70)"/></g>'],
 ['Flor','<path fill="currentColor" d="M50 40C15 2 65-7 56 39 93 4 112 48 64 48 109 64 79 106 57 63 61 113 13 98 43 62 2 87-11 39 40 48 1 20 37-5 50 40Z"/><circle cx="51" cy="51" r="7" fill="#f3d340"/>'],
 ['Xadrez','<g transform="rotate(-14 50 50)" fill="currentColor"><path d="M13 23h74v54H13z" fill="#fffaf2"/><path d="M13 23h18v18H13zm37 0h18v18H50zM31 41h19v18H31zm37 0h19v18H68zM13 59h18v18H13zm37 0h18v18H50z"/></g>'],
 ['Faísca','<path fill="currentColor" d="M50 3Q55 45 96 50 54 56 50 97 45 55 4 50 46 44 50 3Z"/><path fill="#ffefa9" d="M50 30q1 17 20 20-19 3-20 20-2-18-20-20 18-3 20-20z"/>'],
 ['Sorriso','<circle cx="50" cy="50" r="40" fill="#f9d631" stroke="currentColor" stroke-width="5"/><path d="M32 57q18 24 36 0M34 37v9m31-9v9" stroke="currentColor" stroke-width="7" stroke-linecap="round" fill="none"/>']
];
const graphics={
 none:'',
 line:'<path d="M-16 11C74 12 110 40 52 56S-19 86 42 100 95 99 118 81M13 1c-13 83 113 64 76 98" fill="none" stroke="currentColor" stroke-width="3.6"/>',
 coil:'<g fill="none" stroke="currentColor" stroke-width="4.4"><ellipse cx="50" cy="44" rx="33" ry="11" transform="rotate(-10 50 44)"/><ellipse cx="50" cy="56" rx="34" ry="11" transform="rotate(-10 50 56)"/><ellipse cx="50" cy="68" rx="33" ry="11" transform="rotate(-10 50 68)"/></g>',
 spark:'<path fill="currentColor" d="M43 25q4 30 34 35-30 4-34 35-4-30-35-35 30-4 35-35zM79 15q1 13 14 15-13 1-14 15-2-14-14-15 13-2 14-15z"/>',
 grid:'<g fill="none" stroke="currentColor" stroke-width="1.4" opacity=".72"><path d="M8 25h84v56H8zM8 43h84M8 62h84M25 25v56M42 25v56M59 25v56M76 25v56"/></g><circle cx="50" cy="53" r="24" fill="none" stroke="currentColor" stroke-width="3"/>'
};
const tabs=['Cor','Stickers','Texto','Foto','Desenho'];
const positions=[[68,72,-13],[28,48,16],[48,85,5],[74,43,-8],[25,78,-10]];
function record(x){return {color:x.color,text:x.text||'',print:x.print,stickers:[],photo:'',strokes:[],textPos:{x:50,y:16},photoPos:{x:50,y:59},photoSize:62};}
const records=list.map(record);
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const brand='/fariv-logo.webp';
let active=1,device=3,editing=false,tab='Stickers',gesture=null,drawing=null,layerDrag=null,frame=0,photoSeq=new Map(),reelToken=0;
const make=(tag,cls)=>{const n=document.createElement(tag);if(cls)n.className=cls;return n;};
const svg=(box,body,cls)=>{const e=document.createElementNS('http://www.w3.org/2000/svg','svg');e.setAttribute('viewBox',box);e.setAttribute('aria-hidden','true');if(cls)e.setAttribute('class',cls);e.innerHTML=body;return e;};
function button(label,click,attr={}){const b=make('button');b.type='button';b.textContent=label;b.addEventListener('click',click);for(const [k,v] of Object.entries(attr))b.setAttribute(k,v);return b;}
const defs=svg('0 0 1 1','');defs.setAttribute('width','0');defs.setAttribute('height','0');defs.style.position='absolute';
const matrix=palette.map((p,i)=>{
 const c=p[1].slice(1).match(/../g).map(x=>parseInt(x,16)/255);
 const k=[.25,.26,.075].map(v=>v*(i===6?1.26:1));
 return '<filter id="tone'+i+'" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="'+c.map(z=>k.join(' ')+' 0 '+(z-.245)).join(' ')+' 0 0 0 1 0"/></filter>';
}).join('');
defs.innerHTML='<defs>'+matrix+'</defs>';document.body.prepend(defs);
function aperture(body,d){
 const [,x,y,w,h,rx,ry]=devices[d];
 const out='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" preserveAspectRatio="none"><defs><mask id="cut"><rect width="100" height="100" fill="white"/><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'" ry="'+ry+'" fill="black"/></mask></defs><rect width="100" height="100" fill="white" mask="url(#cut)"/></svg>';
 const url='url("data:image/svg+xml,'+encodeURIComponent(out)+'")';
 body.surface.style.maskImage=url;body.surface.style.webkitMaskImage=url;
 Object.assign(body.rim.style,{left:x+'%',top:y+'%',width:w+'%',height:h+'%',borderRadius:rx/w*100+'% / '+ry/h*100+'%'});
 body.el.dataset.device=String(d);
 const c=body.camera;c.replaceChildren();
 Object.assign(c.style,{left:(x-.25)+'%',top:(y-.25)+'%',width:(w+.5)+'%',height:(h+.5)+'%',borderRadius:rx/w*100+'% / '+ry/h*100+'%'});
 const optics=[
  {l:[[28,28,36],[70,70,36]],f:[70,24],m:[22,75]},
  {l:[[29,28,36],[29,72,36],[70,50,36]],f:[72,15],m:[72,82],p:true},
  {l:[[50,27,73],[50,73,73]],f:null,m:null},
  {l:[[29,28,36],[29,72,36],[70,50,36]],f:[72,15],m:[72,82],p:true},
  {l:[[20,28,23],[20,72,23],[46,50,23]],f:[86,24],m:[86,76],p:true}
 ][d];
 c.dataset.model=String(d);
 function place(kind,x,y,w){const b=make('i',kind);b.style.left=x+'%';b.style.top=y+'%';b.style.width=w+'%';c.append(b);}
 optics.l.forEach(([x,y,w])=>place('lens',x,y,w));
 if(optics.f)place('flash',...optics.f,d===4?8:12);
 if(optics.m)place(optics.p?'lidar':'mic',...optics.m,d===4?7:10);
 body.extra.hidden=d!==2;if(d===2){body.extra.replaceChildren(make('i','flash'));Object.assign(body.extra.style,{left:(x+w+6)+'%',top:(y+h*.44)+'%'});}
 
}
function material(body,p,r){
 const c=r.color,item=list[p],native=(p===0&&c===2)||(p===3&&c===5)||(p===4&&c===6);
 body.surface.style.filter=native?'none':'url(#tone'+c+')';
 body.el.style.setProperty('--rim',palette[c][3]);body.el.style.setProperty('--art',c===6?'#f8efdd':'#1d1821');
 body.el.dataset.tone=String(c);
 body.el.dataset.tone=String(c);
}
function stickerEl(i,j){const n=make('div','sticker'+(i===1?' big':''));const t=positions[j%positions.length];n.style.left=t[0]+'%';n.style.top=t[1]+'%';n.style.setProperty('--angle',t[2]+'deg');n.append(svg('0 0 100 100',stickers[i][1]));return n;}
function pathEl(points){
 const s=document.createElementNS('http://www.w3.org/2000/svg','polyline');
 s.setAttribute('fill','none');s.setAttribute('stroke','currentColor');s.setAttribute('stroke-width','2.1');s.setAttribute('stroke-linecap','round');s.setAttribute('stroke-linejoin','round');s.setAttribute('points',points.map(p=>p.join(',')).join(' '));return s;
}
function layerPosition(n,r,key){
 const pos=r[key+'Pos'];
 n.style.left=pos.x+'%';n.style.top=pos.y+'%';
 if(key==='photo')n.style.width=r.photoSize+'%';
}
function editableLayer(n,r,key,body){
 layerPosition(n,r,key);
 if(!body.interactive)return;
 n.dataset.layer=key;
 const current=()=>editing&&active===body.idx&&(key==='text'?tab==='Texto':tab==='Foto');
 const sync=(x,y)=>{
  const a=body.art;
  const wx=a.clientWidth?Math.min(49,n.offsetWidth/a.clientWidth*50):3;
  const hy=a.clientHeight?Math.min(49,n.offsetHeight/a.clientHeight*50):3;
  r[key+'Pos']={x:clamp(x,wx,100-wx),y:clamp(y,hy,100-hy)};
  layerPosition(n,r,key);
 };
 n.addEventListener('pointerdown',e=>{
  if(!current()||e.button!==0||gesture||layerDrag)return;
  e.stopPropagation();e.preventDefault();n.focus({preventScroll:true});
  const pos=r[key+'Pos'];layerDrag={id:e.pointerId,node:n,x:e.clientX,y:e.clientY,sx:pos.x,sy:pos.y};
  n.setPointerCapture(e.pointerId);
 });
 n.addEventListener('pointermove',e=>{
  if(layerDrag?.id!==e.pointerId||layerDrag.node!==n)return;
  e.stopPropagation();const g=layerDrag,a=body.art.getBoundingClientRect();
  sync(g.sx+(e.clientX-g.x)/a.width*100,g.sy+(e.clientY-g.y)/a.height*100);
 });
 function up(e){if(layerDrag?.id===e.pointerId&&layerDrag.node===n){e.stopPropagation();layerDrag=null;}}
 n.addEventListener('pointerup',up);n.addEventListener('pointercancel',up);n.addEventListener('lostpointercapture',up);
 n.addEventListener('keydown',e=>{
  if(!current())return;
  const v={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!v)return;
  e.stopPropagation();e.preventDefault();const pos=r[key+'Pos'],step=e.shiftKey?6:2;sync(pos.x+v[0]*step,pos.y+v[1]*step);
 });
}
function artwork(body,r){
 const els=[];if(r.photo){const photo=make('img','case-photo'+(r.photo===brand?' fariv-print':''));photo.src=r.photo;photo.alt=r.photo===brand?'Logo da Fariv':'';photo.draggable=false;editableLayer(photo,r,'photo',body);els.push(photo);}
 if(r.print!=='none'){const g=svg('0 0 100 100',graphics[r.print],'graphic');g.style.opacity=r.photo?'.72':'1';els.push(g);}
 if(r.text){const t=make('span','case-text');t.textContent=r.text;editableLayer(t,r,'text',body);els.push(t);}
 r.stickers.forEach((s,j)=>els.push(stickerEl(s,j)));
 body.draw.replaceChildren(...r.strokes.map(pathEl));
 body.art.replaceChildren(...els,body.draw);setLayerFocus(body);
}
function setLayerFocus(body){
 if(!body.interactive)return;
 for(const n of body.art.querySelectorAll('[data-layer]')){
  const on=editing&&body.idx===active&&(n.dataset.layer==='text'?tab==='Texto':tab==='Foto');
  n.tabIndex=on?0:-1;n.setAttribute('aria-label',n.dataset.layer==='text'?'Posicionar texto. Use as setas.':'Posicionar imagem. Use as setas.');
 }
}
function updateLayers(){
 stage.dataset.editTool=editing?tab:'';
 slides.forEach(x=>setLayerFocus(x.body));
}
function bodyFor(i,r,d,interactive=false){
 const el=make('div','case-body'),surface=make('img','surface'),rim=make('div','rim'),art=make('div','artwork'),draw=svg('0 0 100 100','','drawing'),hit=make('div','hit');
 draw.setAttribute('preserveAspectRatio','none');surface.src='/'+list[i].asset;surface.alt='';surface.draggable=false;
 const camera=make('div','phone-camera'),extra=make('div','phone-extra');
 el.append(camera,surface,extra,rim,art,hit);const body={el,surface,rim,art,draw,hit,camera,extra,interactive,idx:i};
 if(interactive){
  draw.addEventListener('pointerdown',e=>beginDraw(e,i,body));
  draw.addEventListener('pointermove',drawMove);
  draw.addEventListener('pointerup',endDraw);
  draw.addEventListener('pointercancel',endDraw);
 }
 aperture(body,d);material(body,i,r);artwork(body,r);return body;
}
const slides=list.map((p,i)=>{
 const n=make('div','slide');n.dataset.index=i;
 const body=bodyFor(i,records[i],device,true);n.append(body.el);track.append(n);return {n,body,last:null};
});
function layout(dragPx=0){
 const w=stage.clientWidth,step=Math.min(258,Math.max(150,w*.465)),scaled=dragPx/step;
 slides.forEach((s,i)=>{
  const d=wraps(i-active+2,5)-2;
  if(!gesture&&s.last!=null&&Math.abs(d-s.last)>3){s.n.style.transition='none';requestAnimationFrame(()=>requestAnimationFrame(()=>{s.n.style.transition='';}));}
  s.last=d;const p=d+scaled,a=Math.abs(p),editFlat=editing&&['Desenho','Texto','Foto'].includes(tab)&&i===active&&!gesture;
  const scale=1-Math.min(.43,a*.172),alpha=Math.max(0,1-a*(w<651?.39:.31));
  s.n.style.transform='translate(-50%,-50%) translate3d('+(p*step)+'px,'+(a*13)+'px,'+(-a*24)+'px) rotateY('+(editFlat?0:-p*19)+'deg) rotateZ('+(editFlat?0:p*6)+'deg) scale('+scale+')';
  s.n.style.opacity=alpha;s.n.style.zIndex=10-Math.round(a*3);s.n.classList.toggle('active',i===active);s.n.classList.toggle('selectable',Math.abs(d)===1);
 });
}
function meta(){
 const p=list[active],r=records[active];$('air').style.setProperty('--fog',palette[r.color][2]);
 $('position').textContent=num(active+1)+' / '+num(list.length);
 const tx=make('small');tx.textContent=p.type+' · '+p.price.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
 $('product').replaceChildren(document.createTextNode(p.name),tx);
}
function select(i){
 const next=wraps(i,list.length);if(next!==active){active=next;meta();if(editing)tools();$('status').textContent='';}layout();
}
$('prev').onclick=()=>select(active-1);$('next').onclick=()=>select(active+1);
stage.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();select(active+(e.key==='ArrowRight'?1:-1));}});
stage.addEventListener('pointerdown',e=>{
 if(e.button!==0||drawing||layerDrag||gesture)return;
 gesture={id:e.pointerId,x:e.clientX,y:e.clientY,t:performance.now(),dx:0,target:e.target.closest('.slide')};
 stage.setPointerCapture(e.pointerId);
});
stage.addEventListener('pointermove',e=>{
 const g=gesture;if(!g||g.id!==e.pointerId)return;
 const delta=e.clientX-g.x;
 if(!g.move&&Math.abs(delta)<6)return;
 if(!g.move&&Math.abs(e.clientY-g.y)>1.25*Math.abs(delta))return;
 g.move=true;g.dx=delta;stage.classList.add('dragging');
 layout(Math.sign(delta)*Math.min(Math.abs(delta),stage.clientWidth*.59));
});
function dragEnd(e){
 const g=gesture;if(!g||g.id!==e.pointerId)return;
 gesture=null;stage.classList.remove('dragging');
 if(e.type==='pointercancel'){layout();return;}
 if(g.move){
  const dx=e.clientX-g.x,dt=performance.now()-g.t,limit=dt<270?28:54;
  if(Math.abs(dx)>limit){select(active+(dx<0?1:-1));return;}
 }else if(g.target){select(Number(g.target.dataset.index));return;}
 layout();
}
stage.addEventListener('pointerup',dragEnd);stage.addEventListener('pointercancel',dragEnd);window.addEventListener('resize',()=>layout(),{passive:true});
devices.forEach(([name],i)=>{const o=make('option');o.value=i;o.textContent=name;$('iphone').append(o);});$('iphone').value=device;
$('iphone').onchange=()=>{
 device=Number($('iphone').value);slides.forEach(s=>aperture(s.body,device));sway(slides[active].body.el);$('status').textContent='Recorte para '+devices[device][0]+'.';
};
function sway(n){if(!rtl.matches)n.animate([{transform:'rotate(0)'},{transform:'rotateY(-15deg) rotate(-5deg)',offset:.39},{transform:'rotateY(10deg) rotate(3deg)',offset:.68},{transform:'rotate(0)'}],{duration:620,easing:'cubic-bezier(.2,.65,.25,1)'});}
function studio(on){
 editing=on;app.classList.toggle('open',on);stage.classList.toggle('editing',on);$('studio').hidden=!on;$('customize').setAttribute('aria-expanded',String(on));
 if(on){tools();$('close').focus({preventScroll:true});}else{stage.classList.remove('drawing-on');updateLayers();$('customize').focus({preventScroll:true});}
 requestAnimationFrame(()=>layout());
}
$('customize').onclick=()=>studio(true);$('close').onclick=()=>studio(false);
tabs.forEach(name=>{
 const b=button(name,()=>{tab=name;tools();$('status').textContent='';b.focus({preventScroll:true});},{'aria-pressed':'false'});$('tabs').append(b);
});
function tint(i){
 const r=records[active],body=slides[active].body;if(r.color===i)return;
 r.color=i;material(body,active,r);meta();
 if(!rtl.matches)body.surface.animate([{opacity:.42},{opacity:1}],{duration:320,easing:'ease-out'});
 sway(body.el);$('status').textContent='Cor: '+palette[i][0]+'.';tools();
}
function stamp(i,from){
 const index=active,r=records[index],b=slides[index].body;
 if(r.stickers.length>=5){$('status').textContent='Cinco stickers na capa. Remova o último para colocar outro.';return;}
 const box=from.getBoundingClientRect();r.stickers.push(i);artwork(b,r);
 const target=b.art.querySelector('.sticker:last-of-type')||Array.from(b.art.querySelectorAll('.sticker')).at(-1);
 const node=Array.from(b.art.querySelectorAll('.sticker')).at(-1)||target;
 if(node&&!rtl.matches){
  const to=node.getBoundingClientRect(),dx=box.x+box.width/2-to.x-to.width/2,dy=box.y+box.height/2-to.y-to.height/2;
  const angle=positions[(r.stickers.length-1)%5][2];
  node.animate([{transform:'translate(calc(-50% + '+dx+'px),calc(-50% + '+dy+'px)) rotate(24deg) scale(.44)',opacity:.89},{transform:'translate(-50%,-50%) rotate('+(angle-7)+'deg) scale(1.22)',offset:.70},{transform:'translate(-50%,-50%) rotate('+angle+'deg) scale(.92)',offset:.85},{transform:'translate(-50%,-50%) rotate('+angle+'deg) scale(1)'}],{duration:660,easing:'cubic-bezier(.16,.74,.24,1)'});
  b.hit.animate([{opacity:0},{opacity:.9,offset:.20},{opacity:0}],{delay:395,duration:380,easing:'ease-out'});
  b.el.animate([{transform:'scale(1)'},{transform:'scale(.975) rotate(-1deg)',offset:.25},{transform:'scale(1)'}],{delay:415,duration:320});
 }
 $('status').textContent=stickers[i][0]+' colado na capa.';refreshUndo();
}
function refreshUndo(){const b=$('undo-sticker');if(b)b.hidden=records[active].stickers.length===0;}
function tools(){
 const root=$('tools'),r=records[active],b=slides[active].body;
 root.replaceChildren();[...$('tabs').children].forEach((x,i)=>x.setAttribute('aria-pressed',String(tabs[i]===tab)));
 stage.classList.toggle('drawing-on',editing&&tab==='Desenho');updateLayers();layout();
 const help=s=>{const x=make('span','help');x.textContent=s;root.append(x);};
 const auxiliary=(label,fn)=>{const bt=button(label,fn);bt.className='aux';root.append(bt);return bt;};
 if(tab==='Cor'){
  const row=make('div','picks');
  palette.forEach(([label,c],i)=>{const bt=button('',()=>{tint(i);const next=$('tools').querySelectorAll('.swatch')[i];next?.focus({preventScroll:true});},{'aria-label':label,'aria-pressed':String(i===r.color)});bt.className='swatch';const dot=make('i');dot.style.setProperty('--swatch',c);bt.append(dot);row.append(bt);});
  root.append(row);help(palette[r.color][0]);return;
 }
 if(tab==='Stickers'){
  const row=make('div','picks');
  stickers.forEach(([name,xml],i)=>{const bt=button('',e=>stamp(i,e.currentTarget),{'aria-label':'Colar '+name});bt.className='sticker-tool';bt.append(svg('0 0 100 100',xml));row.append(bt);});
  root.append(row);
  const undo=auxiliary('Desfazer sticker',()=>{r.stickers.pop();artwork(b,r);refreshUndo();$('status').textContent='Último sticker retirado.';});undo.id='undo-sticker';refreshUndo();return;
 }
 if(tab==='Texto'){
  const input=make('input');input.type='text';input.maxLength=12;input.placeholder='Ex.: VF';input.setAttribute('aria-label','Seu texto');input.value=r.text;input.oninput=()=>{r.text=input.value;artwork(b,r);};root.append(input);help('Arraste o texto no verso da capa.');auxiliary('Centralizar texto',()=>{r.textPos={x:50,y:16};artwork(b,r);});return;
 }
 if(tab==='Foto'){
  const pick=make('input');pick.type='file';pick.accept='image/jpeg,image/png,image/webp,image/svg+xml,.svg';pick.setAttribute('aria-label','Escolher foto ou SVG');pick.className='file-input';const label=make('label','file-label');label.textContent='Enviar imagem';label.append(pick);root.append(label);
  function setPhoto(url){const prior=r.photo;r.photo=url;r.photoPos={x:50,y:url===brand?86:59};r.photoSize=url===brand?74:62;artwork(b,r);if(prior.startsWith('blob:'))URL.revokeObjectURL(prior);}
  pick.onchange=async()=>{
   const f=pick.files[0];if(!f)return;
   const index=active,seq=(photoSeq.get(index)||0)+1;photoSeq.set(index,seq);
   if(f.size>10485760||(!['image/jpeg','image/png','image/webp','image/svg+xml'].includes(f.type)&&!(f.type===''&&/\.svg$/i.test(f.name)))){$('status').textContent='Use JPG, PNG, WebP ou SVG com até 10 MB.';pick.value='';return;}
   try {
    const url=await trimImage(f);
    if(photoSeq.get(index)!==seq){URL.revokeObjectURL(url);return;}
    setPhoto(url);
    if(active===index&&tab==='Foto'&&editing){$('status').textContent='Imagem ajustada. As bordas transparentes foram ignoradas.';tools();}
   }catch{if(active===index)$('status').textContent='Não consegui abrir essa imagem. Confira o arquivo.';}
  };
  auxiliary('Logo Fariv',()=>{
   photoSeq.set(active,(photoSeq.get(active)||0)+1);setPhoto(brand);tools();$('status').textContent='Logo da Fariv aplicada. Arraste ou ajuste o tamanho.';
  });
  if(r.photo){
   const size=make('label','size-control'), slider=make('input');size.textContent='Tamanho';
   slider.type='range';slider.min=16;slider.max=96;slider.value=r.photoSize;slider.setAttribute('aria-label','Tamanho da imagem');
   slider.oninput=()=>{
    r.photoSize=Number(slider.value);const n=b.art.querySelector('.case-photo');if(!n)return;
    n.style.width=r.photoSize+'%';
    const wx=Math.min(49,n.offsetWidth/b.art.clientWidth*50),hy=Math.min(49,n.offsetHeight/b.art.clientHeight*50);
    r.photoPos={x:clamp(r.photoPos.x,wx,100-wx),y:clamp(r.photoPos.y,hy,100-hy)};layerPosition(n,r,'photo');
   };
   size.append(slider);root.append(size);
   auxiliary('Remover imagem',()=>{photoSeq.set(active,(photoSeq.get(active)||0)+1);const old=r.photo;r.photo='';artwork(b,r);if(old.startsWith('blob:'))URL.revokeObjectURL(old);tools();$('status').textContent='Imagem removida; outras camadas mantidas.';});
  }
  help(r.photo?'Arraste para posicionar.':'SVG ou foto, até 10 MB. O arquivo fica no navegador.');return;
 }
 help('Desenhe com o dedo no verso da capa. Arraste pelas laterais para trocar.');
 const undo=auxiliary('Desfazer traço',()=>{r.strokes.pop();b.draw.replaceChildren(...r.strokes.map(pathEl));undo.disabled=r.strokes.length===0;});undo.id='undo-draw';undo.disabled=r.strokes.length===0;
}
async function trimImage(file){
 // Render SVG as an inert image, never as inline markup. Pixel work is bounded.
 const input=URL.createObjectURL(file.type?file:new Blob([file],{type:'image/svg+xml'}));
 try{
  const im=new Image();im.src=input;await im.decode();
  const scale=Math.min(1,1280/Math.max(im.naturalWidth,im.naturalHeight));
  const width=Math.max(1,Math.round(im.naturalWidth*scale)),height=Math.max(1,Math.round(im.naturalHeight*scale));
  const c=document.createElement('canvas');c.width=width;c.height=height;
  const ctx=c.getContext('2d',{willReadFrequently:true});ctx.drawImage(im,0,0,width,height);
  const pix=ctx.getImageData(0,0,width,height).data;let x0=width,y0=height,x1=-1,y1=-1;
  for(let y=0,i=3;y<height;y++)for(let x=0;x<width;x++,i+=4)if(pix[i]>16){if(x<x0)x0=x;if(y<y0)y0=y;if(x>x1)x1=x;if(y>y1)y1=y;}
  if(x1<0)throw Error('transparent');
  const crop=document.createElement('canvas');crop.width=x1-x0+1;crop.height=y1-y0+1;
  crop.getContext('2d').drawImage(c,x0,y0,crop.width,crop.height,0,0,crop.width,crop.height);
  const blob=await new Promise(resolve=>crop.toBlob(resolve,'image/webp',.92));if(!blob)throw Error('encode');
  return URL.createObjectURL(blob);
 }finally{URL.revokeObjectURL(input);}
}
function point(e,node){const r=node.getBoundingClientRect();return [Math.round(1000*Math.max(0,Math.min(1,(e.clientX-r.left)/r.width)))/10,Math.round(1000*Math.max(0,Math.min(1,(e.clientY-r.top)/r.height)))/10];}
function beginDraw(e,i,b){
 if(!editing||tab!=='Desenho'||active!==i||drawing||e.button!==0)return; e.stopPropagation();e.preventDefault();
 const points=[point(e,b.draw)];points.push([points[0][0]+.1,points[0][1]+.1]);
 const r=records[i];if(r.strokes.length>=25)r.strokes.shift();r.strokes.push(points);const line=pathEl(points);b.draw.replaceChildren(...r.strokes.slice(0,-1).map(pathEl),line);
 drawing={id:e.pointerId,points,line,node:b.draw};b.draw.setPointerCapture(e.pointerId);
}
function drawMove(e){if(!drawing||e.pointerId!==drawing.id)return;e.stopPropagation();if(drawing.points.length<350)drawing.points.push(point(e,drawing.node));drawing.line.setAttribute('points',drawing.points.map(p=>p.join(',')).join(' '));}
function endDraw(e){if(!drawing||e.pointerId!==drawing.id)return;e.stopPropagation();drawing=null;const b=$('undo-draw');if(b)b.disabled=false;}
function reel(){
 const dlg=$('film'),art=$('film-art'),label=$('film-title'),idx=active,d=device,saved={...records[idx],stickers:[...records[idx].stickers],strokes:records[idx].strokes.map(a=>a.slice())},other=(idx+4)%5;
 const clean={...saved,stickers:[],strokes:[],photo:'',text:'',print:'none'};
 const final=(!saved.stickers.length&&!saved.text&&!saved.photo&&!saved.strokes.length)?{...saved,stickers:[0]}:saved;
 const takes=[[other,records[other],'Uma capa?'],[idx,clean,'A sua capa.'],[idx,final,'Deixe sua marca.']];
 dlg.showModal();const start=performance.now(),token=++reelToken;let phase=-1;
 function render(now){if(!dlg.open||token!==reelToken)return;const t=(now-start)%10300,k=t<2400?0:t<4800?1:2;
  if(k!==phase){phase=k;const [p,r,s]=takes[k],next=bodyFor(p,r,d);
   const prev=art.lastElementChild;art.append(next.el);label.textContent=s;dlg.style.background='radial-gradient(ellipse at 50% 42%,'+palette[r.color][2]+',#faf8f4 69%)';
   if(!rtl.matches&&k!==2){next.el.animate([{transform:'translateX(32%) rotate(21deg) scale(.65)',opacity:0},{transform:'translateX(-50%) rotate(-9deg) scale(1)',opacity:1}],{duration:770,easing:'cubic-bezier(.16,.77,.21,1)'});if(prev){const out=prev.animate([{transform:'translateX(-50%) rotate(-9deg)',opacity:1},{transform:'translateX(-145%) rotate(-24deg) scale(.66)',opacity:0}],{duration:640,easing:'ease-out',fill:'forwards'});out.onfinish=()=>prev.remove();}}else{if(prev)prev.remove();if(!rtl.matches){const graphic=next.art.querySelector('.sticker')||next.art;graphic.animate([{opacity:.1,scale:.5,translate:'0 40px'},{opacity:1,scale:1.15,translate:'0 0',offset:.73},{scale:1,translate:'0 0'}],{duration:670,easing:'ease-out'});}}
  }
  $('timeline').style.width=t/103+'%';frame=requestAnimationFrame(render);
 }
 frame=requestAnimationFrame(render);
}
$('play').onclick=reel;$('stop').onclick=()=>$('film').close();
$('film').onclose=()=>{++reelToken;cancelAnimationFrame(frame);$('film-art').replaceChildren();};
meta();layout();
if(new URLSearchParams(location.search).get('reel')==='1')reel();

