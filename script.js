/**
 * translations.js
 * Simple i18n dictionary + engine for Malica Restaurant.
 * Elements are translated via [data-i18n="key.path"] (textContent)
 * and [data-i18n-placeholder="key.path"] (input placeholder).
 *
 * NOTE: These are working starter translations for the core interface.
 * Extend MALICA_I18N with more keys as content grows, and/or split
 * into translations/en.json, translations/ru.json, translations/uz.json
 * and fetch() them if the dictionary grows large.
 */
let malicaActiveCategory = 'All';
let malicaSearchTerm = '';
const MALICA_I18N = {
  en: {
    nav: { home:"Home", about:"About", menu:"Menu", gallery:"Gallery", reservation:"Reservation", delivery:"Delivery", reviews:"Reviews", contacts:"Contacts" },
    hero: {
      eyebrow:"Yunusabad District, Tashkent",
      title2:"RESTAURANT",
      subtitle:"National & European Cuisine",
      reserve:"Reserve Table", order:"Order Delivery", explore:"Explore Menu", scroll:"Scroll"
    },
    about: {
      eyebrow:"Our Story",
      title:"A table set with heritage and craft.",
      text:"Malica Restaurant brings together the warmth of national Uzbek cooking and the precision of European technique — served in a room designed for slow, memorable evenings.",
      card1title:"Cuisine", card1text:"National & European",
      card2title:"Working Hours", card2text:"Daily, 11:00 – 23:00",
      card3title:"Location", card3text:"Yunusabad District, opposite Malika Market, Tashkent",
      counter1:"Years of Craft", counter2:"Signature Dishes", counter3:"Guests Returning"
    },
    menu: { eyebrow:"The Menu", title:"Crafted dishes, honest prices.", search:"Search dishes...", empty:"No dishes match your search." },
    gallery: { eyebrow:"Atmosphere", title:"A room built for the evening." },
    reservation: { eyebrow:"Book a Table", title:"Reserve your evening.", text:"Tell us when you'd like to join us and we'll prepare your table.", callus:"Or call +998 88 020 66 66" },
    delivery: { eyebrow:"Delivered With Care", title:"Order to your door.", text:"Add dishes from the menu, then complete your delivery details below.", callus:"Or call +998 88 030 66 66", empty:"Your cart is empty — add dishes from the menu first." },
    form: {
      name:"Name", phone:"Phone", guests:"Guests", date:"Date", time:"Time", comment:"Comment",
      commentPlaceholder:"Any special requests?", address:"Address", apartment:"Apartment", floor:"Floor",
      entrance:"Entrance", payment:"Payment", cash:"Cash", card:"Card", online:"Online",
      confirmReservation:"Confirm Reservation", confirmOrder:"Place Order"
    },
    reviews: { eyebrow:"Guests Say", title:"Moments worth returning for." },
    cart: { title:"Your Order", empty:"Your cart is empty.", promo:"Promo code", apply:"Apply", subtotal:"Subtotal", delivery:"Delivery Fee", tax:"Tax (included)", total:"Total", checkout:"Checkout" },
    success: { title:"Thank you!", text:"We've received your request. Our team will contact you shortly.", close:"Close" },
    footer: { tagline:"National & European Cuisine", contacts:"Contacts", reservation:"Reservation", delivery:"Delivery", hours:"Working Hours", hoursValue:"Daily — 11:00 – 23:00", location:"Location", locationValue:"Yunusabad District, opposite Malika Market, Tashkent, Uzbekistan" }
  },

  ru: {
    nav: { home:"Главная", about:"О нас", menu:"Меню", gallery:"Галерея", reservation:"Бронь", delivery:"Доставка", reviews:"Отзывы", contacts:"Контакты" },
    hero: {
      eyebrow:"Юнусабадский район, Ташкент",
      title2:"РЕСТОРАН",
      subtitle:"Национальная и европейская кухня",
      reserve:"Забронировать стол", order:"Заказать доставку", explore:"Смотреть меню", scroll:"Прокрутите"
    },
    about: {
      eyebrow:"Наша история",
      title:"Стол, накрытый традицией и мастерством.",
      text:"Malica Restaurant объединяет тепло национальной узбекской кухни и точность европейской техники — в зале, созданном для неспешных, запоминающихся вечеров.",
      card1title:"Кухня", card1text:"Национальная и европейская",
      card2title:"Часы работы", card2text:"Ежедневно, 11:00 – 23:00",
      card3title:"Адрес", card3text:"Юнусабадский район, напротив рынка Малика, Ташкент",
      counter1:"Лет мастерства", counter2:"Фирменных блюд", counter3:"Гостей возвращаются"
    },
    menu: { eyebrow:"Меню", title:"Изысканные блюда, честные цены.", search:"Поиск блюд...", empty:"Блюда не найдены." },
    gallery: { eyebrow:"Атмосфера", title:"Зал, созданный для вечера." },
    reservation: { eyebrow:"Забронировать стол", title:"Забронируйте свой вечер.", text:"Сообщите, когда вы хотите прийти — мы подготовим ваш стол.", callus:"Или позвоните +998 88 020 66 66" },
    delivery: { eyebrow:"С заботой о доставке", title:"Закажите с доставкой на дом.", text:"Добавьте блюда из меню и заполните детали доставки ниже.", callus:"Или позвоните +998 88 030 66 66", empty:"Ваша корзина пуста — сначала добавьте блюда из меню." },
    form: {
      name:"Имя", phone:"Телефон", guests:"Гостей", date:"Дата", time:"Время", comment:"Комментарий",
      commentPlaceholder:"Особые пожелания?", address:"Адрес", apartment:"Квартира", floor:"Этаж",
      entrance:"Подъезд", payment:"Оплата", cash:"Наличные", card:"Карта", online:"Онлайн",
      confirmReservation:"Подтвердить бронь", confirmOrder:"Оформить заказ"
    },
    reviews: { eyebrow:"Отзывы гостей", title:"Моменты, ради которых хочется вернуться." },
    cart: { title:"Ваш заказ", empty:"Ваша корзина пуста.", promo:"Промокод", apply:"Применить", subtotal:"Подытог", delivery:"Доставка", tax:"Налог (включён)", total:"Итого", checkout:"Оформить" },
    success: { title:"Спасибо!", text:"Мы получили вашу заявку. Наша команда свяжется с вами в ближайшее время.", close:"Закрыть" },
    footer: { tagline:"Национальная и европейская кухня", contacts:"Контакты", reservation:"Бронирование", delivery:"Доставка", hours:"Часы работы", hoursValue:"Ежедневно — 11:00 – 23:00", location:"Адрес", locationValue:"Юнусабадский район, напротив рынка Малика, Ташкент, Узбекистан" }
  },

  uz: {
    nav: { home:"Bosh sahifa", about:"Biz haqimizda", menu:"Menyu", gallery:"Galereya", reservation:"Bron qilish", delivery:"Yetkazib berish", reviews:"Sharhlar", contacts:"Kontaktlar" },
    hero: {
      eyebrow:"Yunusobod tumani, Toshkent",
      title2:"RESTORAN",
      subtitle:"Milliy va Yevropa taomlari",
      reserve:"Stol band qilish", order:"Yetkazib berishga buyurtma", explore:"Menyuni ko'rish", scroll:"Pastga suring"
    },
    about: {
      eyebrow:"Bizning tariximiz",
      title:"Meros va mahorat bilan tayyorlangan dasturxon.",
      text:"Malica Restaurant milliy o'zbek taomlarining iliqligini Yevropa texnikasining aniqligi bilan birlashtiradi — sokin va unutilmas kechalar uchun yaratilgan zalda.",
      card1title:"Taomlar", card1text:"Milliy va Yevropa",
      card2title:"Ish vaqti", card2text:"Har kuni, 11:00 – 23:00",
      card3title:"Manzil", card3text:"Yunusobod tumani, Malika bozori qarshisida, Toshkent",
      counter1:"Yillik tajriba", counter2:"Maxsus taomlar", counter3:"Qaytib keluvchi mehmonlar"
    },
    menu: { eyebrow:"Menyu", title:"Mahorat bilan tayyorlangan taomlar, halol narxlar.", search:"Taom qidirish...", empty:"Hech qanday taom topilmadi." },
    gallery: { eyebrow:"Muhit", title:"Kechqurunlar uchun yaratilgan zal." },
    reservation: { eyebrow:"Stol band qilish", title:"Kechangizni band qiling.", text:"Qachon kelmoqchi ekaningizni ayting — stolingizni tayyorlaymiz.", callus:"Yoki qo'ng'iroq qiling +998 88 020 66 66" },
    delivery: { eyebrow:"G'amxo'rlik bilan yetkazamiz", title:"Eshigingizgacha yetkazib beramiz.", text:"Menyudan taomlarni qo'shing, so'ng quyida yetkazib berish ma'lumotlarini to'ldiring.", callus:"Yoki qo'ng'iroq qiling +998 88 030 66 66", empty:"Savatchangiz bo'sh — avval menyudan taom qo'shing." },
    form: {
      name:"Ism", phone:"Telefon", guests:"Mehmonlar soni", date:"Sana", time:"Vaqt", comment:"Izoh",
      commentPlaceholder:"Maxsus istaklar bormi?", address:"Manzil", apartment:"Xonadon", floor:"Qavat",
      entrance:"Podъezd", payment:"To'lov", cash:"Naqd", card:"Karta", online:"Onlayn",
      confirmReservation:"Bronni tasdiqlash", confirmOrder:"Buyurtma berish"
    },
    reviews: { eyebrow:"Mehmonlar fikri", title:"Qaytib kelishga arziydigan lahzalar." },
    cart: { title:"Buyurtmangiz", empty:"Savatchangiz bo'sh.", promo:"Promo kod", apply:"Qo'llash", subtotal:"Oraliq jami", delivery:"Yetkazib berish narxi", tax:"Soliq (kiritilgan)", total:"Jami", checkout:"Rasmiylashtirish" },
    success: { title:"Rahmat!", text:"So'rovingiz qabul qilindi. Jamoamiz tez orada siz bilan bog'lanadi.", close:"Yopish" },
    footer: { tagline:"Milliy va Yevropa taomlari", contacts:"Kontaktlar", reservation:"Bron qilish", delivery:"Yetkazib berish", hours:"Ish vaqti", hoursValue:"Har kuni — 11:00 – 23:00", location:"Manzil", locationValue:"Yunusobod tumani, Malika bozori qarshisida, Toshkent, O'zbekiston" }
  }
};

function malicaGetPath(obj, path){
  return path.split('.').reduce((o,k)=> (o && o[k] !== undefined) ? o[k] : null, obj);
}

function malicaApplyLanguage(lang){
  const dict = MALICA_I18N[lang] || MALICA_I18N.en;
  document.documentElement.setAttribute('lang', lang);
  localStorage.setItem('malica_lang', lang);

  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const key = el.getAttribute('data-i18n');
    const val = malicaGetPath(dict, key);
    if (val) el.textContent = val;
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el=>{
    const key = el.getAttribute('data-i18n-placeholder');
    const val = malicaGetPath(dict, key);
    if (val) el.setAttribute('placeholder', val);
  });

  document.querySelectorAll('.lang-btn').forEach(btn=>{
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  // Re-render dynamic content that isn't in the static DOM (menu, gallery, reviews, cart)
  if (window.malicaRenderMenu) window.malicaRenderMenu();
  if (window.malicaRenderReviews) window.malicaRenderReviews();
  if (window.malicaRenderCart) window.malicaRenderCart();
}

document.addEventListener('DOMContentLoaded', ()=>{
  const saved = localStorage.getItem('malica_lang') || 'en';
  malicaApplyLanguage(saved);

  document.getElementById('langSwitch')?.addEventListener('click', (e)=>{
    const btn = e.target.closest('.lang-btn');
    if (!btn) return;
    malicaApplyLanguage(btn.dataset.lang);
  });
});
/**
 * menu.js
 * ---------------------------------------------------------------------------
 * IMPORTANT: No menu photos were provided in this conversation, so the dishes
 * below are STARTER PLACEHOLDER DATA covering every category requested in
 * the brief — names and prices are illustrative, not the real Malica menu.
 *
 * TO GO LIVE: replace the `name` / `price` fields below with the real dish
 * names and prices from your menu, and swap `img` (currently null, which
 * renders a styled placeholder tile) for a real path like
 * "assets/images/menu/lagman.jpg" once you add photos to that folder.
 * The rest of the site (cart, search, filtering, i18n) works unchanged.
 * ---------------------------------------------------------------------------
 */

const MALICA_MENU = [
  // Breakfast
  { id:'br1', cat:'Breakfast', name:'Traditional Uzbek Breakfast', price:38000, img:null },
  { id:'br2', cat:'Breakfast', name:'Omelette with Vegetables', price:28000, img:null },
  { id:'br3', cat:'Breakfast', name:'Farm Cheese & Honey Plate', price:32000, img:null },

  // Meze
  { id:'mz1', cat:'Meze', name:'Meze Assortment', price:65000, img:null },
  { id:'mz2', cat:'Meze', name:'Hummus with Warm Bread', price:30000, img:null },
  { id:'mz3', cat:'Meze', name:'Baba Ganoush', price:32000, img:null },

  // Soups
  { id:'sp1', cat:'Soups', name:'Lagman Soup', price:34000, img:null },
  { id:'sp2', cat:'Soups', name:'Shurpa', price:36000, img:null },
  { id:'sp3', cat:'Soups', name:'Mastava', price:30000, img:null },
  { id:'sp4', cat:'Soups', name:'Mushroom Cream Soup', price:32000, img:null },

  // Fresh Dough
  { id:'fd1', cat:'Fresh Dough', name:'Handmade Manti', price:42000, img:null },
  { id:'fd2', cat:'Fresh Dough', name:'Chuchvara (Dumplings)', price:36000, img:null },
  { id:'fd3', cat:'Fresh Dough', name:'Khinkali', price:44000, img:null },

  // Salads
  { id:'sl1', cat:'Salads', name:'Achichuk Salad', price:24000, img:null },
  { id:'sl2', cat:'Salads', name:'Caesar with Chicken', price:42000, img:null },
  { id:'sl3', cat:'Salads', name:'Malica Signature Salad', price:48000, img:null },
  { id:'sl4', cat:'Salads', name:'Greek Salad', price:38000, img:null },

  // Appetizers
  { id:'ap1', cat:'Appetizers', name:'Cheese Plate', price:68000, img:null },
  { id:'ap2', cat:'Appetizers', name:'Beef Carpaccio', price:58000, img:null },
  { id:'ap3', cat:'Appetizers', name:'Bruschetta Trio', price:36000, img:null },

  // Hot Appetizers
  { id:'ha1', cat:'Hot Appetizers', name:'Julienne with Chicken & Mushroom', price:40000, img:null },
  { id:'ha2', cat:'Hot Appetizers', name:'Cheese Sticks', price:32000, img:null },
  { id:'ha3', cat:'Hot Appetizers', name:'Garlic Shrimp', price:56000, img:null },

  // Burger & Doner
  { id:'bd1', cat:'Burger & Doner', name:'Malica Signature Burger', price:45000, img:null },
  { id:'bd2', cat:'Burger & Doner', name:'Cheeseburger', price:42000, img:null },
  { id:'bd3', cat:'Burger & Doner', name:'Chicken Doner', price:34000, img:null },
  { id:'bd4', cat:'Burger & Doner', name:'Beef Doner', price:38000, img:null },

  // Tandoor
  { id:'td1', cat:'Tandoor', name:'Tandoor Somsa (Beef)', price:14000, img:null },
  { id:'td2', cat:'Tandoor', name:'Tandoor Somsa (Chicken)', price:13000, img:null },
  { id:'td3', cat:'Tandoor', name:'Tandoor Non', price:8000, img:null },

  // Side Dishes
  { id:'sd1', cat:'Side Dishes', name:'Steamed Rice', price:14000, img:null },
  { id:'sd2', cat:'Side Dishes', name:'French Fries', price:18000, img:null },
  { id:'sd3', cat:'Side Dishes', name:'Grilled Vegetables', price:24000, img:null },

  // Sauces
  { id:'sc1', cat:'Sauces', name:'Garlic Sauce', price:6000, img:null },
  { id:'sc2', cat:'Sauces', name:'Cheese Sauce', price:7000, img:null },
  { id:'sc3', cat:'Sauces', name:'Spicy Malica Sauce', price:7000, img:null },

  // Grill
  { id:'gr1', cat:'Grill', name:'Lamb Shashlik', price:58000, img:null },
  { id:'gr2', cat:'Grill', name:'Chicken Shashlik', price:44000, img:null },
  { id:'gr3', cat:'Grill', name:'Beef Ribs', price:78000, img:null },
  { id:'gr4', cat:'Grill', name:'Grilled Salmon', price:96000, img:null },

  // Large Company Meals
  { id:'lc1', cat:'Large Company Meals', name:'Plov for the Table (Osh)', price:190000, img:null },
  { id:'lc2', cat:'Large Company Meals', name:'Mixed Grill Platter', price:260000, img:null },
  { id:'lc3', cat:'Large Company Meals', name:'Malica Feast Platter', price:340000, img:null },

  // Desserts
  { id:'ds1', cat:'Desserts', name:'Napoleon Cake', price:28000, img:null },
  { id:'ds2', cat:'Desserts', name:'Chak-Chak', price:22000, img:null },
  { id:'ds3', cat:'Desserts', name:'Chocolate Fondant', price:32000, img:null },
  { id:'ds4', cat:'Desserts', name:'Malica Tiramisu', price:34000, img:null },

  // Coffee
  { id:'cf1', cat:'Coffee', name:'Espresso', price:14000, img:null },
  { id:'cf2', cat:'Coffee', name:'Cappuccino', price:20000, img:null },
  { id:'cf3', cat:'Coffee', name:'Flat White', price:22000, img:null },

  // Cold Coffee
  { id:'cc1', cat:'Cold Coffee', name:'Iced Latte', price:24000, img:null },
  { id:'cc2', cat:'Cold Coffee', name:'Cold Brew', price:26000, img:null },

  // Tea
  { id:'te1', cat:'Tea', name:'Green Tea (Pot)', price:14000, img:null },
  { id:'te2', cat:'Tea', name:'Black Tea (Pot)', price:14000, img:null },

  // Signature Tea
  { id:'st1', cat:'Signature Tea', name:'Malica Herbal Blend', price:22000, img:null },
  { id:'st2', cat:'Signature Tea', name:'Ginger & Citrus Tea', price:22000, img:null },

  // Milkshakes
  { id:'ms1', cat:'Milkshakes', name:'Vanilla Milkshake', price:28000, img:null },
  { id:'ms2', cat:'Milkshakes', name:'Chocolate Milkshake', price:28000, img:null },
  { id:'ms3', cat:'Milkshakes', name:'Strawberry Milkshake', price:28000, img:null },

  // Drinks
  { id:'dr1', cat:'Drinks', name:'Coca-Cola', price:12000, img:null },
  { id:'dr2', cat:'Drinks', name:'Sprite', price:12000, img:null },

  // Fresh Juices
  { id:'fj1', cat:'Fresh Juices', name:'Orange Fresh', price:24000, img:null },
  { id:'fj2', cat:'Fresh Juices', name:'Pomegranate Fresh', price:28000, img:null },

  // Water
  { id:'wt1', cat:'Water', name:'Still Water 0.5L', price:8000, img:null },
  { id:'wt2', cat:'Water', name:'Sparkling Water 0.5L', price:9000, img:null },

  // Lemonades
  { id:'lm1', cat:'Lemonades', name:'Classic Lemonade', price:20000, img:null },
  { id:'lm2', cat:'Lemonades', name:'Mint & Berry Lemonade', price:22000, img:null },
];

const MALICA_CATEGORIES = [...new Set(MALICA_MENU.map(d => d.cat))];

function malicaFormatPrice(n){
  return n.toLocaleString('en-US').replace(/,/g,' ') + ' UZS';
}
function malicaRenderCategories(){
  const wrap = document.getElementById('menuCategories');
  if (!wrap) return;
  const cats = ['All', ...MALICA_CATEGORIES];
  wrap.innerHTML = cats.map(c =>
    `<button class="menu-cat-btn ${c === malicaActiveCategory ? 'active' : ''}" data-cat="${c}">${c}</button>`
  ).join('');

  wrap.querySelectorAll('.menu-cat-btn').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      malicaActiveCategory = btn.dataset.cat;
      malicaRenderCategories();
      malicaRenderMenu();
    });
  });
}

function malicaRenderMenu(){
  const grid = document.getElementById('menuGrid');
  const empty = document.getElementById('menuEmpty');
  if (!grid) return;

  const term = malicaSearchTerm.trim().toLowerCase();
  const items = MALICA_MENU.filter(d=>{
    const matchesCat = malicaActiveCategory === 'All' || d.cat === malicaActiveCategory;
    const matchesTerm = !term || d.name.toLowerCase().includes(term) || d.cat.toLowerCase().includes(term);
    return matchesCat && matchesTerm;
  });

  grid.innerHTML = items.map(d => `
    <article class="menu-card" data-id="${d.id}">
      <div class="menu-card-img">${d.img ? `<img src="${d.img}" alt="${d.name}" loading="lazy">` : d.name.charAt(0)}</div>
      <div class="menu-card-body">
        <span class="menu-card-cat">${d.cat}</span>
        <h3 class="menu-card-name">${d.name}</h3>
        <div class="menu-card-foot">
          <span class="menu-card-price">${malicaFormatPrice(d.price)}</span>
          <button class="menu-add" data-add="${d.id}" aria-label="Add ${d.name} to cart">+</button>
        </div>
      </div>
    </article>
  `).join('');

  if (empty) empty.hidden = items.length !== 0;

  grid.querySelectorAll('[data-add]').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const dish = MALICA_MENU.find(d => d.id === btn.dataset.add);
      if (dish && window.malicaAddToCart) window.malicaAddToCart(dish);
      if (window.gsap){
        gsap.fromTo(btn, { scale:1 }, { scale:1.25, duration:.15, yoyo:true, repeat:1, ease:'power2.out' });
      }
    });
  });

  if (window.malicaRefreshReveal) window.malicaRefreshReveal();
}

window.malicaRenderMenu = malicaRenderMenu;

document.addEventListener('DOMContentLoaded', ()=>{
  malicaRenderCategories();
  malicaRenderMenu();

  const search = document.getElementById('menuSearch');
  search?.addEventListener('input', (e)=>{
    malicaSearchTerm = e.target.value;
    malicaRenderMenu();
  });
});
/**
 * cart.js — floating cart drawer: add/remove/qty, subtotal, delivery fee,
 * promo code, and persistence via localStorage.
 */

const MALICA_DELIVERY_FEE = 15000;
const MALICA_PROMO_CODES = { 'MALICA10': 0.10, 'WELCOME': 0.05 };

let malicaCart = JSON.parse(localStorage.getItem('malica_cart') || '[]');
let malicaPromo = JSON.parse(localStorage.getItem('malica_promo') || 'null');

function malicaSaveCart(){
  localStorage.setItem('malica_cart', JSON.stringify(malicaCart));
}

function malicaAddToCart(dish){
  const existing = malicaCart.find(i => i.id === dish.id);
  if (existing){ existing.qty += 1; }
  else { malicaCart.push({ id:dish.id, name:dish.name, price:dish.price, qty:1 }); }
  malicaSaveCart();
  malicaRenderCart();
  malicaOpenCart();
}
window.malicaAddToCart = malicaAddToCart;

function malicaChangeQty(id, delta){
  const item = malicaCart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) malicaCart = malicaCart.filter(i => i.id !== id);
  malicaSaveCart();
  malicaRenderCart();
}

function malicaRemoveItem(id){
  malicaCart = malicaCart.filter(i => i.id !== id);
  malicaSaveCart();
  malicaRenderCart();
}

function malicaCartTotals(){
  const subtotal = malicaCart.reduce((s,i)=> s + i.price * i.qty, 0);
  const discount = malicaPromo ? subtotal * malicaPromo.rate : 0;
  const deliveryFee = subtotal > 0 ? MALICA_DELIVERY_FEE : 0;
  const total = Math.max(subtotal - discount + deliveryFee, 0);
  return { subtotal, discount, deliveryFee, total };
}

function malicaRenderCart(){
  const itemsWrap = document.getElementById('cartItems');
  const countEl = document.getElementById('cartCount');
  if (!itemsWrap) return;

  const totalQty = malicaCart.reduce((s,i)=> s + i.qty, 0);
  if (countEl) countEl.textContent = totalQty;

  if (malicaCart.length === 0){
    const emptyLabel = malicaGetPath(MALICA_I18N[document.documentElement.lang] || MALICA_I18N.en, 'cart.empty') || 'Your cart is empty.';
    itemsWrap.innerHTML = `<p class="cart-empty">${emptyLabel}</p>`;
  } else {
    itemsWrap.innerHTML = malicaCart.map(i => `
      <div class="cart-item" data-id="${i.id}">
        <div class="cart-item-thumb"></div>
        <div class="cart-item-info">
          <div class="cart-item-name">${i.name}</div>
          <div class="cart-item-price">${malicaFormatPrice(i.price)}</div>
        </div>
        <div class="cart-qty">
          <button data-qty="-1">−</button>
          <span>${i.qty}</span>
          <button data-qty="1">+</button>
        </div>
        <button class="cart-remove" data-remove aria-label="Remove ${i.name}">&times;</button>
      </div>
    `).join('');

    itemsWrap.querySelectorAll('[data-qty]').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        const id = btn.closest('.cart-item').dataset.id;
        malicaChangeQty(id, parseInt(btn.dataset.qty,10));
      });
    });
    itemsWrap.querySelectorAll('[data-remove]').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        const id = btn.closest('.cart-item').dataset.id;
        malicaRemoveItem(id);
      });
    });
  }

  const { subtotal, deliveryFee, total } = malicaCartTotals();
  const subEl = document.getElementById('cartSubtotal');
  const feeEl = document.getElementById('cartDeliveryFee');
  const totalEl = document.getElementById('cartTotal');
  if (subEl) subEl.textContent = malicaFormatPrice(subtotal);
  if (feeEl) feeEl.textContent = malicaFormatPrice(deliveryFee);
  if (totalEl) totalEl.textContent = malicaFormatPrice(total);

  malicaRenderDeliverySummary();
}
window.malicaRenderCart = malicaRenderCart;

function malicaRenderDeliverySummary(){
  const wrap = document.getElementById('deliverySummary');
  if (!wrap) return;

  if (malicaCart.length === 0){
    const emptyLabel = malicaGetPath(MALICA_I18N[document.documentElement.lang] || MALICA_I18N.en, 'delivery.empty') || 'Your cart is empty.';
    wrap.innerHTML = `<p class="delivery-summary-empty">${emptyLabel}</p>`;
    return;
  }
  const { subtotal, deliveryFee, total } = malicaCartTotals();
  wrap.innerHTML = malicaCart.map(i => `
    <div class="delivery-line"><span>${i.qty} × ${i.name}</span><span>${malicaFormatPrice(i.price * i.qty)}</span></div>
  `).join('') + `
    <div class="delivery-line"><span>Delivery Fee</span><span>${malicaFormatPrice(deliveryFee)}</span></div>
    <div class="delivery-line" style="font-weight:700; color:var(--text);"><span>Total</span><span>${malicaFormatPrice(total)}</span></div>
  `;
}

function malicaOpenCart(){
  document.getElementById('cartDrawer')?.classList.add('is-open');
  document.getElementById('cartOverlay')?.classList.add('is-open');
}
function malicaCloseCart(){
  document.getElementById('cartDrawer')?.classList.remove('is-open');
  document.getElementById('cartOverlay')?.classList.remove('is-open');
}

document.addEventListener('DOMContentLoaded', ()=>{
  malicaRenderCart();

  document.getElementById('cartToggle')?.addEventListener('click', malicaOpenCart);
  document.getElementById('cartClose')?.addEventListener('click', malicaCloseCart);
  document.getElementById('cartOverlay')?.addEventListener('click', malicaCloseCart);

  document.getElementById('promoApply')?.addEventListener('click', ()=>{
    const input = document.getElementById('promoInput');
    const code = (input?.value || '').trim().toUpperCase();
    const rate = MALICA_PROMO_CODES[code];
    if (rate){
      malicaPromo = { code, rate };
      localStorage.setItem('malica_promo', JSON.stringify(malicaPromo));
    } else {
      malicaPromo = null;
      localStorage.removeItem('malica_promo');
    }
    malicaRenderCart();
  });
});
/**
 * darkmode.js — theme toggle with localStorage persistence.
 */
(function(){
  function applyTheme(theme){
    document.documentElement.setAttribute('data-theme', theme);
    document.body.setAttribute('data-theme', theme);
    localStorage.setItem('malica_theme', theme);
    const btn = document.getElementById('themeToggle');
    if (btn) btn.setAttribute('aria-pressed', theme === 'light');
  }

  document.addEventListener('DOMContentLoaded', ()=>{
    const prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
    const saved = localStorage.getItem('malica_theme') || (prefersLight ? 'light' : 'dark');
    applyTheme(saved);

    document.getElementById('themeToggle')?.addEventListener('click', ()=>{
      const current = document.documentElement.getAttribute('data-theme');
      applyTheme(current === 'dark' ? 'light' : 'dark');
    });
  });
})();
/**
 * cursor.js — premium custom cursor with lag/ease and hover states.
 * Disabled automatically on touch devices via CSS (see style.css).
 */
(function(){
  if (window.matchMedia('(hover:none), (pointer:coarse)').matches) return;

  document.addEventListener('DOMContentLoaded', ()=>{
    const dot = document.querySelector('.cursor-dot');
    const ring = document.querySelector('.cursor-ring');
    if (!dot || !ring) return;

    let mouseX = window.innerWidth/2, mouseY = window.innerHeight/2;
    let ringX = mouseX, ringY = mouseY;

    window.addEventListener('mousemove', (e)=>{
      mouseX = e.clientX; mouseY = e.clientY;
      dot.style.left = mouseX + 'px';
      dot.style.top = mouseY + 'px';
    });

    function loop(){
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      ring.style.left = ringX + 'px';
      ring.style.top = ringY + 'px';
      requestAnimationFrame(loop);
    }
    loop();

    const hoverTargets = 'a, button, input, textarea, [data-magnetic], .menu-card, .gallery-item';
    document.addEventListener('mouseover', (e)=>{
      if (e.target.closest(hoverTargets)) ring.classList.add('is-hover');
    });
    document.addEventListener('mouseout', (e)=>{
      if (e.target.closest(hoverTargets)) ring.classList.remove('is-hover');
    });

    // Magnetic buttons
    document.querySelectorAll('[data-magnetic]').forEach(el=>{
      el.addEventListener('mousemove', (e)=>{
        const rect = el.getBoundingClientRect();
        const relX = e.clientX - rect.left - rect.width/2;
        const relY = e.clientY - rect.top - rect.height/2;
        if (window.gsap){
          gsap.to(el, { x: relX * 0.3, y: relY * 0.3, duration: 0.4, ease: 'power3.out' });
        }
      });
      el.addEventListener('mouseleave', ()=>{
        if (window.gsap) gsap.to(el, { x:0, y:0, duration:0.5, ease:'elastic.out(1,0.4)' });
      });
    });
  });
})();
/**
 * booking.js — reservation form validation + submit + confirmation modal.
 * NOTE: This front-end demo stores the reservation in localStorage and shows
 * a confirmation. To go live, POST `payload` to your booking backend/API
 * (see the fetch() stub below) instead of / in addition to localStorage.
 */
document.addEventListener('DOMContentLoaded', ()=>{
  const form = document.getElementById('reservationForm');
  if (!form) return;

  // Default date = today, min = today
  const dateInput = form.querySelector('[name="date"]');
  if (dateInput){
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
    dateInput.value = today;
  }

  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    if (!form.checkValidity()){
      form.reportValidity();
      return;
    }

    const data = Object.fromEntries(new FormData(form).entries());
    const payload = { ...data, type:'reservation', createdAt: new Date().toISOString() };

    // Persist locally (demo). Replace with a real API call, e.g.:
    // fetch('/api/reservations', { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(payload) });
    const all = JSON.parse(localStorage.getItem('malica_reservations') || '[]');
    all.push(payload);
    localStorage.setItem('malica_reservations', JSON.stringify(all));

    malicaShowSuccess('success.title', 'success.text');
    form.reset();
    if (dateInput) dateInput.value = new Date().toISOString().split('T')[0];
  });
});
/**
 * delivery.js — delivery form validation + submit + confirmation modal.
 * Cart contents (from cart.js) are attached to the order payload.
 * NOTE: front-end demo only — see booking.js note re: connecting a real API.
 */
document.addEventListener('DOMContentLoaded', ()=>{
  const form = document.getElementById('deliveryForm');
  if (!form) return;

  form.addEventListener('submit', (e)=>{
    e.preventDefault();

    if (typeof malicaCart !== 'undefined' && malicaCart.length === 0){
      document.getElementById('menu')?.scrollIntoView({ behavior:'smooth' });
      return;
    }

    if (!form.checkValidity()){
      form.reportValidity();
      return;
    }

    const data = Object.fromEntries(new FormData(form).entries());
    const totals = malicaCartTotals();
    const payload = { ...data, type:'delivery', items: malicaCart, totals, createdAt: new Date().toISOString() };

    // Persist locally (demo). Replace with a real API call, e.g.:
    // fetch('/api/orders', { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(payload) });
    const all = JSON.parse(localStorage.getItem('malica_orders') || '[]');
    all.push(payload);
    localStorage.setItem('malica_orders', JSON.stringify(all));

    // Clear cart
    malicaCart = [];
    malicaSaveCart();
    malicaRenderCart();
    malicaCloseCartIfOpen();

    malicaShowSuccess('success.title', 'success.text');
    form.reset();
  });
});

function malicaCloseCartIfOpen(){
  document.getElementById('cartDrawer')?.classList.remove('is-open');
  document.getElementById('cartOverlay')?.classList.remove('is-open');
}
/**
 * animations.js — Lenis smooth scroll, GSAP ScrollTrigger reveals,
 * loader sequence, nav behaviour, animated counters, hero text split.
 */

/* ---------------------------------------------------------------------- */
/* Lenis smooth scroll + ScrollTrigger sync                               */
/* ---------------------------------------------------------------------- */
let malicaLenis = null;

function malicaInitLenis(){
  if (typeof Lenis === 'undefined') return;
  malicaLenis = new Lenis({
    duration: 1.1,
    easing: (t)=> Math.min(1, 1 - Math.pow(2, -10 * t)),
    smoothWheel: true,
  });

  function raf(time){
    malicaLenis.raf(time);
    if (window.ScrollTrigger) ScrollTrigger.update();
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);

  if (window.gsap && window.ScrollTrigger){
    malicaLenis.on('scroll', ()=> ScrollTrigger.update());
  }

  // Respect reduced motion
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    malicaLenis.destroy();
    malicaLenis = null;
  }
}

/* ---------------------------------------------------------------------- */
/* Loader sequence                                                        */
/* ---------------------------------------------------------------------- */
function malicaInitLoader(){
  const loader = document.getElementById('loader');
  const bar = document.getElementById('loaderProgress');
  const particlesWrap = document.getElementById('loaderParticles');
  if (!loader) return;

  // Generate ambient particles
  if (particlesWrap){
    for (let i=0; i<28; i++){
      const p = document.createElement('span');
      p.style.left = Math.random()*100 + '%';
      p.style.bottom = (Math.random()*20) + '%';
      p.style.animationDuration = (3 + Math.random()*3) + 's';
      p.style.animationDelay = (Math.random()*3) + 's';
      particlesWrap.appendChild(p);
    }
  }

  let progress = 0;
  const interval = setInterval(()=>{
    progress += Math.random()*18;
    if (progress >= 100){ progress = 100; clearInterval(interval); }
    if (bar) bar.style.width = progress + '%';
  }, 180);

  window.addEventListener('load', ()=>{
    setTimeout(()=>{
      clearInterval(interval);
      if (bar) bar.style.width = '100%';
      setTimeout(()=>{
        loader.classList.add('is-hidden');
        malicaPlayHeroIntro();
        document.body.style.overflow = '';
      }, 400);
    }, 900);
  });

  // Safety net in case 'load' never fires cleanly (e.g. slow CDN)
  setTimeout(()=>{
    if (!loader.classList.contains('is-hidden')){
      loader.classList.add('is-hidden');
      malicaPlayHeroIntro();
    }
  }, 6000);

  document.body.style.overflow = 'hidden';
}

/* ---------------------------------------------------------------------- */
/* Hero intro (split text reveal)                                         */
/* ---------------------------------------------------------------------- */
function malicaPlayHeroIntro(){
  const items = document.querySelectorAll('.hero .reveal-up');
  if (window.gsap){
    gsap.timeline().to(items, {
      opacity:1, y:0, duration:1.1, ease:'power3.out', stagger:0.12
    });
  } else {
    items.forEach(el => el.classList.add('is-in'));
  }
}

/* ---------------------------------------------------------------------- */
/* Scroll-triggered reveals (used across all sections)                    */
/* ---------------------------------------------------------------------- */
const malicaGsapReady = ()=> !!(window.gsap && window.ScrollTrigger);
if (malicaGsapReady()) gsap.registerPlugin(ScrollTrigger);

function malicaAnimateRevealSet(targets){
  targets.forEach(el=>{
    if (el.dataset.revealBound) return;
    el.dataset.revealBound = '1';

    if (malicaGsapReady()){
      gsap.fromTo(el, { opacity:0, y:36 }, {
        opacity:1, y:0, duration:0.9, ease:'power3.out',
        scrollTrigger:{ trigger: el, start:'top 88%', toggleActions:'play none none none' }
      });
    } else if ('IntersectionObserver' in window){
      const io = new IntersectionObserver((entries)=>{
        entries.forEach(entry=>{
          if (entry.isIntersecting){ entry.target.classList.add('is-in'); io.unobserve(entry.target); }
        });
      }, { threshold:0.15 });
      io.observe(el);
    } else {
      el.classList.add('is-in');
    }
  });
}

function malicaInitReveals(){
  malicaAnimateRevealSet(document.querySelectorAll('.reveal-up:not(.hero .reveal-up)'));
}

// Re-scan for newly-rendered dynamic content (gallery, reviews, etc.)
function malicaRefreshReveal(){
  malicaAnimateRevealSet(document.querySelectorAll('.reveal-up:not([data-reveal-bound])'));
}
window.malicaRefreshReveal = malicaRefreshReveal;

/* ---------------------------------------------------------------------- */
/* Nav: shrink/blur on scroll + scroll progress bar                       */
/* ---------------------------------------------------------------------- */
function malicaInitNavScroll(){
  const nav = document.getElementById('nav');
  const navProgress = document.getElementById('navProgress');
  const scrollProgress = document.getElementById('scrollProgress');

  function update(){
    const y = window.scrollY || document.documentElement.scrollTop;
    if (nav) nav.classList.toggle('is-scrolled', y > 40);

    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0;
    if (navProgress) navProgress.style.width = pct + '%';
    if (scrollProgress) scrollProgress.style.width = pct + '%';
  }

  window.addEventListener('scroll', update, { passive:true });
  update();
}

/* ---------------------------------------------------------------------- */
/* Animated counters (About section)                                      */
/* ---------------------------------------------------------------------- */
function malicaInitCounters(){
  const counters = document.querySelectorAll('.counter-num');
  if (!counters.length) return;

  const animateCounter = (el)=>{
    const target = parseInt(el.dataset.count, 10) || 0;
    const obj = { val: 0 };
    if (window.gsap){
      gsap.to(obj, {
        val: target, duration: 1.6, ease:'power2.out',
        onUpdate: ()=> el.textContent = Math.round(obj.val)
      });
    } else {
      let start = null;
      const step = (ts)=>{
        if (!start) start = ts;
        const p = Math.min(1, (ts-start)/1600);
        el.textContent = Math.round(target * p);
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }
  };

  if ('IntersectionObserver' in window){
    const io = new IntersectionObserver((entries)=>{
      entries.forEach(entry=>{
        if (entry.isIntersecting){ animateCounter(entry.target); io.unobserve(entry.target); }
      });
    }, { threshold:0.5 });
    counters.forEach(el => io.observe(el));
  } else {
    counters.forEach(animateCounter);
  }
}

/* ---------------------------------------------------------------------- */
/* Boot                                                                    */
/* ---------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', ()=>{
  malicaInitLoader();
  malicaInitLenis();
  malicaInitNavScroll();
  malicaInitCounters();
  malicaInitReveals();
});
/**
 * app.js — hero Three.js scene, gallery & reviews rendering, mobile nav,
 * success modal, anchor scrolling, footer year, PWA registration.
 */

/* ---------------------------------------------------------------------- */
/* Hero Three.js scene — floating glass "plate" + ambient particle field   */
/* NOTE: purely generative WebGL (no external models required). To use a   */
/* real GLTF dish/logo model instead, drop it in assets/models/ and load   */
/* it with THREE.GLTFLoader in place of the torus mesh below.              */
/* ---------------------------------------------------------------------- */
function malicaInitHeroScene(){
  const canvas = document.getElementById('heroCanvas');
  if (!canvas || typeof THREE === 'undefined') return;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha:true, antialias:true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, canvas.clientWidth / canvas.clientHeight, 0.1, 100);
  camera.position.set(0, 0, 9);

  function resize(){
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener('resize', resize);

  // Lighting
  const key = new THREE.PointLight(0xB84C58, 22, 30);
  key.position.set(4, 3, 6);
  scene.add(key);
  const rim = new THREE.PointLight(0xF5F1F1, 8, 30);
  rim.position.set(-5, -2, 4);
  scene.add(rim);
  scene.add(new THREE.AmbientLight(0x221515, 1.2));

  // Signature object: rotating torus ring (evokes a plated dish / halo)
  const torusGeo = new THREE.TorusGeometry(2.1, 0.14, 48, 160);
  const torusMat = new THREE.MeshStandardMaterial({
    color: 0x8A2E36, metalness: 0.75, roughness: 0.22, emissive: 0x2a0e11, emissiveIntensity: 0.4
  });
  const torus = new THREE.Mesh(torusGeo, torusMat);
  torus.rotation.x = Math.PI / 2.4;
  scene.add(torus);

  const innerGeo = new THREE.TorusGeometry(1.5, 0.03, 24, 120);
  const innerMat = new THREE.MeshStandardMaterial({ color:0xF5F1F1, metalness:0.9, roughness:0.15 });
  const innerRing = new THREE.Mesh(innerGeo, innerMat);
  innerRing.rotation.x = Math.PI / 2.4;
  scene.add(innerRing);

  // Ambient dust particles
  const particleCount = 260;
  const positions = new Float32Array(particleCount * 3);
  for (let i=0; i<particleCount; i++){
    positions[i*3] = (Math.random()-0.5) * 16;
    positions[i*3+1] = (Math.random()-0.5) * 10;
    positions[i*3+2] = (Math.random()-0.5) * 10;
  }
  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const particleMat = new THREE.PointsMaterial({ color:0xD8C5C6, size:0.025, transparent:true, opacity:0.55 });
  const particles = new THREE.Points(particleGeo, particleMat);
  scene.add(particles);

  let mouseX = 0, mouseY = 0;
  window.addEventListener('mousemove', (e)=>{
    mouseX = (e.clientX / window.innerWidth - 0.5);
    mouseY = (e.clientY / window.innerHeight - 0.5);
  });

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clock = new THREE.Clock();

  function animate(){
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    if (!reduceMotion){
      torus.rotation.z = t * 0.15;
      innerRing.rotation.z = -t * 0.22;
      particles.rotation.y = t * 0.02;

      camera.position.x += (mouseX * 2.2 - camera.position.x) * 0.03;
      camera.position.y += (-mouseY * 1.4 - camera.position.y) * 0.03;
      camera.lookAt(0,0,0);
    }

    renderer.render(scene, camera);
  }
  animate();
}

/* ---------------------------------------------------------------------- */
/* Gallery — placeholder tiles (swap for real photos in assets/images/)   */
/* ---------------------------------------------------------------------- */
const MALICA_GALLERY = [
  { label:'Main Hall', ar:'4/5' },
  { label:'Private Terrace', ar:'1/1' },
  { label:'Signature Plating', ar:'3/4' },
  { label:'Evening Ambience', ar:'4/3' },
  { label:'The Bar', ar:'1/1' },
  { label:'Chef at Work', ar:'4/5' },
  { label:'Tandoor Corner', ar:'3/4' },
  { label:'Table Setting', ar:'1/1' },
];

function malicaRenderGallery(){
  const wrap = document.getElementById('galleryGrid');
  if (!wrap) return;
  wrap.innerHTML = MALICA_GALLERY.map(g => `
    <div class="gallery-item reveal-up" style="--ar:${g.ar}">
      <div class="ph" style="aspect-ratio:${g.ar}">${g.label}</div>
    </div>
  `).join('');
  malicaRefreshReveal && malicaRefreshReveal();
}

/* ---------------------------------------------------------------------- */
/* Reviews — placeholder testimonials (replace with real guest reviews)   */
/* ---------------------------------------------------------------------- */
const MALICA_REVIEWS = [
  { name:'Aziza R.', initials:'AR', text:'Every dish felt intentional — the plov for the table was the highlight of our celebration.', date:'2 weeks ago' },
  { name:'Jasur T.', initials:'JT', text:'The room, the lighting, the service — Malica feels like nowhere else in Tashkent.', date:'1 month ago' },
  { name:'Diana K.', initials:'DK', text:'Delivery arrived hot and beautifully packed. The lagman soup travels perfectly.', date:'3 weeks ago' },
  { name:'Bekzod U.', initials:'BU', text:'Booked a table for eight — staff handled everything with real warmth and precision.', date:'5 days ago' },
];

function malicaRenderReviews(){
  const wrap = document.getElementById('reviewsTrack');
  if (!wrap) return;
  wrap.innerHTML = MALICA_REVIEWS.map(r => `
    <article class="review-card glass reveal-up">
      <div class="review-stars">★★★★★</div>
      <p class="review-text">${r.text}</p>
      <div class="review-author">
        <div class="review-avatar">${r.initials}</div>
        <div>
          <div class="review-name">${r.name}</div>
          <div class="review-date">${r.date}</div>
        </div>
      </div>
    </article>
  `).join('');
  malicaRefreshReveal && malicaRefreshReveal();
}
window.malicaRenderReviews = malicaRenderReviews;

/* ---------------------------------------------------------------------- */
/* Mobile navigation                                                       */
/* ---------------------------------------------------------------------- */
function malicaInitMobileNav(){
  const burger = document.getElementById('navBurger');
  const panel = document.getElementById('navMobile');
  if (!burger || !panel) return;

  burger.addEventListener('click', ()=>{
    panel.classList.toggle('is-open');
    burger.classList.toggle('is-open');
  });
  panel.querySelectorAll('a').forEach(a=>{
    a.addEventListener('click', ()=> panel.classList.remove('is-open'));
  });
}

/* ---------------------------------------------------------------------- */
/* Success modal                                                           */
/* ---------------------------------------------------------------------- */
function malicaShowSuccess(titleKey, textKey){
  const overlay = document.getElementById('successOverlay');
  const titleEl = document.getElementById('successTitle');
  const textEl = document.getElementById('successText');
  const dict = MALICA_I18N[document.documentElement.lang] || MALICA_I18N.en;

  if (titleEl) titleEl.textContent = malicaGetPath(dict, titleKey) || 'Thank you!';
  if (textEl) textEl.textContent = malicaGetPath(dict, textKey) || 'Request received.';
  overlay?.classList.add('is-open');
}
window.malicaShowSuccess = malicaShowSuccess;

document.addEventListener('DOMContentLoaded', ()=>{
  document.getElementById('successClose')?.addEventListener('click', ()=>{
    document.getElementById('successOverlay')?.classList.remove('is-open');
  });
  document.getElementById('successOverlay')?.addEventListener('click', (e)=>{
    if (e.target.id === 'successOverlay') e.currentTarget.classList.remove('is-open');
  });
});

/* ---------------------------------------------------------------------- */
/* Smooth anchor scrolling (works with or without Lenis)                  */
/* ---------------------------------------------------------------------- */
function malicaInitAnchorScroll(){
  document.querySelectorAll('a[href^="#"]').forEach(link=>{
    link.addEventListener('click', (e)=>{
      const id = link.getAttribute('href');
      if (!id || id === '#' || id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      if (malicaLenis){
        malicaLenis.scrollTo(target, { offset:-70 });
      } else {
        target.scrollIntoView({ behavior:'smooth', block:'start' });
      }
    });
  });
}

/* ---------------------------------------------------------------------- */
/* PWA — service worker registration (optional; safe no-op if unsupported) */
/* ---------------------------------------------------------------------- */
function malicaInitPWA(){
  if ('serviceWorker' in navigator){
    window.addEventListener('load', ()=>{
      navigator.serviceWorker.register('service-worker.js').catch(()=>{
        /* silent — file may not be hosted yet during local development */
      });
    });
  }
}

/* ---------------------------------------------------------------------- */
/* Boot                                                                     */
/* ---------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', ()=>{
  malicaInitHeroScene();
  malicaRenderGallery();
  malicaRenderReviews();
  malicaInitMobileNav();
  malicaInitAnchorScroll();
  malicaInitPWA();

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});