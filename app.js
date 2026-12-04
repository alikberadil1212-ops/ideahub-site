const products = [
  {id:1,title:'Подписка на локальные боксы',category:'online',categoryLabel:'Онлайн-бизнес',badge:'ХИТ ПРОДАЖ',price:2490,oldPrice:3490,tag:'Подписочная модель',short:'Ежемесячные наборы товаров от локальных производителей.',description:'Сервис, который собирает лучшие товары небольших локальных брендов в тематические коробки и доставляет их по подписке. Покупатель открывает для себя новое, а производитель получает постоянный канал продаж.',symbol:'BOX',art:1,bg:'#d9f36a',color:'#171916',popularity:98,isNew:false,features:['Концепция и позиционирование','Портрет целевой аудитории','Модель подписки и варианты тарифов','План запуска на первые 30 дней']},
  {id:2,title:'Студия коротких видео',category:'services',categoryLabel:'Услуги',badge:'БЫСТРЫЙ СТАРТ',price:1890,tag:'Креативная студия',short:'Контент под ключ для экспертов и небольших брендов.',description:'Компактная контент-студия, которая помогает предпринимателям регулярно выпускать короткие вертикальные видео. Можно начать самостоятельно и постепенно собрать команду монтажёров и креаторов.',symbol:'reel',art:2,bg:'#f4c4a8',color:'#28201d',popularity:95,isNew:false,features:['Пакеты услуг и ценообразование','Сценарий общения с клиентом','Список необходимого оборудования','План поиска первых заказчиков']},
  {id:3,title:'Умный планировщик питания',category:'online',categoryLabel:'Онлайн-бизнес',badge:'ЦИФРОВОЙ ПРОДУКТ',price:3290,tag:'SaaS / приложение',short:'Персональные меню и список покупок в одном сервисе.',description:'Цифровой продукт для людей, которые хотят проще планировать повседневное питание. Пользователь выбирает предпочтения и бюджет, а сервис формирует меню и удобный список покупок.',symbol:'AI',art:3,bg:'#6472e9',color:'#fff',popularity:90,isNew:true,features:['Описание MVP и ключевых функций','Сегменты пользователей','Варианты монетизации','Гипотезы для тестирования спроса']},
  {id:4,title:'Бренд предметов для дома',category:'creative',categoryLabel:'Креатив',badge:'НОВИНКА',price:2790,tag:'Товарный бренд',short:'Небольшая линейка красивых и полезных вещей для дома.',description:'Авторский бренд небольших предметов для дома: от текстиля и керамики до органайзеров. Фокус — выразительный стиль, небольшие партии и продажи через визуальные площадки.',symbol:'HOME',art:4,bg:'#efc9df',color:'#39213b',popularity:88,isNew:true,features:['Идея бренда и визуальное направление','Стартовая линейка из 5 товаров','Каналы продаж и продвижения','Экономика первой партии']},
  {id:5,title:'Микро-агентство автоматизации',category:'services',categoryLabel:'Услуги',badge:'ВЫСОКИЙ СПРОС',price:3990,tag:'B2B-услуги',short:'Автоматизация рутины для малого бизнеса без сложной разработки.',description:'Небольшое агентство, которое настраивает простые автоматизации: заявки, уведомления, таблицы, CRM и отчёты. Можно специализироваться на одной нише и повторять готовые решения.',symbol:'FLOW',art:5,bg:'#e7e2cf',color:'#354fe5',popularity:93,isNew:false,features:['Выбор прибыльной ниши','Примеры типовых автоматизаций','Пакеты и стоимость работ','Скрипт аудита клиента']},
  {id:6,title:'Кофейная точка нового формата',category:'offline',categoryLabel:'Оффлайн',badge:'ПОНЯТНАЯ МОДЕЛЬ',price:4590,tag:'Локальный бизнес',short:'Компактная кофейная станция с авторским меню и айдентикой.',description:'Небольшая кофейная точка с понятным ассортиментом, быстрым обслуживанием и яркой визуальной концепцией. Подходит для проверки спроса в конкретной локации перед масштабированием.',symbol:'CO.',art:6,bg:'#c9d1ff',color:'#354fe5',popularity:86,isNew:false,features:['Концепция и формат точки','Базовое меню и допродажи','Чек-лист выбора локации','Стартовые статьи расходов']},
  {id:7,title:'Клуб городских впечатлений',category:'offline',categoryLabel:'Оффлайн',badge:'КОМЬЮНИТИ',price:2190,tag:'Сообщество',short:'Камерные события и встречи для тех, кто хочет открывать город.',description:'Клуб, который объединяет людей через небольшие городские события: прогулки, мастер-классы, закрытые встречи и тематические маршруты. Доход формируется из билетов и партнёрств.',symbol:'✳',art:7,bg:'#edc86c',color:'#25241e',popularity:82,isNew:false,features:['Форматы и календарь событий','Механика членства','Партнёрские интеграции','План первого мероприятия']},
  {id:8,title:'Набор шаблонов для фрилансера',category:'creative',categoryLabel:'Креатив',badge:'МОЖНО МАСШТАБИРОВАТЬ',price:990,tag:'Цифровой набор',short:'Готовые шаблоны для заявок, проектов и личных финансов.',description:'Цифровой продукт для самостоятельных специалистов: шаблоны брифов, коммерческих предложений, трекеров задач и финансов. Создаётся один раз и продаётся многократно.',symbol:'T.',art:8,bg:'#b9dfd3',color:'#173a34',popularity:80,isNew:true,features:['Состав цифрового набора','Структура продукта и форматы','Идеи упаковки и витрины','План запуска на маркетплейсах']}
];

const state = {category:'all',query:'',sort:'popular',favorites:new Set(JSON.parse(localStorage.getItem('ideya_favorites')||'[]')),cart:JSON.parse(localStorage.getItem('ideya_cart')||'[]')};
const $ = (s,root=document)=>root.querySelector(s);
const $$ = (s,root=document)=>[...root.querySelectorAll(s)];
const grid=$('#productGrid'), empty=$('#emptyState'), modal=$('#modalBackdrop'), modalContent=$('#modalContent');
const rub = n => new Intl.NumberFormat('ru-RU').format(n)+' ₽';
const artMarkup = p => `<div class="product-art" style="--art-bg:${p.bg};color:${p.color}"><span class="art-label">ИДЕЯ / ${String(p.id).padStart(2,'0')}</span><span class="art-index">2026</span><span class="visual-shape visual-${p.art}"></span><span class="art-visual">${p.symbol}</span></div>`;
function persist(){localStorage.setItem('ideya_favorites',JSON.stringify([...state.favorites]));localStorage.setItem('ideya_cart',JSON.stringify(state.cart));}
function renderProducts(){
  let list=products.filter(p=>(state.category==='all'||p.category===state.category)&&(`${p.title} ${p.short} ${p.categoryLabel} ${p.tag}`).toLowerCase().includes(state.query.toLowerCase()));
  if(state.sort==='price-low')list.sort((a,b)=>a.price-b.price);else if(state.sort==='price-high')list.sort((a,b)=>b.price-a.price);else if(state.sort==='new')list.sort((a,b)=>Number(b.isNew)-Number(a.isNew));else list.sort((a,b)=>b.popularity-a.popularity);
  grid.innerHTML=list.map((p,i)=>`<article class="product-card" data-id="${p.id}" style="animation-delay:${i*45}ms">${artMarkup(p)}<div class="product-topline"><span class="product-category">${p.categoryLabel}</span><span class="product-badge">${p.badge}</span></div><h3 class="product-title">${p.title}</h3><p class="product-short">${p.short}</p><div class="product-bottom"><div class="product-price">${rub(p.price)} ${p.oldPrice?`<small><s>${rub(p.oldPrice)}</s></small>`:''}</div><div class="product-actions"><button class="favorite-button ${state.favorites.has(p.id)?'is-favorite':''}" data-favorite="${p.id}" aria-label="${state.favorites.has(p.id)?'Убрать из избранного':'В избранное'}">${state.favorites.has(p.id)?'♥':'♡'}</button><button class="quick-add" data-add="${p.id}" aria-label="Добавить в корзину">+</button></div></div></article>`).join('');
  empty.hidden=list.length!==0;grid.hidden=list.length===0;$('#resultsCount').textContent=`Показано ${list.length} ${plural(list.length,['идея','идеи','идей'])}`;
}
function plural(n,forms){const x=n%100,y=n%10;return x>10&&x<20?forms[2]:y>1&&y<5?forms[1]:y===1?forms[0]:forms[2]}
function updateCounts(){ $('#favoriteCount').textContent=state.favorites.size;$('#cartCount').textContent=state.cart.reduce((s,x)=>s+x.qty,0);$('#drawerCount').textContent=`(${state.cart.reduce((s,x)=>s+x.qty,0)})`; }
function toggleFavorite(id){state.favorites.has(id)?state.favorites.delete(id):state.favorites.add(id);persist();renderProducts();updateCounts();toast(state.favorites.has(id)?'Добавлено в избранное':'Убрано из избранного')}
function addToCart(id){const item=state.cart.find(x=>x.id===id);if(item)item.qty++;else state.cart.push({id,qty:1});persist();updateCounts();renderCart();toast('Идея добавлена в корзину')}
function toast(message){const el=$('#toast');el.textContent=message;el.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove('show'),2100)}
function openProduct(id){const p=products.find(x=>x.id===id);if(!p)return;modalContent.innerHTML=`<div class="modal-layout"><div class="modal-art" style="--art-bg:${p.bg};color:${p.color}"><span class="visual-shape visual-${p.art}"></span><span class="art-visual">${p.symbol}</span></div><div class="modal-copy"><span class="product-category">${p.categoryLabel} / ${p.tag}</span><h2 id="modalTitle">${p.title}</h2><p>${p.description}</p><div class="modal-meta"><span>✳ Готовая концепция</span><span>↗ Материалы для старта</span></div><h4>ЧТО ВНУТРИ</h4><ul>${p.features.map(f=>`<li>${f}</li>`).join('')}</ul><div class="modal-purchase"><strong>${rub(p.price)}</strong><button class="button button-primary" data-modal-add="${p.id}">В корзину <span>↗</span></button></div></div></div>`;modal.hidden=false;document.body.style.overflow='hidden';$('#closeModal').focus();}
function closeProduct(){modal.hidden=true;document.body.style.overflow=''}
function openCart(){ $('#cartDrawer').classList.add('open');$('#drawerScrim').classList.add('visible');$('#cartDrawer').setAttribute('aria-hidden','false');renderCart(); }
function closeCart(){ $('#cartDrawer').classList.remove('open');$('#drawerScrim').classList.remove('visible');$('#cartDrawer').setAttribute('aria-hidden','true'); }
function renderCart(){const items=$('#cartItems');if(!state.cart.length){items.innerHTML='<div class="cart-empty"><span>＋</span><h3>Корзина пока пуста</h3><p>Добавь идею, которая тебе понравилась, и она появится здесь.</p></div>';$('#cartFooter').hidden=true;return}$('#cartFooter').hidden=false;items.innerHTML=state.cart.map(x=>{const p=products.find(y=>y.id===x.id);return `<div class="cart-row"><div class="cart-thumb" style="--art-bg:${p.bg};color:${p.color}">${p.symbol}</div><div><h4>${p.title}</h4><p>${x.qty} × ${rub(p.price)}</p><button class="remove-item" data-remove="${p.id}">Удалить</button></div><strong>${rub(p.price*x.qty)}</strong></div>`}).join('');$('#cartTotal').textContent=rub(state.cart.reduce((sum,x)=>sum+products.find(p=>p.id===x.id).price*x.qty,0));}

document.addEventListener('click',e=>{
  const fav=e.target.closest('[data-favorite]');if(fav){e.stopPropagation();toggleFavorite(Number(fav.dataset.favorite));return}
  const add=e.target.closest('[data-add]');if(add){e.stopPropagation();addToCart(Number(add.dataset.add));return}
  const modalAdd=e.target.closest('[data-modal-add]');if(modalAdd){addToCart(Number(modalAdd.dataset.modalAdd));closeProduct();openCart();return}
  const remove=e.target.closest('[data-remove]');if(remove){state.cart=state.cart.filter(x=>x.id!==Number(remove.dataset.remove));persist();updateCounts();renderCart();return}
  const card=e.target.closest('.product-card');if(card)openProduct(Number(card.dataset.id));
});
$('#filterTabs').addEventListener('click',e=>{const b=e.target.closest('[data-category]');if(!b)return;state.category=b.dataset.category;$$('.filter-tab').forEach(x=>x.classList.toggle('active',x===b));renderProducts()});
$('#searchInput').addEventListener('input',e=>{state.query=e.target.value;renderProducts()});$('#sortSelect').addEventListener('change',e=>{state.sort=e.target.value;renderProducts()});$('#resetFilters').addEventListener('click',()=>{state.category='all';state.query='';state.sort='popular';$('#searchInput').value='';$('#sortSelect').value='popular';$$('.filter-tab').forEach(x=>x.classList.toggle('active',x.dataset.category==='all'));renderProducts()});
$('#favoritesShortcut').addEventListener('click',()=>{state.category='all';state.query='';$('#searchInput').value='';$$('.filter-tab').forEach(x=>x.classList.toggle('active',x.dataset.category==='all'));renderProducts();const favs=products.filter(p=>state.favorites.has(p.id));if(!favs.length){toast('В избранном пока пусто');return}grid.innerHTML=favs.map(p=>`<article class="product-card" data-id="${p.id}">${artMarkup(p)}<div class="product-topline"><span class="product-category">${p.categoryLabel}</span><span class="product-badge">ИЗБРАННОЕ</span></div><h3 class="product-title">${p.title}</h3><p class="product-short">${p.short}</p><div class="product-bottom"><div class="product-price">${rub(p.price)}</div><div class="product-actions"><button class="favorite-button is-favorite" data-favorite="${p.id}">♥</button><button class="quick-add" data-add="${p.id}">+</button></div></div></article>`).join('');$('#resultsCount').textContent=`В избранном ${favs.length} ${plural(favs.length,['идея','идеи','идей'])}`;document.querySelector('#catalog').scrollIntoView({behavior:'smooth'})});
$('#openCart').addEventListener('click',openCart);$('#closeCart').addEventListener('click',closeCart);$('#drawerScrim').addEventListener('click',closeCart);$('#closeModal').addEventListener('click',closeProduct);modal.addEventListener('click',e=>{if(e.target===modal)closeProduct()});$('#checkoutButton').addEventListener('click',()=>toast('Демо-режим: подключите платёжную систему для приёма оплаты'));
$('#newsletterForm').addEventListener('submit',e=>{e.preventDefault();$('#newsletterMessage').textContent='Спасибо! Подписка в демо-режиме отмечена.';$('#emailInput').value='';toast('Спасибо за интерес к ИДЕЕ!')});
$('#menuToggle').addEventListener('click',()=>{$('.main-nav').classList.toggle('open')});$$('.main-nav a').forEach(a=>a.addEventListener('click',()=>$('.main-nav').classList.remove('open')));
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();$('#searchInput').focus()}if(e.key==='Escape'){closeProduct();closeCart()}});
renderProducts();updateCounts();


// IDEA atmosphere: cursor light, tiny sparks in open space, hero parallax and reveals.
(() => {
  const finePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ambient = document.getElementById('ambientLight');
  const sparkLayer = document.getElementById('pointerSparkLayer');

  if (finePointer && !reducedMotion && ambient && sparkLayer) {
    let pointerFrame = 0;
    let lastSparkAt = 0;
    let lastSparkX = 0;
    let lastSparkY = 0;

    const createSpark = (x, y) => {
      if (sparkLayer.childElementCount > 13) return;
      const spark = document.createElement('span');
      spark.className = 'pointer-spark';
      spark.textContent = Math.random() > .52 ? '✳' : '✦';
      spark.style.left = `${x}px`;
      spark.style.top = `${y}px`;
      spark.style.setProperty('--spark-dx', `${Math.round((Math.random() - .5) * 42)}px`);
      spark.style.setProperty('--spark-dy', `${Math.round(-12 - Math.random() * 32)}px`);
      spark.style.setProperty('--spark-size', `${8 + Math.round(Math.random() * 6)}px`);
      spark.style.setProperty('--spark-color', Math.random() > .58 ? '#354fe5' : '#9aaf36');
      sparkLayer.appendChild(spark);
      window.setTimeout(() => spark.remove(), 820);
    };

    document.addEventListener('pointermove', (event) => {
      if (pointerFrame) cancelAnimationFrame(pointerFrame);
      pointerFrame = requestAnimationFrame(() => {
        document.body.style.setProperty('--pointer-x', `${event.clientX}px`);
        document.body.style.setProperty('--pointer-y', `${event.clientY}px`);
      });

      const occupied = event.target.closest(
        'a, button, input, select, textarea, [role="button"], .product-card, .step-card, .art-main-card, .floating-note, .filter-tab, .search-box, .newsletter-form, .ticker, .main-nav, .header-actions, h1, h2, h3, p, .eyebrow, .brand, .hero-proof'
      );
      const overOpenSpace = !occupied;
      document.body.classList.toggle('is-over-empty', overOpenSpace);

      if (overOpenSpace) {
        const now = performance.now();
        const dx = event.clientX - lastSparkX;
        const dy = event.clientY - lastSparkY;
        if (now - lastSparkAt > 72 && (dx * dx + dy * dy) > 720) {
          createSpark(event.clientX, event.clientY);
          lastSparkAt = now;
          lastSparkX = event.clientX;
          lastSparkY = event.clientY;
        }
      }
    }, { passive: true });

    document.addEventListener('pointerleave', () => {
      document.body.classList.remove('is-over-empty');
    });

    // A restrained 3D response on the hero illustration.
    const heroArt = document.querySelector('.hero-art');
    if (heroArt) {
      heroArt.addEventListener('pointermove', (event) => {
        const rect = heroArt.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - .5;
        const y = (event.clientY - rect.top) / rect.height - .5;
        heroArt.style.setProperty('--hero-rotate-y', `${(x * 5).toFixed(2)}deg`);
        heroArt.style.setProperty('--hero-rotate-x', `${(-y * 4).toFixed(2)}deg`);
      }, { passive: true });
      heroArt.addEventListener('pointerleave', () => {
        heroArt.style.setProperty('--hero-rotate-y', '0deg');
        heroArt.style.setProperty('--hero-rotate-x', '0deg');
      });
    }

    // Gentle magnetic movement for primary calls to action.
    document.querySelectorAll('.button').forEach((button) => {
      button.addEventListener('pointermove', (event) => {
        const rect = button.getBoundingClientRect();
        const x = event.clientX - rect.left - rect.width / 2;
        const y = event.clientY - rect.top - rect.height / 2;
        button.style.setProperty('--mag-x', `${(x * .055).toFixed(2)}px`);
        button.style.setProperty('--mag-y', `${(y * .08).toFixed(2)}px`);
      }, { passive: true });
      button.addEventListener('pointerleave', () => {
        button.style.setProperty('--mag-x', '0px');
        button.style.setProperty('--mag-y', '0px');
      });
    });
  }

  // Reveal selected content as it enters the viewport.
  if (!reducedMotion && 'IntersectionObserver' in window) {
    const targets = document.querySelectorAll(
      '.section-heading, .step-card, .newsletter-copy, .newsletter-form, .manifesto-content, .manifesto-side, .catalog-bottom'
    );
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: .12, rootMargin: '0px 0px -28px 0px' });

    targets.forEach((element) => {
      element.classList.add('reveal-on-scroll');
      revealObserver.observe(element);
    });
  }
})();
