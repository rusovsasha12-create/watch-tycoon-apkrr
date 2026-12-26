(() => {
'use strict';

// DRIP SHOP: 40 товаров, большие фотографии на всю карточку, обновление каждые 20 минут.
// Существующие ID и ключ localStorage сохранены — старые покупки и надетые вещи не сбрасываются.
const KEY='wt-drip-shop-v1';
const REFRESH_MS=20*60*1000;
const REROLL=5000000;
const STOCK_SIZE=12;
const cats=[['all','Все'],['jackets','Куртки'],['hoodies','Худи'],['shoes','Кроссовки'],['tees','Футболки'],['pants','Штаны']];

const items=[
  // Старые товары — ID, цены и доход сохранены.
  {id:'j1',cat:'jackets',name:'Ape Camo Puffer',r:'rare',p:180000,i:60,img:'item-08.webp'},
  {id:'j2',cat:'jackets',name:'Shadow Oversized',r:'epic',p:650000,i:150,img:'item-07.webp'},
  {id:'j3',cat:'jackets',name:'Runway Puffer',r:'legendary',p:2200000,i:400,img:'item-07.webp'},
  {id:'h1',cat:'hoodies',name:'Street Logo Hoodie',r:'uncommon',p:70000,i:25,img:'item-05.webp'},
  {id:'h2',cat:'hoodies',name:'Box Graphic Hoodie',r:'rare',p:190000,i:60,img:'item-06.webp'},
  {id:'h3',cat:'hoodies',name:'Midnight Archive',r:'mythic',p:6000000,i:1000,img:'item-05.webp'},
  {id:'s1',cat:'shoes',name:'Retro Court',r:'common',p:25000,i:10,img:'item-09.webp'},
  {id:'s2',cat:'shoes',name:'Triple Street Runner',r:'epic',p:700000,i:150,img:'item-10.webp'},
  {id:'s3',cat:'shoes',name:'Chrome Future',r:'secret',p:15000000,i:3000,img:'item-11.webp'},
  {id:'t1',cat:'tees',name:'Essential Logo Tee',r:'common',p:20000,i:10,img:'item-01.webp'},
  {id:'t2',cat:'tees',name:'Camo Graphic Tee',r:'uncommon',p:85000,i:25,img:'item-02.webp'},
  {id:'t3',cat:'tees',name:'Runway Print Tee',r:'legendary',p:1800000,i:400,img:'item-03.webp'},
  {id:'p1',cat:'pants',name:'Wide Cargo Pants',r:'rare',p:170000,i:60,img:'item-13.webp'},
  {id:'p2',cat:'pants',name:'Baggy Denim',r:'epic',p:600000,i:150,img:'item-14.webp'},
  {id:'p3',cat:'pants',name:'Designer Track Pants',r:'mythic',p:5500000,i:1000,img:'item-15.webp'},

  // Новые вещи: ещё 25 предметов.
  {id:'j4',cat:'jackets',name:'Olive Utility Jacket',r:'common',p:55000,i:18,img:'item-08.webp'},
  {id:'j5',cat:'jackets',name:'Arctic Down Jacket',r:'epic',p:780000,i:180,img:'item-07.webp'},
  {id:'j6',cat:'jackets',name:'Midnight Bomber',r:'rare',p:210000,i:75,img:'item-08.webp'},
  {id:'j7',cat:'jackets',name:'Ivory Puffer',r:'legendary',p:2400000,i:460,img:'item-07.webp'},
  {id:'j8',cat:'jackets',name:'Urban Field Coat',r:'uncommon',p:95000,i:35,img:'item-08.webp'},
  {id:'h4',cat:'hoodies',name:'Tech Fleece Hoodie',r:'rare',p:155000,i:55,img:'item-05.webp'},
  {id:'h5',cat:'hoodies',name:'Grey Heavy Hoodie',r:'common',p:42000,i:15,img:'item-06.webp'},
  {id:'h6',cat:'hoodies',name:'Blackout Pullover',r:'epic',p:520000,i:135,img:'item-05.webp'},
  {id:'h7',cat:'hoodies',name:'Essential Zip Hoodie',r:'uncommon',p:88000,i:30,img:'item-06.webp'},
  {id:'h8',cat:'hoodies',name:'Royal Street Hoodie',r:'legendary',p:1950000,i:390,img:'item-05.webp'},
  {id:'s4',cat:'shoes',name:'Air Court White',r:'uncommon',p:68000,i:25,img:'item-09.webp'},
  {id:'s5',cat:'shoes',name:'Black High Street',r:'rare',p:240000,i:80,img:'item-10.webp'},
  {id:'s6',cat:'shoes',name:'Grey Runner 96',r:'common',p:39000,i:14,img:'item-11.webp'},
  {id:'s7',cat:'shoes',name:'Cream Knit Runner',r:'epic',p:850000,i:190,img:'item-12.webp'},
  {id:'s8',cat:'shoes',name:'Diamond Sole',r:'mythic',p:6800000,i:1150,img:'item-10.webp'},
  {id:'t4',cat:'tees',name:'Washed Black Tee',r:'common',p:22000,i:11,img:'item-03.webp'},
  {id:'t5',cat:'tees',name:'White Pocket Tee',r:'uncommon',p:74000,i:24,img:'item-04.webp'},
  {id:'t6',cat:'tees',name:'Mono Street Tee',r:'rare',p:145000,i:48,img:'item-02.webp'},
  {id:'t7',cat:'tees',name:'Premium Cotton Tee',r:'epic',p:460000,i:125,img:'item-01.webp'},
  {id:'t8',cat:'tees',name:'Gold Label Tee',r:'mythic',p:4200000,i:900,img:'item-04.webp'},
  {id:'p4',cat:'pants',name:'Black Cargo Wide',r:'common',p:35000,i:13,img:'item-13.webp'},
  {id:'p5',cat:'pants',name:'Blue Baggy Denim',r:'uncommon',p:82000,i:28,img:'item-14.webp'},
  {id:'p6',cat:'pants',name:'Grey Track Pants',r:'rare',p:175000,i:62,img:'item-15.webp'},
  {id:'p7',cat:'pants',name:'Olive Utility Cargo',r:'epic',p:590000,i:145,img:'item-16.webp'},
  {id:'p8',cat:'pants',name:'Black Designer Cargo',r:'legendary',p:2100000,i:420,img:'item-13.webp'}
];

const rarity={common:'Обычная',uncommon:'Необычная',rare:'Редкая',epic:'Эпическая',legendary:'Легендарная',mythic:'Мифическая',secret:'Секретная'};
const weights={common:30,uncommon:25,rare:20,epic:13,legendary:7,mythic:3,secret:1};
const get=id=>items.find(x=>x.id===id);
const fmt=n=>Math.floor(n).toLocaleString('ru-RU');
const photo=x=>'./drip-assets/'+x.img;
let cat='all';
let data={owned:[],worn:{},stock:[],next:0};
try {
  const d=JSON.parse(localStorage.getItem(KEY)||'null');
  if(d){
    data.owned=Array.isArray(d.owned)?d.owned.filter(id=>get(id)):[];
    data.worn=d.worn&&typeof d.worn==='object'?d.worn:{};
    data.stock=Array.isArray(d.stock)?d.stock.filter(id=>get(id)):[];
    data.next=Number(d.next)||0;
    // Миграция старого часового таймера на 20 минут.
    if(data.next-Date.now()>REFRESH_MS||data.stock.length<STOCK_SIZE)data.next=0;
  }
} catch(e) {}

function saveShop(){try{localStorage.setItem(KEY,JSON.stringify(data));}catch(e){} if(typeof save==='function')save();}
function clothingIncome(){return items.reduce((sum,x)=>sum+(data.worn[x.cat]===x.id?x.i:0),0);}

const style=document.createElement('style');
style.textContent=`
.drip-panel{padding:12px}
.drip-hero{background:linear-gradient(125deg,#181b2b,#25213b 55%,#111827);border:1px solid #554b76;border-radius:16px;padding:17px;margin-bottom:12px}
.drip-hero h2{margin:0 0 5px;font-size:22px}.drip-hero p{margin:0;color:#c2bfd3;font-size:13px}
.drip-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;margin:12px 0}
.drip-stat{background:#121e30;border:1px solid #34445f;border-radius:11px;padding:8px;min-width:0}
.drip-stat small{display:block;color:#a9b5c8;font-size:10px}.drip-stat b{display:block;font-size:13px;margin-top:3px;overflow-wrap:anywhere}
.drip-toolbar{display:grid;gap:7px;margin:10px 0}.drip-countdown{text-align:center;color:#f3d37e;font-size:13px;font-weight:900}
.drip-refresh,.drip-action{min-height:43px;background:#8b35e8;color:#fff;border:1px solid #c69aff55;border-radius:10px;padding:9px;font-weight:900;cursor:pointer}
.drip-refresh:disabled,.drip-action:disabled{opacity:.45}
.drip-cats{display:flex;gap:7px;overflow-x:auto;padding:3px 1px 10px;-webkit-overflow-scrolling:touch;scrollbar-width:thin}
.drip-cat{white-space:nowrap;min-height:42px;padding:9px 14px;border:1px solid #50416a;border-radius:12px;background:#172235;color:#e9e2f5;font-weight:850;flex:0 0 auto}
.drip-cat.active{background:linear-gradient(135deg,#a43cff,#6422bd);color:#fff;border-color:#d4a7ff;box-shadow:0 0 16px #9d43ed55}
.drip-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
.drip-card{background:linear-gradient(160deg,#1b2638,#111a29);border:1px solid #586176;border-radius:13px;padding:6px;min-width:0;display:flex;flex-direction:column;gap:6px;overflow:hidden;box-shadow:0 5px 16px #0005}
/* Большая фотография: квадратная, на всю ширину карточки, без узкого SVG-ограничителя. */
.drip-art{width:calc(100% + 12px);height:auto;aspect-ratio:1/1;margin:-6px -6px 5px;border-radius:12px 12px 0 0;background:#e8e9ed;border:1px solid #8790a0;overflow:hidden;display:block;flex:0 0 auto}
.drip-art img{display:block;width:100%;height:100%;object-fit:cover;object-position:center center}
.drip-rarity{font-size:10px;font-weight:1000;text-transform:uppercase;letter-spacing:.3px}
.drip-rarity.common{color:#a7aebc}.drip-rarity.uncommon{color:#54c993}.drip-rarity.rare{color:#65aaff}.drip-rarity.epic{color:#c48bff}.drip-rarity.legendary{color:#f4c25e}.drip-rarity.mythic{color:#ff718f}.drip-rarity.secret{color:#ff5de0}
.drip-name{font-size:12px;font-weight:900;line-height:1.25;min-height:30px;overflow-wrap:anywhere}.drip-meta{font-size:10px;color:#c1cada}
.drip-action{width:100%;background:linear-gradient(180deg,#9b46f2,#6324b6);min-height:42px;font-size:13px}
.drip-action:disabled{background:#263b35;color:#8ce2b1}
.drip-section{margin-top:19px}.drip-section h3{margin:0 0 9px}.drip-slots{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}
.drip-slot{background:#141f30;border:1px solid #34445f;border-radius:10px;padding:9px;min-width:0}.drip-slot b{display:block;font-size:11px}.drip-slot span{display:block;font-size:10px;color:#c6d0df;margin-top:4px;overflow-wrap:anywhere}
.drip-hint{font-size:11px;color:#a9b5c8;line-height:1.45;margin:8px 0}.drip-empty{color:#7f8ba0}
@media(min-width:620px){.drip-grid{grid-template-columns:repeat(3,minmax(0,1fr))}.drip-toolbar{grid-template-columns:1fr auto}.drip-slots{grid-template-columns:repeat(5,minmax(0,1fr))}}
@media(min-width:950px){.drip-grid{grid-template-columns:repeat(4,minmax(0,1fr))}.drip-art{aspect-ratio:1/1}}
@media(max-width:380px){.drip-card{padding:5px;gap:5px}.drip-art{width:calc(100% + 10px);margin:-5px -5px 4px}.drip-name{font-size:11px}.drip-action{min-height:40px}}
@media(prefers-reduced-motion:reduce){.drip-card,.drip-cat,.drip-action{transition:none!important}}
`;
document.head.appendChild(style);

const nav=document.querySelector('.quicknav');
const before=document.querySelector('#cases');
if(!nav||!before||typeof state==='undefined')return;
const tab=document.createElement('button');
tab.type='button';tab.className='navtab';tab.dataset.pageTarget='drip';tab.innerHTML='<span class="nav-icon">🧢</span><span>Drip-магазин</span>';
nav.insertBefore(tab,nav.querySelector('.nav-note'));
tab.addEventListener('click',()=>activatePage('drip',true));

const panel=document.createElement('section');
panel.className='panel page drip-panel';panel.id='drip';panel.dataset.pagePanel='drip';
panel.innerHTML='<div class="drip-hero"><h2>🧢 DRIP SHOP</h2><p>40 предметов streetwear. Выбирай стиль, покупай и надевай вещи — они увеличивают доход.</p></div><div class="drip-stats"><div class="drip-stat"><small>💰 Баланс</small><b id="dripMoney">0 $</b></div><div class="drip-stat"><small>⚡ Доход одежды</small><b id="dripIncome">+0 $/сек</b></div><div class="drip-stat"><small>👕 Надето</small><b id="dripCount">0 / 5</b></div></div><div class="drip-toolbar"><span class="drip-countdown" id="dripClock">Обновление через 20:00</span><button class="drip-refresh" id="dripReroll">🔄 Обновить за 5 000 000 $</button></div><div class="drip-cats" id="dripCats"></div><div class="drip-grid" id="dripGrid"></div><div class="drip-section"><h3>🧥 Гардероб</h3><div class="drip-slots" id="dripSlots"></div><p class="drip-hint">Покупка сама по себе дохода не даёт. Надевай по одной вещи каждой категории — доход начнёт начисляться. Нажми на слот, чтобы снять вещь.</p><div class="drip-grid" id="dripOwned"></div></div>';
before.parentNode.insertBefore(panel,before);

function refresh(){
  const pool=items.slice();const out=[];
  while(out.length<STOCK_SIZE&&pool.length){
    const total=pool.reduce((sum,x)=>sum+(weights[x.r]||1),0);
    let roll=Math.random()*total;let chosen=pool[0];
    for(const x of pool){roll-=weights[x.r]||1;if(roll<=0){chosen=x;break;}}
    out.push(chosen.id);pool.splice(pool.indexOf(chosen),1);
  }
  data.stock=out;data.next=Date.now()+REFRESH_MS;saveShop();
}
function cardPhoto(x){
  return '<div class="drip-art"><img src="'+photo(x)+'" alt="'+x.name+'" loading="lazy" decoding="async" fetchpriority="low"></div>';
}
function renderShop(){
  if(!data.next||Date.now()>=data.next)refresh();
  const money=Number(state.money)||0;
  document.getElementById('dripMoney').textContent=fmt(money)+' $';
  document.getElementById('dripIncome').textContent='+'+fmt(clothingIncome())+' $/сек';
  document.getElementById('dripCount').textContent=Object.values(data.worn).filter(id=>get(id)).length+' / 5';
  document.getElementById('dripReroll').disabled=money<REROLL;
  document.getElementById('dripCats').innerHTML=cats.map(c=>'<button class="drip-cat '+(cat===c[0]?'active':'')+'" data-cat="'+c[0]+'">'+c[1]+'</button>').join('');
  document.getElementById('dripGrid').innerHTML=data.stock.map(get).filter(x=>x&&(cat==='all'||x.cat===cat)).map(x=>{
    const owned=data.owned.includes(x.id);
    return '<article class="drip-card">'+cardPhoto(x)+'<span class="drip-rarity '+x.r+'">'+rarity[x.r]+'</span><div class="drip-name">'+x.name+'</div><div class="drip-meta">+'+fmt(x.i)+' $/сек при надевании</div><div class="drip-meta">Цена: '+fmt(x.p)+' $</div><button class="drip-action" data-buy="'+x.id+'" '+(owned||money<x.p?'disabled':'')+'>'+(owned?'✓ Куплено':'Купить')+'</button></article>';
  }).join('')||'<p class="muted">В этой категории пока нет вещей в продаже.</p>';
  document.getElementById('dripSlots').innerHTML=cats.slice(1).map(c=>{
    const x=get(data.worn[c[0]]);
    return '<div class="drip-slot" data-slot="'+c[0]+'"><b>'+c[1]+'</b><span>'+(x?'✓ '+x.name:'<i class="drip-empty">Пусто · нажми, чтобы снять</i>')+'</span></div>';
  }).join('');
  document.getElementById('dripOwned').innerHTML=data.owned.map(get).filter(Boolean).map(x=>{
    return '<article class="drip-card">'+cardPhoto(x)+'<span class="drip-rarity '+x.r+'">'+rarity[x.r]+'</span><div class="drip-name">'+x.name+'</div><div class="drip-meta">+'+fmt(x.i)+' $/сек при надевании</div><button class="drip-action" data-wear="'+x.id+'" '+(data.worn[x.cat]===x.id?'disabled':'')+'>'+(data.worn[x.cat]===x.id?'✓ Надето':'Надеть')+'</button></article>';
  }).join('')||'<p class="muted">Гардероб пока пуст — купи первую вещь.</p>';
  tick();
}
function tick(){
  const left=Math.max(0,data.next-Date.now());
  const el=document.getElementById('dripClock');
  if(el)el.textContent='Обновление через '+String(Math.floor(left/60000)).padStart(2,'0')+':'+String(Math.floor(left/1000)%60).padStart(2,'0');
}
function update(){
  if(typeof renderHud==='function')renderHud();
  const m=document.getElementById('dripMoney');
  if(m){m.textContent=fmt(Number(state.money)||0)+' $';document.getElementById('dripIncome').textContent='+'+fmt(clothingIncome())+' $/сек';}
}

document.getElementById('dripReroll').addEventListener('click',()=>{
  if((Number(state.money)||0)<REROLL)return;
  state.money-=REROLL;refresh();renderShop();update();saveShop();
});
document.getElementById('dripCats').addEventListener('click',e=>{
  const b=e.target.closest('[data-cat]');if(b){cat=b.dataset.cat;renderShop();}
});
document.getElementById('dripGrid').addEventListener('click',e=>{
  const b=e.target.closest('[data-buy]');if(!b)return;
  const x=get(b.dataset.buy);if(!x||data.owned.includes(x.id)||(Number(state.money)||0)<x.p)return;
  state.money-=x.p;data.owned.push(x.id);renderShop();update();saveShop();
});
document.getElementById('dripOwned').addEventListener('click',e=>{
  const b=e.target.closest('[data-wear]');if(!b)return;
  const x=get(b.dataset.wear);if(!x||!data.owned.includes(x.id))return;
  data.worn[x.cat]=x.id;renderShop();update();saveShop();
});
document.getElementById('dripSlots').addEventListener('click',e=>{
  const b=e.target.closest('[data-slot]');if(!b)return;
  delete data.worn[b.dataset.slot];renderShop();update();saveShop();
});

const baseIncome=income;income=function(){return baseIncome()+clothingIncome();};
const baseRender=render;render=function(){baseRender();if(document.getElementById('drip')?.classList.contains('active'))renderShop();};
const baseActivate=activatePage;activatePage=function(id,hash=true){
  if(id!=='drip')return baseActivate(id,hash);
  document.querySelectorAll('[data-page-panel]').forEach(p=>p.classList.toggle('active',p.dataset.pagePanel==='drip'));
  document.querySelectorAll('[data-page-target]').forEach(b=>{const a=b.dataset.pageTarget==='drip';b.classList.toggle('active',a);if(a)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');});
  if(hash&&location.hash!=='#drip'){try{history.replaceState(null,'','#drip');}catch(e){}}
  window.scrollTo({top:0,behavior:'auto'});renderShop();
};
if(!data.next||Date.now()>=data.next)refresh();
renderShop();
setInterval(()=>{tick();if(data.next&&Date.now()>=data.next)renderShop();},1000);
window.addEventListener('pagehide',saveShop);
})();
