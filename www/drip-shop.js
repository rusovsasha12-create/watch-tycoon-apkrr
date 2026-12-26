(() => {
'use strict';
const KEY='wt-drip-shop-v1', HOUR=3600000, REROLL=5000000;
const cats=[['all','Все'],['jackets','Куртки'],['hoodies','Худи'],['shoes','Кроссовки'],['tees','Футболки'],['pants','Штаны']];
const items=[
{id:'j1',cat:'jackets',name:'Ape Camo Puffer',r:'rare',p:180000,i:60,c:['#65734a','#d2c49b'],k:'jacket'},
{id:'j2',cat:'jackets',name:'Shadow Oversized',r:'epic',p:650000,i:150,c:['#202536','#a9afbf'],k:'jacket'},
{id:'j3',cat:'jackets',name:'Runway Puffer',r:'legendary',p:2200000,i:400,c:['#d4c6a2','#79664d'],k:'jacket'},
{id:'h1',cat:'hoodies',name:'Street Logo Hoodie',r:'uncommon',p:70000,i:25,c:['#9c7d52','#eee0bd'],k:'hoodie'},
{id:'h2',cat:'hoodies',name:'Box Graphic Hoodie',r:'rare',p:190000,i:60,c:['#a9283b','#f2e5d7'],k:'hoodie'},
{id:'h3',cat:'hoodies',name:'Midnight Archive',r:'mythic',p:6000000,i:1000,c:['#29233f','#c4a4ff'],k:'hoodie'},
{id:'s1',cat:'shoes',name:'Retro Court',r:'common',p:25000,i:10,c:['#e8e5dc','#252a36'],k:'shoe'},
{id:'s2',cat:'shoes',name:'Triple Street Runner',r:'epic',p:700000,i:150,c:['#20242c','#e9e9ee'],k:'shoe'},
{id:'s3',cat:'shoes',name:'Chrome Future',r:'secret',p:15000000,i:3000,c:['#9aa7b8','#f4f6ff'],k:'shoe'},
{id:'t1',cat:'tees',name:'Essential Logo Tee',r:'common',p:20000,i:10,c:['#e8e6df','#343c4b'],k:'tee'},
{id:'t2',cat:'tees',name:'Camo Graphic Tee',r:'uncommon',p:85000,i:25,c:['#64704a','#d2c49a'],k:'tee'},
{id:'t3',cat:'tees',name:'Runway Print Tee',r:'legendary',p:1800000,i:400,c:['#ece8df','#2b2838'],k:'tee'},
{id:'p1',cat:'pants',name:'Wide Cargo Pants',r:'rare',p:170000,i:60,c:['#74745e','#c7bfa5'],k:'pants'},
{id:'p2',cat:'pants',name:'Baggy Denim',r:'epic',p:600000,i:150,c:['#34547b','#a9c5e0'],k:'pants'},
{id:'p3',cat:'pants',name:'Designer Track Pants',r:'mythic',p:5500000,i:1000,c:['#191c27','#d6b7ff'],k:'pants'}];
const rarity={common:'Обычная',uncommon:'Необычная',rare:'Редкая',epic:'Эпическая',legendary:'Легендарная',mythic:'Мифическая',secret:'Секретная'};
const weights={common:30,uncommon:25,rare:20,epic:13,legendary:7,mythic:3,secret:1};
const get=id=>items.find(x=>x.id===id), fmt=n=>Math.floor(n).toLocaleString('ru-RU');
let cat='all', data={owned:[],worn:{},stock:[],next:0};
try { const d=JSON.parse(localStorage.getItem(KEY)||'null'); if(d){data.owned=Array.isArray(d.owned)?d.owned.filter(id=>get(id)):[];data.worn=d.worn||{};data.stock=Array.isArray(d.stock)?d.stock.filter(id=>get(id)):[];data.next=Number(d.next)||0;} } catch(e){}
function saveShop(){try{localStorage.setItem(KEY,JSON.stringify(data));}catch(e){} if(typeof save==='function')save();}
function clothingIncome(){return items.reduce((s,x)=>s+(data.worn[x.cat]===x.id?x.i:0),0);}
function art(x){
const a=x.c[0],b=x.c[1];let p='';
if(x.k==='hoodie')p='<path d="M37 43Q25 44 19 56L8 89L23 96L31 78L29 126H91L89 78L97 96L112 89L101 56Q95 44 83 43L72 53H48Z" fill="'+a+'" stroke="'+b+'" stroke-width="3"/><path d="M42 43Q60 12 78 43L72 58H48Z" fill="'+b+'"/><rect x="43" y="91" width="34" height="19" rx="5" fill="'+b+'"/>';
else if(x.k==='tee')p='<path d="M40 31L25 39L8 57L22 75L34 65L32 125H88L86 65L98 75L112 57L95 39L80 31Q60 45 40 31Z" fill="'+a+'" stroke="'+b+'" stroke-width="3"/><text x="60" y="83" fill="'+b+'" font-size="12" font-weight="900" text-anchor="middle">DRIP</text>';
else if(x.k==='pants')p='<path d="M30 22H90L96 126H67L60 66L53 126H24Z" fill="'+a+'" stroke="'+b+'" stroke-width="3"/><path d="M30 45H48M72 45H90M27 72H48M72 72H93" stroke="'+b+'" stroke-width="4"/>';
else if(x.k==='shoe')p='<path d="M18 82Q34 82 43 58L56 42Q64 63 81 70L105 79Q116 84 112 102H12Q4 96 18 82Z" fill="'+a+'" stroke="'+b+'" stroke-width="4"/><path d="M12 102H112L108 112H18Z" fill="'+b+'"/>';
else p='<path d="M34 22H86L98 45L90 126H66L60 69L54 126H30L22 45Z" fill="'+a+'" stroke="'+b+'" stroke-width="3"/><path d="M34 22Q60 35 86 22M30 48H90" stroke="'+b+'" stroke-width="4"/>';
return '<svg viewBox="0 0 120 145" aria-label="'+x.name+'"><ellipse cx="60" cy="132" rx="42" ry="5" fill="#000" opacity=".3"/>'+p+'</svg>';
}
function refresh(){
let pool=items.slice(),out=[];
while(out.length<8&&pool.length){let total=pool.reduce((s,x)=>s+weights[x.r],0),v=Math.random()*total,chosen=pool[0];for(const x of pool){v-=weights[x.r];if(v<=0){chosen=x;break;}}out.push(chosen.id);pool.splice(pool.indexOf(chosen),1);}
data.stock=out;data.next=Date.now()+HOUR;saveShop();
}
const style=document.createElement('style');
style.textContent='.drip-panel{padding:12px}.drip-hero{background:linear-gradient(125deg,#181b2b,#25213b 55%,#111827);border:1px solid #554b76;border-radius:16px;padding:17px;margin-bottom:12px}.drip-hero h2{margin:0 0 5px;font-size:22px}.drip-hero p{margin:0;color:#c2bfd3;font-size:13px}.drip-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;margin:12px 0}.drip-stat{background:#121e30;border:1px solid #34445f;border-radius:11px;padding:8px;min-width:0}.drip-stat small{display:block;color:#a9b5c8;font-size:10px}.drip-stat b{display:block;font-size:13px;margin-top:3px;overflow-wrap:anywhere}.drip-toolbar{display:grid;gap:7px;margin:10px 0}.drip-countdown{text-align:center;color:#a9b5c8;font-size:12px}.drip-refresh,.drip-action{min-height:43px;background:#e8c66d;color:#17130a;border:0;border-radius:9px;padding:9px;font-weight:900;cursor:pointer}.drip-refresh:disabled,.drip-action:disabled{opacity:.45}.drip-cats{display:flex;gap:7px;overflow-x:auto;padding:3px 1px 10px;-webkit-overflow-scrolling:touch}.drip-cat{white-space:nowrap;min-height:40px;padding:8px 13px;border:1px solid #34445f;border-radius:999px;background:#172235;color:#dce4ef;font-weight:800}.drip-cat.active{background:#e8c66d;color:#17130a}.drip-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.drip-card{background:linear-gradient(160deg,#1b2638,#111a29);border:1px solid #3b4960;border-radius:12px;padding:8px;min-width:0;display:flex;flex-direction:column;gap:6px}.drip-art{height:125px;border-radius:9px;background:radial-gradient(circle at 50% 35%,#35445b,#101725 75%);display:flex;align-items:center;justify-content:center;border:1px solid #64748b55;overflow:hidden}.drip-art svg{width:100%;height:100%;max-width:155px}.drip-rarity{font-size:9px;font-weight:1000;text-transform:uppercase}.drip-rarity.common{color:#a7aebc}.drip-rarity.uncommon{color:#54c993}.drip-rarity.rare{color:#65aaff}.drip-rarity.epic{color:#c48bff}.drip-rarity.legendary{color:#f4c25e}.drip-rarity.mythic{color:#ff718f}.drip-rarity.secret{color:#ff5de0}.drip-name{font-size:12px;font-weight:900;line-height:1.25;min-height:30px;overflow-wrap:anywhere}.drip-meta{font-size:10px;color:#c1cada}.drip-action:disabled{background:#263b35;color:#8ce2b1}.drip-section{margin-top:19px}.drip-section h3{margin:0 0 9px}.drip-slots{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}.drip-slot{background:#141f30;border:1px solid #34445f;border-radius:10px;padding:9px;min-width:0}.drip-slot b{display:block;font-size:11px}.drip-slot span{display:block;font-size:10px;color:#c6d0df;margin-top:4px;overflow-wrap:anywhere}.drip-hint{font-size:11px;color:#a9b5c8;line-height:1.45;margin:8px 0}.drip-empty{color:#7f8ba0}@media(min-width:620px){.drip-grid{grid-template-columns:repeat(3,minmax(0,1fr))}.drip-art{height:155px}.drip-toolbar{grid-template-columns:1fr auto}.drip-slots{grid-template-columns:repeat(5,minmax(0,1fr))}}@media(min-width:950px){.drip-grid{grid-template-columns:repeat(4,minmax(0,1fr))}}@media(max-width:380px){.drip-art{height:110px}.drip-card{padding:6px}}';
document.head.appendChild(style);
const nav=document.querySelector('.quicknav'), before=document.querySelector('#cases');
if(!nav||!before||typeof state==='undefined')return;
const tab=document.createElement('button');tab.type='button';tab.className='navtab';tab.dataset.pageTarget='drip';tab.innerHTML='<span class="nav-icon">🧢</span><span>Drip-магазин</span>';nav.insertBefore(tab,nav.querySelector('.nav-note'));
tab.addEventListener('click',()=>activatePage('drip',true));
const panel=document.createElement('section');panel.className='panel page drip-panel';panel.id='drip';panel.dataset.pagePanel='drip';
panel.innerHTML='<div class="drip-hero"><h2>🧢 DRIP STORE</h2><p>Streetwear в духе BAPE и runway style. Доход дают только вещи, которые надеты в гардероб.</p></div><div class="drip-stats"><div class="drip-stat"><small>💰 Баланс</small><b id="dripMoney">0 $</b></div><div class="drip-stat"><small>⚡ Доход одежды</small><b id="dripIncome">+0 $/сек</b></div><div class="drip-stat"><small>👕 Надето</small><b id="dripCount">0 / 5</b></div></div><div class="drip-toolbar"><span class="drip-countdown" id="dripClock">Обновление через 60:00</span><button class="drip-refresh" id="dripReroll">🔄 Обновить за 5 000 000 $</button></div><div class="drip-cats" id="dripCats"></div><div class="drip-grid" id="dripGrid"></div><div class="drip-section"><h3>🧥 Гардероб</h3><div class="drip-slots" id="dripSlots"></div><p class="drip-hint">Покупка сама по себе дохода не даёт. Надевай по одной вещи каждой категории — доход начнёт начисляться. Нажми на слот, чтобы снять вещь.</p><div class="drip-grid" id="dripOwned"></div></div>';
before.parentNode.insertBefore(panel,before);
function renderShop(){
 if(!data.next||Date.now()>=data.next)refresh();
 const money=Number(state.money)||0;
 document.getElementById('dripMoney').textContent=fmt(money)+' $';
 document.getElementById('dripIncome').textContent='+'+fmt(clothingIncome())+' $/сек';
 document.getElementById('dripCount').textContent=Object.values(data.worn).filter(id=>get(id)).length+' / 5';
 document.getElementById('dripReroll').disabled=money<REROLL;
 document.getElementById('dripCats').innerHTML=cats.map(c=>'<button class="drip-cat '+(cat===c[0]?'active':'')+'" data-cat="'+c[0]+'">'+c[1]+'</button>').join('');
 document.getElementById('dripGrid').innerHTML=data.stock.map(get).filter(x=>x&&(cat==='all'||x.cat===cat)).map(x=>{const owned=data.owned.includes(x.id);return '<article class="drip-card"><div class="drip-art">'+art(x)+'</div><span class="drip-rarity '+x.r+'">'+rarity[x.r]+'</span><div class="drip-name">'+x.name+'</div><div class="drip-meta">+'+fmt(x.i)+' $/сек при надевании</div><div class="drip-meta">Цена: '+fmt(x.p)+' $</div><button class="drip-action" data-buy="'+x.id+'" '+(owned||money<x.p?'disabled':'')+'>'+(owned?'✓ Куплено':'Купить')+'</button></article>';}).join('')||'<p class="muted">В этой категории пока нет вещей в продаже.</p>';
 document.getElementById('dripSlots').innerHTML=cats.slice(1).map(c=>{const x=get(data.worn[c[0]]);return '<div class="drip-slot" data-slot="'+c[0]+'"><b>'+c[1]+'</b><span>'+(x?'✓ '+x.name:'<i class="drip-empty">Пусто · нажми, чтобы снять</i>')+'</span></div>';}).join('');
 document.getElementById('dripOwned').innerHTML=data.owned.map(get).filter(Boolean).map(x=>'<article class="drip-card"><div class="drip-art">'+art(x)+'</div><span class="drip-rarity '+x.r+'">'+rarity[x.r]+'</span><div class="drip-name">'+x.name+'</div><div class="drip-meta">+'+fmt(x.i)+' $/сек при надевании</div><button class="drip-action" data-wear="'+x.id+'" '+(data.worn[x.cat]===x.id?'disabled':'')+'>'+(data.worn[x.cat]===x.id?'✓ Надето':'Надеть')+'</button></article>').join('')||'<p class="muted">Гардероб пока пуст — купи первую вещь.</p>';
 tick();
}
function tick(){const left=Math.max(0,data.next-Date.now()),el=document.getElementById('dripClock');if(el)el.textContent='Обновление через '+String(Math.floor(left/60000)).padStart(2,'0')+':'+String(Math.floor(left/1000)%60).padStart(2,'0');}
function update(){if(typeof renderHud==='function')renderHud();const m=document.getElementById('dripMoney');if(m){m.textContent=fmt(Number(state.money)||0)+' $';document.getElementById('dripIncome').textContent='+'+fmt(clothingIncome())+' $/сек';}}
document.getElementById('dripReroll').addEventListener('click',()=>{if((Number(state.money)||0)<REROLL)return;state.money-=REROLL;refresh();renderShop();update();saveShop();});
document.getElementById('dripCats').addEventListener('click',e=>{const b=e.target.closest('[data-cat]');if(b){cat=b.dataset.cat;renderShop();}});
document.getElementById('dripGrid').addEventListener('click',e=>{const b=e.target.closest('[data-buy]');if(!b)return;const x=get(b.dataset.buy);if(!x||data.owned.includes(x.id)||(Number(state.money)||0)<x.p)return;state.money-=x.p;data.owned.push(x.id);renderShop();update();saveShop();});
document.getElementById('dripOwned').addEventListener('click',e=>{const b=e.target.closest('[data-wear]');if(!b)return;const x=get(b.dataset.wear);if(!x||!data.owned.includes(x.id))return;data.worn[x.cat]=x.id;renderShop();update();saveShop();});
document.getElementById('dripSlots').addEventListener('click',e=>{const b=e.target.closest('[data-slot]');if(!b)return;delete data.worn[b.dataset.slot];renderShop();update();saveShop();});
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