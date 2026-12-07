// ---- Редактируемые данные ----
const CONFIG={address:'Алматы, Казахстан',phone:'+7 (777) 555-51-75',phoneRaw:'77775555175',hours:'10:00–23:00',
instagram:'https://instagram.com/bunandco',instagramHandle:'@bunandco',deliveryTime:'30–60 минут',freeFrom:8000,deliveryFee:990};
const U=(id,w=900)=>`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;
const CATS=['Все блюда','Бургеры','Комбо','Закуски','Горячее','Салаты','Напитки','Десерты'];
const P=[
[1,'Classic Bun','Бургеры',2490,'Сочная говяжья котлета и чеддер на свежей булочке.','Говяжья котлета 150 г · Чеддер · Маринованные огурцы · Красный лук · Фирменный соус · Булочка бриошь','280 г','1568901346375-23c9450c58cd',1],
[2,'Double Smash','Бургеры',3290,'Две тонкие котлеты smash с хрустящей корочкой.','2 котлеты smash по 90 г · Двойной чеддер · Карамелизированный лук · Соус бекон-BBQ · Булочка бриошь','340 г','1550547660-d9450f859349',1],
[3,'Spicy Chicken','Бургеры',2690,'Хрустящая курица с острым соусом чили.','Куриное филе в панировке · Айсберг · Соус чили-майо · Халапеньо · Булочка бриошь','300 г','1606755962773-d324e0a13086',1],
[4,'Truffle Burger','Бургеры',3490,'Говядина, трюфельный соус и выдержанный сыр.','Говяжья котлета 180 г · Трюфельный майонез · Грюйер · Жареные грибы · Руккола · Булочка бриошь','320 г','1571091718767-18b5b1457add',1],
[5,'Veggie Burger','Бургеры',2390,'Котлета из нута и овощей, свежая зелень.','Котлета из нута · Авокадо · Томат · Салат · Йогуртовый соус · Булочка бриошь','290 г','1520072959219-c595dc870360'],
[6,'Комбо Classic','Комбо',3690,'Classic Bun, картофель фри и напиток.','Classic Bun · Картофель фри · Напиток 0,33 л на выбор','650 г','1594212699903-ec8a3eca50f5'],
[7,'Комбо Double','Комбо',4490,'Double Smash, фри и напиток.','Double Smash · Картофель фри · Напиток 0,33 л на выбор','710 г','1561758033-d89a9ad46330'],
[8,'Картофель фри','Закуски',990,'Золотистый, с морской солью.','Картофель · Морская соль · Растительное масло','150 г','1573080496219-bb080dd4f877'],
[9,'Луковые кольца','Закуски',1190,'Хрустящие кольца в пивном кляре.','Лук · Кляр · Соус ранч','140 г','1639024471283-03518883512d'],
[10,'Домашний лимонад','Напитки',890,'Лимон, мята и тростниковый сахар.','Лимон · Мята · Тростниковый сахар · Газированная вода','400 мл','1621263764928-df1444c5e859'],
[11,'Крафтовая кола','Напитки',690,'Холодная, в стеклянной бутылке.','Кола · Лёд','330 мл','1622483767028-3f66f32aef97'],
[12,'Чизкейк','Десерты',1490,'Нежный чизкейк с ягодным соусом.','Сливочный сыр · Песочная основа · Ягодный соус','130 г','1533134242443-d4fd215305ad'],
[13,'Шоколадный брауни','Десерты',1290,'Тёплый брауни с шариком мороженого.','Тёмный шоколад · Сливочное масло · Орехи пекан · Ванильное мороженое','140 г','1606313564200-e75d5e30476c'],
[14,'Пицца Маргарита','Горячее',3190,'Тонкое тесто, томатный соус и моцарелла.','Тесто на закваске · Томатный соус · Моцарелла · Свежий базилик · Оливковое масло','450 г','1574071318508-1cdbab80d002'],
[15,'Паста Карбонара','Горячее',2990,'Спагетти со сливочным соусом и хрустящим беконом.','Спагетти · Бекон · Желток · Пармезан · Чёрный перец · Сливки','320 г','1621996346565-e3dbc646d9a9|1551183053-bf91a1d81141|1473093295043-cdd812d0e601|1588013273468-315fd88ea34c'],
[16,'Крылья BBQ','Горячее',2790,'Куриные крылья в липкой глазури барбекю.','Куриные крылья · Соус BBQ · Кунжут · Зелёный лук · Соус ранч','300 г','1527477396000-e27163b481c2'],
[17,'Цезарь с курицей','Салаты',2490,'Романо, куриное филе, пармезан и сухарики.','Салат романо · Куриное филе гриль · Пармезан · Сухарики · Соус цезарь','260 г','1550304943-4f24f54ddde9'],
[18,'Наггетсы','Закуски',1690,'Хрустящие наггетсы с соусом на выбор.','Куриное филе · Панировка · Соус на выбор (сырный, BBQ, кисло-сладкий)','180 г','1562967914-608f82629710'],
[19,'Милкшейк ваниль','Напитки',1490,'Густой молочный коктейль со взбитыми сливками.','Молоко · Ванильное мороженое · Взбитые сливки','350 мл','1572490122747-3968b75cc699'],
[20,'Тирамису','Десерты',1590,'Классический итальянский десерт с маскарпоне.','Маскарпоне · Савоярди · Эспрессо · Какао','140 г','1571877227200-a0d98ea607e9']
].map(a=>({id:a[0],name:a[1],cat:a[2],price:a[3],short:a[4],ing:a[5],portion:a[6],image:U(a[7].split('|')[0]),alts:a[7].split('|').slice(1).map(x=>U(x)),pop:!!a[8]}));

// ---- Утилиты ----
const $=s=>document.querySelector(s),fmt=n=>n.toLocaleString('ru-RU').replace(/\u00a0/g,' ')+' ₸';
const FB="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><rect width="400" height="300" fill="#EFE7DA"/><text x="200" y="155" text-anchor="middle" font-family="serif" font-size="24" fill="#B5593C">BUN &amp; CO.</text></svg>');
const im=(src,alt='',cls='')=>{const pr=P.find(p=>p.image===src),al=pr&&pr.alts?pr.alts.join(','):'';return `<img src="${src}" alt="${alt}" class="${cls}" loading="lazy" data-alts="${al}" onerror="imgErr(this)">`};
function imgErr(el){const l=(el.dataset.alts||'').split(',').filter(Boolean);if(l.length){el.dataset.alts=l.slice(1).join(',');el.src=l[0]}else{el.onerror=null;el.src=FB}}
let cart={},cat='Все блюда';
const lock=()=>{const c=!$('#cart').hidden;document.body.classList.toggle('cartopen',c);document.body.classList.toggle('lock',!$('#modal').hidden||(c&&!wide())||$('#nav').classList.contains('open'))};

// ---- Статические данные ----
document.querySelectorAll('img[data-src]').forEach(i=>{i.src=U(i.dataset.src,i.dataset.w);i.onerror=()=>{i.onerror=null;i.src=FB}});
$('#d-time').textContent=CONFIG.deliveryTime;$('#d-free').textContent='от '+fmt(CONFIG.freeFrom);
$('#d-note').textContent=`Стоимость доставки до ${fmt(CONFIG.freeFrom)} — ${fmt(CONFIG.deliveryFee)}. Минимальной суммы заказа нет.`;
$('#c-addr').textContent=CONFIG.address;$('#c-hours').textContent=CONFIG.hours;$('#yr').textContent=new Date().getFullYear();
const ph=$('#c-phone');ph.textContent=CONFIG.phone;ph.href='tel:+'+CONFIG.phoneRaw;
const ig=$('#c-insta');ig.textContent=CONFIG.instagramHandle;ig.href=CONFIG.instagram;$('#c-wa').href='https://wa.me/'+CONFIG.phoneRaw;

// ---- Меню ----
$('#popular').innerHTML=P.filter(p=>p.pop).map(p=>`<button class="it" data-open="${p.id}"><div class="ov">${im(p.image,p.name)}</div><h3>${p.name}</h3><p>${fmt(p.price)}</p></button>`).join('');
function renderMenu(){
 $('#tabs').innerHTML=CATS.map(c=>`<button class="${c===cat?'on':''}" data-cat="${c}">${c}</button>`).join('');
 const g=$('#grid');g.style.animation='none';g.offsetHeight;g.style.animation='';
 g.innerHTML=P.filter(p=>cat==='Все блюда'||p.cat===cat).map(p=>`<article class="card" data-open="${p.id}"><div class="ov">${im(p.image,p.name)}</div><div class="row"><h3>${p.name}</h3></div><p>${p.short}</p><div class="cf"><div><b>${fmt(p.price)}</b><small>${p.portion}</small></div><button class="plus" data-quick="${p.id}" aria-label="Добавить ${p.name}">+</button></div></article>`).join('');
}
renderMenu();

// ---- Модальное окно ----
function openModal(id){
 const p=P.find(x=>x.id==id);let q=1;
 const draw=()=>{$('#modal-box').innerHTML=`<button class="x" data-close aria-label="Закрыть">✕</button>${im(p.image,p.name)}<div class="mb"><span class="eyebrow">${p.cat}</span><h3>${p.name}</h3><p style="opacity:.7">${p.short}</p><h4>Состав</h4><p style="font-size:14px;opacity:.8;margin-top:8px">${p.ing}</p><p style="font-size:14px;opacity:.6;margin-top:16px">Порция: ${p.portion}</p>
 <div class="buy"><span class="price">${fmt(p.price*q)}</span><div class="qty"><button data-m>−</button><span>${q}</span><button data-p>+</button></div></div><button class="btn dark" style="margin-top:16px" data-add>Добавить в корзину</button></div>`;
 const b=$('#modal-box');b.querySelector('[data-m]').onclick=()=>{q=Math.max(1,q-1);draw()};b.querySelector('[data-p]').onclick=()=>{q=Math.min(20,q+1);draw()};
 b.querySelector('[data-add]').onclick=()=>{$('#modal').hidden=true;lock();quickAdd(p.id,q)}};
 draw();$('#modal').hidden=false;lock();
}

// ---- Корзина ----
function update(){const n=Object.values(cart).reduce((a,b)=>a+b,0),s=P.reduce((a,p)=>a+(cart[p.id]||0)*p.price,0),b=$('#badge');b.textContent=n;b.hidden=!n;b.classList.remove('bump');b.offsetWidth;b.classList.add('bump');
 $('#fab').hidden=!n;$('#fab-n').textContent=n;$('#fab-s').textContent=fmt(s);if(!$('#cart').hidden)drawCart()}
let done=false,lastUrl='';
function drawCart(){const sc=($('.db')||{}).scrollTop||0;
 const items=P.filter(p=>cart[p.id]),sub=items.reduce((s,p)=>s+p.price*cart[p.id],0),fee=!sub||sub>=CONFIG.freeFrom?0:CONFIG.deliveryFee;
 const head=`<div class="dh"><h2>Корзина</h2><button class="ic" data-close aria-label="Закрыть">✕</button></div>`;
 if(done){$('#cart-box').innerHTML=head+`<div class="ok"><h3>Спасибо за заказ!</h3><p style="opacity:.7">Заказ отправлен в WhatsApp ресторана. Если чат не открылся, нажмите кнопку ниже и отправьте сообщение.</p><a class="btn wa" href="${lastUrl}" target="_blank" rel="noreferrer">Открыть WhatsApp</a><button class="btn line" data-close>Закрыть</button></div>`;return}
 if(!items.length){$('#cart-box').innerHTML=head+`<div class="ok"><h3>Корзина пуста</h3><p style="opacity:.7">Добавляйте блюда кнопкой «+» в меню.</p><a href="#menu" class="btn dark" data-close>Перейти в меню</a></div>`;return}
 const v=['name','phone','address'].reduce((o,k)=>(o[k]=($('#f-'+k)||{}).value||'',o),{});
 $('#cart-box').innerHTML=head+`<div class="db">${items.map(p=>`<div class="line-i">${im(p.image,p.name)}<div><p>${p.name}</p><small>${fmt(p.price)}</small></div><div class="qty"><button data-q="${p.id}" data-d="-1">−</button><span>${cart[p.id]}</span><button data-q="${p.id}" data-d="1">+</button></div><button class="ic" data-q="${p.id}" data-d="-99" aria-label="Удалить">✕</button></div>`).join('')}
 <div class="sum"><div><span>Сумма</span><span>${fmt(sub)}</span></div><div><span>Доставка</span><span>${fee?fmt(fee):'Бесплатно'}</span></div><div class="tot"><span>Итого</span><span>${fmt(sub+fee)}</span></div>${fee?`<p class="hint">Ещё ${fmt(CONFIG.freeFrom-sub)} до бесплатной доставки</p>`:''}</div>
 <form id="form" novalidate><label>Имя<input id="f-name" placeholder="Айдар" value="${v.name}"><span class="err"></span></label><label>Телефон<input id="f-phone" type="tel" placeholder="+7 700 000 00 00" value="${v.phone}"><span class="err"></span></label><label>Адрес доставки<input id="f-address" placeholder="Улица, дом, квартира" value="${v.address}"><span class="err"></span></label><button class="btn wa">Отправить в WhatsApp</button></form></div>`;
 $('.db').scrollTop=sc;$('#form').onsubmit=e=>{e.preventDefault();const r={name:[x=>x.trim().length>=2,'Введите имя'],phone:[x=>x.replace(/\D/g,'').length>=10,'Введите корректный телефон'],address:[x=>x.trim().length>=5,'Укажите адрес доставки']};let ok=true;
  for(const k in r){const i=$('#f-'+k),bad=!r[k][0](i.value);i.classList.toggle('bad',bad);i.nextElementSibling.textContent=bad?r[k][1]:'';if(bad)ok=false}
  if(ok){const nm=$('#f-name').value.trim(),tel=$('#f-phone').value.trim(),ad=$('#f-address').value.trim();
   const msg=`Здравствуйте! Хочу сделать заказ в BUN & CO.\n\n${items.map((p,i)=>`${i+1}. ${p.name} × ${cart[p.id]} = ${fmt(p.price*cart[p.id])}`).join('\n')}\n\nСумма: ${fmt(sub)}\nДоставка: ${fee?fmt(fee):'бесплатно'}\n*Итого: ${fmt(sub+fee)}*\n\nИмя: ${nm}\nТелефон: ${tel}\nАдрес: ${ad}`;
   lastUrl='https://wa.me/'+CONFIG.phoneRaw+'?text='+encodeURIComponent(msg);window.open(lastUrl,'_blank')||(location.href=lastUrl);cart={};done=true;update();drawCart()}};
}
function openCart(){done=false;const w=wide();$('#cart').hidden=false;$('#cart').classList.toggle('side',w);document.body.classList.toggle('side',w);drawCart();lock()}
function closeAll(){$('#modal').hidden=true;$('#cart').hidden=true;document.body.classList.remove('side');lock()}

// ---- События ----
document.addEventListener('click',e=>{const t=e.target;const rb=t.closest('.btn,.plus,.tabs button');if(rb)ripple(rb,e);
 const k=t.closest('[data-quick]');if(k)return quickAdd(+k.dataset.quick,1,k);
 const o=t.closest('[data-open]');if(o)return openModal(o.dataset.open);
 const c=t.closest('[data-cat]');if(c){cat=c.dataset.cat;return renderMenu()}
 if(t.closest('[data-cart]')){$('#nav').classList.remove('open');return openCart()}
 const q=t.closest('[data-q]');if(q){const id=q.dataset.q,n=(cart[id]||0)+ +q.dataset.d;n>0?cart[id]=Math.min(n,20):delete cart[id];return update()}
 if(t.closest('[data-close]')||t.classList.contains('ovl'))closeAll();
 if(t.closest('#nav a'))$('#nav').classList.remove('open'),lock()});
$('#burger').onclick=()=>{$('#nav').classList.toggle('open');lock()};
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeAll()});

function wide(){return matchMedia('(min-width:1200px)').matches}
function quickAdd(id,q=1,el){cart[id]=Math.min(20,(cart[id]||0)+q);update();
 if(el){el.classList.remove('pop');el.offsetWidth;el.classList.add('pop')}
 if(wide()){if($('#cart').hidden)openCart()}else toast('Добавлено: '+P.find(p=>p.id==id).name)}
function ripple(b,e){const r=b.getBoundingClientRect(),s=Math.max(r.width,r.height)*2,x=document.createElement('span');x.className='rip';x.style.cssText=`width:${s}px;height:${s}px;left:${e.clientX-r.left-s/2}px;top:${e.clientY-r.top-s/2}px`;b.appendChild(x);setTimeout(()=>x.remove(),600)}
function toast(t){const d=document.createElement('div');d.className='toast';d.textContent=t;document.body.appendChild(d);setTimeout(()=>d.remove(),2000)}
