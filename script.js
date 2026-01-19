/* ========== DATA ========== */
const perfumes = [
  {id:1,name:'Opulent Oud',brand:'LUXE',price:12000,gender:'unisex',img:'https://images.unsplash.com/photo-1528740561666-dc2479703594?auto=format&fit=crop&w=600&q=80',notes:'Oud, Amber, Saffron',desc:'Deep, mysterious and luxurious.'},
  {id:2,name:'Velvet Rose',brand:'NOIR',price:9500,gender:'women',img:'https://images.unsplash.com/photo-1588444650205-aa4d70d217b8?auto=format&fit=crop&w=600&q=80',notes:'Rose, Vanilla, Musk',desc:'Romantic and feminine.'},
  {id:3,name:'Citrus Fougère',brand:'VIGOR',price:7800,gender:'men',img:'https://images.unsplash.com/photo-1557170334-a9632e77a4d1?auto=format&fit=crop&w=600&q=80',notes:'Bergamot, Lavender, Oakmoss',desc:'Fresh & energetic.'},
  {id:4,name:'Santal Silk',brand:'LUXE',price:13500,gender:'unisex',img:'https://images.unsplash.com/photo-1602814498972-71b7c3846a30?auto=format&fit=crop&w=600&q=80',notes:'Sandalwood, Iris, Musk',desc:'Creamy and calming.'},
  {id:5,name:'Tobacco Vanille',brand:'NOIR',price:11500,gender:'men',img:'https://images.unsplash.com/photo-1563299796-17596f268196?auto=format&fit=crop&w=600&q=80',notes:'Tobacco Leaf, Vanilla, Cacao',desc:'Warm and addictive.'},
  {id:6,name:'Jasmine Bloom',brand:'VIGOR',price:8200,gender:'women',img:'https://images.unsplash.com/photo-1594035910387-fea477efd34c?auto=format&fit=crop&w=600&q=80',notes:'Jasmine, White Flowers, Cedar',desc:'Bright & elegant.'}
];

const reviews = [
  {txt:'Amazing collection! Got my order within 2 days in Kandy.',name:'Amaya'},
  {txt:'Authentic products, beautiful packaging. 5 stars!',name:'Ruwan'},
  {txt:'Finally a reliable perfume store in Sri Lanka. Highly recommend.',name:'Dilshan'}
];

/* ========== UTILS ========== */
const $ = q => document.querySelector(q);
const $$ = q => document.querySelectorAll(q);

/* ========== CART ========== */
let cart = JSON.parse(localStorage.getItem('pslkCart')) || [];

function saveCart(){ localStorage.setItem('pslkCart',JSON.stringify(cart)); }

function renderCartCount(){
  $('#cartCount').textContent = cart.reduce((a,b)=>a+b.qty,0);
}

function addToCart(id,qty=1){
  const item = perfumes.find(p=>p.id===id);
  const exist = cart.find(c=>c.id===id);
  if(exist) exist.qty += qty;
  else cart.push({...item,qty});
  saveCart(); renderCartCount();
}

function removeFromCart(id){
  cart = cart.filter(c=>c.id!==id);
  saveCart(); renderCartCount(); renderCart();
}

function changeQty(id,delta){
  const item = cart.find(c=>c.id===id);
  if(!item) return;
  item.qty += delta;
  if(item.qty<1) removeFromCart(id);
  else { saveCart(); renderCartCount(); renderCart(); }
}

function renderCart(){
  const box = $('#cartItems');
  if(!cart.length) { box.innerHTML = '<p>Your cart is empty.</p>'; $('#cartTotal').textContent = '0'; return; }
  box.innerHTML = cart.map(c=>`
    <div class="cart-item">
      <img src="${c.img}" alt="">
      <div class="cart-item-info">
        <h4>${c.name}</h4>
        <p>LKR ${c.price}</p>
      </div>
      <div>
        <span class="qty-btn" onclick="changeQty(${c.id},-1)">-</span>
        ${c.qty}
        <span class="qty-btn" onclick="changeQty(${c.id},1)">+</span>
      </div>
    </div>
  `).join('');
  const total = cart.reduce((a,b)=>a+b.price*b.qty,0);
  $('#cartTotal').textContent = total.toLocaleString();
}

/* ========== RENDER PRODUCTS ========== */
function cardHTML(p){
  return `
    <div class="card" onclick="showDetail(${p.id})">
      <img src="${p.img}" alt="">
      <div class="card-info">
        <h4>${p.name}</h4>
        <p>${p.brand}</p>
        <p class="price">LKR ${p.price.toLocaleString()}</p>
        <button class="btn gold" onclick="event.stopPropagation();addToCart(${p.id})">Add to Cart</button>
      </div>
    </div>`;
}

function renderShop(list=perfumes){
  $('#shopGrid').innerHTML = list.map(cardHTML).join('');
}
function renderFeatured(){
  $('#featuredGrid').innerHTML = perfumes.slice(0,3).map(cardHTML).join('');
}
function renderReviews(){
  $('#reviewSlider').innerHTML = reviews.map(r=>`
    <div class="review">“${r.txt}” <strong>– ${r.name}</strong></div>
  `).join('');
}

/* ========== FILTERS ========== */
function applyFilters(){
  const s = $('#searchBar').value.toLowerCase();
  const g = $('#genderFilter').value;
  const p = $('#priceFilter').value;
  let filtered = perfumes;
  if(s) filtered = filtered.filter(x=>x.name.toLowerCase().includes(s));
  if(g!=='all') filtered = filtered.filter(x=>x.gender===g);
  if(p!=='all'){
    const [min,max] = p.split('-').map(Number);
    filtered = filtered.filter(x=>x.price>=min && x.price<=max);
  }
  renderShop(filtered);
}
['searchBar','genderFilter','priceFilter'].forEach(id=>
  $(id).addEventListener('input',applyFilters)
);

/* ========== MODAL ========== */
function showDetail(id){
  const p = perfumes.find(x=>x.id===id);
  $('#modalBody').innerHTML = `
    <img src="${p.img}" alt="">
    <div>
      <h3>${p.name}</h3>
      <p><strong>Brand:</strong> ${p.brand}</p>
      <p>${p.desc}</p>
      <p><strong>Fragrance Notes:</strong> ${p.notes}</p>
      <p class="price">LKR ${p.price.toLocaleString()}</p>
      <button class="btn gold" onclick="addToCart(${p.id});$('#productModal').style.display='none'">Add to Cart</button>
    </div>
  `;
  $('#productModal').style.display='block';
}
$('.close').onclick = ()=> $('#productModal').style.display='none';
window.onclick = e => { if(e.target.id==='productModal') $('#productModal').style.display='none'; };

/* ========== CONTACT FORM ========== */
$('#contactForm').addEventListener('submit',e=>{
  e.preventDefault();
  alert('Thank you! We will get back to you soon.');
  e.target.reset();
});

/* ========== MOBILE NAV ========== */
$('#hamburger').onclick = ()=> $('#navLinks').classList.toggle('active');

/* ========== INIT ========== */
renderFeatured();
renderShop();
renderReviews();
renderCartCount();
renderCart();