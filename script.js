const categories = [
  {name:'Biryani',tag:'biryani',img:'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=200&q=80'},
  {name:'Pizza',tag:'pizza',img:'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=200&q=80'},
  {name:'Burger',tag:'burger',img:'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200&q=80'},
  {name:'Momos',tag:'momos',img:'https://images.unsplash.com/photo-1534422298391-e4f8c172789a?w=200&q=80'},
  {name:'Thali',tag:'thali',img:'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=200&q=80'},
  {name:'Chinese',tag:'chinese',img:'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=200&q=80'},
  {name:'Desserts',tag:'dessert',img:'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=200&q=80'},
  {name:'Drinks',tag:'drinks',img:'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=200&q=80'},
  {name:'Rolls',tag:'rolls',img:'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=200&q=80'},
  {name:'Chaat',tag:'chaat',img:'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=200&q=80'},
  {name:'Sandwich',tag:'sandwich',img:'https://images.unsplash.com/photo-1553909489-cd47e0907980?w=200&q=80'},
  {name:'Pasta',tag:'pasta',img:'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=200&q=80'},
];

const foods = [
  {id:1,name:'Chicken Biryani',desc:'Fragrant basmati rice with tender chicken & whole spices',price:249,img:'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400&q=80',tag:'biryani',type:'nonveg',bestseller:true,rating:4.8},
  {id:2,name:'Paneer Biryani',desc:'Aromatic dum biryani with fresh cottage cheese',price:199,img:'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=400&q=80',tag:'biryani',type:'veg',bestseller:false,rating:4.6},
  {id:3,name:'Margherita Pizza',desc:'Classic tomato sauce, mozzarella & fresh basil',price:199,img:'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&q=80',tag:'pizza',type:'veg',bestseller:true,rating:4.7},
  {id:4,name:'Pepperoni Pizza',desc:'Loaded with spicy pepperoni & extra cheese',price:279,img:'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&q=80',tag:'pizza',type:'nonveg',bestseller:false,rating:4.5},
  {id:5,name:'Classic Beef Burger',desc:'Juicy patty with fresh lettuce, tomato & sauce',price:149,img:'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80',tag:'burger',type:'nonveg',bestseller:true,rating:4.6},
  {id:6,name:'Veg Aloo Burger',desc:'Crispy aloo tikki burger with mint chutney',price:99,img:'https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&q=80',tag:'burger',type:'veg',bestseller:false,rating:4.4},
  {id:7,name:'Chicken Momos',desc:'Steamed dumplings with fiery red chutney',price:129,img:'https://images.unsplash.com/photo-1534422298391-e4f8c172789a?w=400&q=80',tag:'momos',type:'nonveg',bestseller:true,rating:4.7},
  {id:8,name:'Veg Momos',desc:'Stuffed with cabbage, carrot & paneer',price:99,img:'https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?w=400&q=80',tag:'momos',type:'veg',bestseller:false,rating:4.5},
  {id:9,name:'Dal Makhani Thali',desc:'Dal makhani, jeera rice, 3 rotis, salad & dessert',price:229,img:'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=80',tag:'thali',type:'veg',bestseller:true,rating:4.8},
  {id:10,name:'Chicken Curry Thali',desc:'Spicy chicken curry, rice, 3 rotis & raita',price:279,img:'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&q=80',tag:'thali',type:'nonveg',bestseller:false,rating:4.6},
  {id:11,name:'Gulab Jamun',desc:'Soft khoya balls soaked in cardamom sugar syrup',price:79,img:'https://images.unsplash.com/photo-1601303516534-bf4236f50d88?w=400&q=80',tag:'dessert',type:'veg',bestseller:true,rating:4.9},
  {id:12,name:'Chocolate Brownie',desc:'Warm fudgy brownie with vanilla ice cream',price:129,img:'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&q=80',tag:'dessert',type:'veg',bestseller:false,rating:4.7},
  {id:13,name:'Hakka Noodles',desc:'Wok-tossed noodles with fresh veggies & soy',price:149,img:'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=400&q=80',tag:'chinese',type:'veg',bestseller:true,rating:4.5},
  {id:14,name:'Chicken Fried Rice',desc:'Wok-tossed rice with egg, chicken & scallions',price:179,img:'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&q=80',tag:'chinese',type:'nonveg',bestseller:false,rating:4.6},
  {id:15,name:'Paneer Tikka Roll',desc:'Grilled paneer tikka with onions in a flaky paratha',price:139,img:'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400&q=80',tag:'rolls',type:'veg',bestseller:true,rating:4.6},
  {id:16,name:'Pani Puri',desc:'6 crispy puris with tangy jaljeera water & filling',price:59,img:'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400&q=80',tag:'chaat',type:'veg',bestseller:true,rating:4.8},
  {id:17,name:'Veg Club Sandwich',desc:'Multi-layer grilled sandwich with fresh veggies',price:119,img:'https://images.unsplash.com/photo-1553909489-cd47e0907980?w=400&q=80',tag:'sandwich',type:'veg',bestseller:false,rating:4.4},
  {id:18,name:'Chicken Pasta',desc:'Creamy white sauce pasta with grilled chicken',price:179,img:'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=400&q=80',tag:'pasta',type:'nonveg',bestseller:true,rating:4.6},
];

const drinks = [
  {id:101,name:'Mango Lassi',price:79,img:'https://images.unsplash.com/photo-1527661591475-527312dd65f5?w=300&q=80',tag:'drinks',type:'veg'},
  {id:102,name:'Cold Coffee',price:89,img:'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=300&q=80',tag:'drinks',type:'veg'},
  {id:103,name:'Fresh Lime Soda',price:59,img:'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=300&q=80',tag:'drinks',type:'veg'},
  {id:104,name:'Strawberry Shake',price:99,img:'https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=300&q=80',tag:'drinks',type:'veg'},
  {id:105,name:'Masala Chai',price:39,img:'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=300&q=80',tag:'drinks',type:'veg'},
  {id:106,name:'Coconut Water',price:59,img:'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=300&q=80',tag:'drinks',type:'veg'},
  {id:107,name:'Watermelon Juice',price:69,img:'https://images.unsplash.com/photo-1568909344668-6f14a07b56a0?w=300&q=80',tag:'drinks',type:'veg'},
  {id:108,name:'Rose Sharbat',price:49,img:'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=300&q=80',tag:'drinks',type:'veg'},
];

const allItems = [...foods,...drinks];
let cart = {};

const offersList = [
  {code:'BHOOKH50',title:'50% OFF up to ₹100',desc:'On your first order above ₹199',img:'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&q=80',color:'#FF4500'},
  {code:'FREEDEL',title:'FREE Delivery',desc:'On all orders above ₹149 — all day today',img:'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=500&q=80',color:'#2EAD6B'},
  {code:'DRINK99',title:'Free Drink Worth ₹99',desc:'On orders above ₹299',img:'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=500&q=80',color:'#7C3AED'},
  {code:'WEEKEND30',title:'30% OFF Weekends',desc:'Friday to Sunday — min order ₹199',img:'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80',color:'#FF8C00'},
  {code:'NEWUSER',title:'₹150 OFF for New Users',desc:'Min order ₹350 — one time use',img:'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=500&q=80',color:'#E91E63'},
];

function foodCard(item) {
  const q = cart[item.id]||0;
  return `<div class="food-card">
    <div class="food-img-wrap">
      <img src="${item.img}" alt="${item.name}" loading="lazy">
      <span class="food-badge ${item.type==='veg'?'badge-veg':'badge-nonveg'}">${item.type==='veg'?'🟢 Veg':'🔴 Non-Veg'}</span>
      ${item.bestseller?'<span class="badge-best">⭐ Best</span>':''}
    </div>
    <div class="food-info">
      <div class="food-name">${item.name}</div>
      <div class="food-desc">${item.desc}</div>
      <div class="food-meta">
        <div>
          <div class="food-price">₹${item.price}</div>
          ${item.rating?`<div class="food-rating"><span class="star">★</span>${item.rating}</div>`:''}
        </div>
        <div id="ctrl-${item.id}">
          ${q===0?`<button class="add-btn" onclick="addItem(${item.id})">+ Add</button>`:`<div class="qty-ctrl"><button class="qty-btn" onclick="removeItem(${item.id})">−</button><span class="qty-val">${q}</span><button class="qty-btn" onclick="addItem(${item.id})">+</button></div>`}
        </div>
      </div>
    </div>
  </div>`;
}

function drinkCard(item) {
  const q = cart[item.id]||0;
  return `<div class="drink-card">
    <img class="drink-img" src="${item.img}" alt="${item.name}" loading="lazy">
    <div class="drink-info">
      <div class="drink-name">${item.name}</div>
      <div class="drink-price">₹${item.price}</div>
      <div id="ctrl-${item.id}">
        ${q===0?`<button class="add-btn" onclick="addItem(${item.id})">+ Add</button>`:`<div class="qty-ctrl" style="justify-content:center"><button class="qty-btn" onclick="removeItem(${item.id})">−</button><span class="qty-val">${q}</span><button class="qty-btn" onclick="addItem(${item.id})">+</button></div>`}
      </div>
    </div>
  </div>`;
}

function renderHome() {
  document.getElementById('catGrid').innerHTML = categories.map(c=>`
    <div class="cat-card" onclick="filterMenu('${c.tag}')">
      <img class="cat-img" src="${c.img}" alt="${c.name}" loading="lazy">
      <div class="cat-name">${c.name}</div>
    </div>`).join('');
  document.getElementById('homeFoodGrid').innerHTML = foods.slice(0,8).map(foodCard).join('');
  document.getElementById('homeDrinksGrid').innerHTML = drinks.slice(0,4).map(drinkCard).join('');
}

function renderMenu(filter='all') {
  let items = allItems;
  if(filter==='veg') items=allItems.filter(i=>i.type==='veg');
  else if(filter==='nonveg') items=allItems.filter(i=>i.type==='nonveg');
  else if(filter==='bestseller') items=foods.filter(i=>i.bestseller);
  else if(filter==='under150') items=allItems.filter(i=>i.price<150);
  else if(filter==='drinks') items=drinks;
  else if(filter!=='all') items=allItems.filter(i=>i.tag===filter);
  const g=document.getElementById('menuFoodGrid');
  if(!g)return;
  g.innerHTML=items.map(i=>i.tag==='drinks'?drinkCard(i):foodCard(i)).join('');
}

function renderOffers() {
  document.getElementById('offersGrid').innerHTML=offersList.map(o=>`
    <div style="background:#fff;border:1px solid var(--border);border-radius:14px;overflow:hidden;display:flex;align-items:stretch">
      <img src="${o.img}" alt="${o.title}" style="width:110px;object-fit:cover;flex-shrink:0">
      <div style="padding:14px 16px;flex:1">
        <div style="font-family:'Syne',sans-serif;font-weight:700;font-size:1rem;color:var(--dark)">${o.title}</div>
        <div style="font-size:0.8rem;color:var(--muted);margin:3px 0 8px">${o.desc}</div>
        <div style="background:${o.color}12;border:1.5px dashed ${o.color};border-radius:6px;padding:4px 10px;display:inline-block;font-size:0.8rem;font-weight:700;color:${o.color};letter-spacing:1px">${o.code}</div>
      </div>
      <div style="padding:14px 14px 14px 0;display:flex;align-items:center">
        <button onclick="copyCode('${o.code}')" style="background:var(--orange-pale);color:var(--orange);border:1.5px solid var(--orange);border-radius:8px;padding:8px 12px;cursor:pointer;font-weight:600;font-size:0.8rem">Copy</button>
      </div>
    </div>`).join('');
}

function copyCode(c){showToast('🎉 Coupon '+c+' copied!');}

function addItem(id){
  cart[id]=(cart[id]||0)+1;
  updateCartCount();updateCtrl(id);
  showToast('Added to cart 🛒');
}
function removeItem(id){
  if(cart[id]>0)cart[id]--;
  if(cart[id]===0)delete cart[id];
  updateCartCount();updateCtrl(id);
}
function updateCtrl(id){
  const q=cart[id]||0;
  document.querySelectorAll('#ctrl-'+id).forEach(el=>{
    el.innerHTML=q===0
      ?`<button class="add-btn" onclick="addItem(${id})">+ Add</button>`
      :`<div class="qty-ctrl" style="justify-content:center"><button class="qty-btn" onclick="removeItem(${id})">−</button><span class="qty-val">${q}</span><button class="qty-btn" onclick="addItem(${id})">+</button></div>`;
  });
}
function updateCartCount(){
  document.getElementById('cartCount').textContent=Object.values(cart).reduce((a,b)=>a+b,0);
}

function renderCart(){
  const keys=Object.keys(cart);
  const el=document.getElementById('cartContent');
  if(!keys.length){
    el.innerHTML=`<div class="cart-empty"><div style="font-size:5rem;margin-bottom:1rem">🛒</div><div style="font-family:'Syne',sans-serif;font-size:1.2rem;font-weight:700">Cart is empty!</div><p style="color:var(--muted);margin:8px 0 20px;font-size:0.9rem">Add some delicious food first</p><button class="checkout-btn" style="max-width:260px;margin:0 auto;display:block" onclick="showPage('menu')">Explore Menu 🍽️</button></div>`;
    return;
  }
  let sub=0;
  const html=keys.map(id=>{
    const item=allItems.find(i=>i.id==id);
    const q=cart[id],tot=item.price*q;sub+=tot;
    return `<div class="cart-item">
      <img class="cart-item-img" src="${item.img}" alt="${item.name}">
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">₹${item.price} × ${q} = ₹${tot}</div>
      </div>
      <div id="ctrl-${id}">
        <div class="qty-ctrl"><button class="qty-btn" onclick="removeItem(${id});renderCart()">−</button><span class="qty-val">${q}</span><button class="qty-btn" onclick="addItem(${id});renderCart()">+</button></div>
      </div>
    </div>`;
  }).join('');
  const del=sub>149?0:30,tax=Math.round(sub*.05),grand=sub+del+tax;
  el.innerHTML=html+`
    <div class="coupon-row">
      <input class="coupon-input" placeholder="Enter coupon code (try BHOOKH50)" id="couponIn">
      <button class="apply-btn" onclick="applyCoupon()">Apply</button>
    </div>
    <div class="cart-total-box">
      <div class="cart-row"><span>Subtotal</span><span>₹${sub}</span></div>
      <div class="cart-row"><span>Delivery</span><span style="color:${del===0?'var(--green)':'inherit'}">${del===0?'FREE':'₹'+del}</span></div>
      <div class="cart-row"><span>Taxes (5%)</span><span>₹${tax}</span></div>
      <div class="cart-row total"><span>Total</span><span>₹${grand}</span></div>
    </div>
    <button class="checkout-btn" onclick="goToPayment(${sub},${tax},${grand})">Proceed to Payment 💳</button>`;
}

function applyCoupon(){
  const c=document.getElementById('couponIn').value.toUpperCase();
  const v=offersList.find(o=>o.code===c);
  showToast(v?'🎉 Coupon applied: '+v.title:'❌ Invalid coupon code');
}

function goToPayment(sub,tax,grand){
  document.getElementById('payTotal').textContent='₹'+sub;
  document.getElementById('payTax').textContent='₹'+tax;
  document.getElementById('payGrand').textContent='₹'+grand;
  showPage('payment');
}

function selectPayment(el,type){
  document.querySelectorAll('.pay-method').forEach(m=>m.classList.remove('selected'));
  el.classList.add('selected');
  const forms={
    upi:`<label class="form-label">UPI ID</label><input class="form-input" placeholder="yourname@upi"><label class="form-label">Mobile Number</label><input class="form-input" placeholder="10-digit number" type="tel">`,
    card:`<label class="form-label">Card Number</label><input class="form-input" placeholder="1234 5678 9012 3456" maxlength="19"><div class="form-row"><div><label class="form-label">Expiry</label><input class="form-input" placeholder="MM/YY"></div><div><label class="form-label">CVV</label><input class="form-input" placeholder="•••" type="password" maxlength="3"></div></div><label class="form-label">Name on Card</label><input class="form-input" placeholder="Your full name">`,
    wallet:`<label class="form-label">Mobile Number</label><input class="form-input" placeholder="Linked mobile number" type="tel"><p style="font-size:0.82rem;color:var(--muted);margin-top:4px">Supports Paytm, Mobikwik, Freecharge, Amazon Pay</p>`,
    cod:`<div style="background:#E8F5E9;border-radius:10px;padding:14px;color:#2E7D32;font-size:0.88rem;line-height:1.6">✅ Pay with cash when your order arrives.<br>Please keep exact change ready for the delivery partner.</div>`,
    netbank:`<label class="form-label">Select Your Bank</label><select class="form-input"><option>State Bank of India</option><option>HDFC Bank</option><option>ICICI Bank</option><option>Axis Bank</option><option>Punjab National Bank</option><option>Bank of Baroda</option><option>Kotak Mahindra Bank</option></select>`,
    emi:`<label class="form-label">Card Number</label><input class="form-input" placeholder="1234 5678 9012 3456"><label class="form-label">EMI Tenure</label><select class="form-input"><option>3 months (No cost)</option><option>6 months (No cost)</option><option>12 months (1.5% interest)</option></select>`,
  };
  document.getElementById('payForm').innerHTML=forms[type]||forms.upi;
}

function placeOrder(){
  document.getElementById('orderId').textContent=Math.floor(100000+Math.random()*900000);
  cart={};updateCartCount();
  showPage('success');
}

function showPage(name){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.getElementById('page-'+name).classList.add('active');
  const footer=document.getElementById('mainFooter');
  footer.style.display=['home','menu','offers'].includes(name)?'block':'none';
  if(name==='menu')renderMenu();
  if(name==='cart')renderCart();
  if(name==='offers')renderOffers();
  window.scrollTo(0,0);
}

function filterMenu(tag){
  showPage('menu');
  setTimeout(()=>{
    renderMenu(tag);
    document.querySelectorAll('.filter-chip').forEach(c=>c.classList.remove('active'));
    const chips=document.querySelectorAll('.filter-chip');
    chips.forEach(c=>{if(c.textContent.toLowerCase().includes(tag))c.classList.add('active');});
  },50);
}

function filterChip(el,filter){
  document.querySelectorAll('.filter-chip').forEach(c=>c.classList.remove('active'));
  el.classList.add('active');renderMenu(filter);
}

function resetAndGoHome(){showPage('home');renderHome();}

let toastTimer;
function showToast(msg){
  const t=document.getElementById('toast');
  t.textContent=msg;t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>t.classList.remove('show'),2200);
}

renderHome();