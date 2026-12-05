const menu = [
  {name:'Margherita Nobre', desc:'Pomodoro da casa, fior di latte, manjericão fresco e azeite extravirgem.', price:48, tag:'A FAVORITA', image:'photo-1574071318508-1cdbab80d002'},
  {name:'Calabresa da Vila', desc:'Calabresa artesanal, cebola roxa, mozzarella e um toque de mel picante.', price:52, tag:'DA CASA', image:'photo-1628840042765-356cda07504e'},
  {name:'Quatro Estações', desc:'Quatro combinações da estação, cogumelos, alcachofra e pesto de rúcula.', price:59, tag:'VEGETARIANA', image:'photo-1571407970349-bc81e7e96d47'},
  {name:'Trufada & Brie', desc:'Creme de brie, cogumelos frescos, azeite trufado e tomilho.', price:64, tag:'ESPECIAL', image:'photo-1579751626657-72bc17010498'},
  {name:'Pepperoni Nobre', desc:'Pepperoni artesanal levemente picante, mozzarella e mel de abelha.', price:56, tag:'MAIS PEDIDA', image:'photo-1628840042765-356cda07504e'},
  {name:'Abóbora & Gorgonzola', desc:'Abóbora assada, gorgonzola dolce, nozes tostadas e sálvia.', price:54, tag:'DA ESTAÇÃO', image:'photo-1574071318508-1cdbab80d002'}
];
const money = n => n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const grid = document.querySelector('#menu-grid');
const cart = [];
const dialog = document.querySelector('.order-dialog');
const toast = document.querySelector('.toast');
let toastTimer;

grid.innerHTML = menu.map((dish,i)=>`<article class="menu-card"><div class="dish-image"><img src="https://images.unsplash.com/${dish.image}?auto=format&fit=crop&w=780&q=80" alt="Pizza ${dish.name}" ${i>2?'loading="lazy"':''}><span class="dish-tag">${dish.tag}</span></div><div class="dish-info"><div class="dish-top"><h3>${dish.name}</h3><span class="dish-price">${money(dish.price)}</span></div><p>${dish.desc}</p><button class="add-to-order" data-add="${i}">ADICIONAR AO PEDIDO <span>+</span></button></div></article>`).join('');

function notify(message){toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2400)}
function renderCart(){const el=document.querySelector('#cart-items');if(!cart.length){el.innerHTML='<p class="empty-cart">Seu pedido ainda está vazio. Adicione uma pizza do cardápio.</p>'}else{el.innerHTML=cart.map((item,i)=>`<div class="cart-row"><span>${item.name}</span><span>${money(item.price)} <button data-remove="${i}" aria-label="Remover ${item.name}">×</button></span></div>`).join('')}document.querySelector('#cart-total').textContent=money(cart.reduce((sum,item)=>sum+item.price,0))}
function openOrder(){renderCart();dialog.showModal()}
document.addEventListener('click',e=>{const add=e.target.closest('[data-add]');if(add){const dish=menu[Number(add.dataset.add)];cart.push(dish);notify(`${dish.name} adicionada ao pedido`);return}const remove=e.target.closest('[data-remove]');if(remove){cart.splice(Number(remove.dataset.remove),1);renderCart();return}if(e.target.closest('[data-order]'))openOrder()});
document.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
document.querySelector('#checkout').addEventListener('click',()=>{if(!cart.length){notify('Adicione pelo menos uma pizza ao pedido.');return}const total=cart.reduce((s,x)=>s+x.price,0);const lines=cart.map(x=>`• ${x.name} — ${money(x.price)}`).join('\n');const message=encodeURIComponent(`Olá, Forno Nobre! Quero fazer este pedido:\n${lines}\n\nTotal: ${money(total)}\nComo funciona a entrega?`);window.open(`https://wa.me/5511999990000?text=${message}`,'_blank','noopener');});
const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.main-nav');toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',open)});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')}));
document.querySelector('[data-offer]').addEventListener('click',e=>{e.preventDefault();const dish=menu[0];cart.push(dish,dish);notify('Duas Margheritas Nobre adicionadas para aproveitar a oferta.');openOrder()});
const reviews=[{text:'“A massa é leve, o molho tem gosto de tomate de verdade e o atendimento faz a gente querer voltar antes de ir embora.”',name:'Marina C.',place:'Pinheiros · Cliente da casa'},{text:'“A Trufada & Brie é simplesmente absurda. Lugar lindo, vinho bom e uma pizza que dá vontade de pedir de novo no dia seguinte.”',name:'Rafael M.',place:'Vila Madalena · Cliente da casa'},{text:'“Finalmente uma pizza com massa leve e ingredientes de verdade. Virou nosso programa favorito de domingo.”',name:'Camila R.',place:'Jardins · Cliente da casa'}];let reviewIndex=0;function showReview(){const r=reviews[reviewIndex];document.querySelector('#review-text').textContent=r.text;document.querySelector('#review-name').textContent=r.name;document.querySelector('#review-place').textContent=r.place;document.querySelector('#review-avatar').textContent=r.name[0];document.querySelector('#review-count').textContent=`0${reviewIndex+1} / 0${reviews.length}`};document.querySelector('#review-prev').addEventListener('click',()=>{reviewIndex=(reviewIndex+reviews.length-1)%reviews.length;showReview()});document.querySelector('#review-next').addEventListener('click',()=>{reviewIndex=(reviewIndex+1)%reviews.length;showReview()});

