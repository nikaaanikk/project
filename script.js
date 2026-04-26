// ==================== HERO RANDOM IMAGES ====================
const heroImages = [
  "https://images.unsplash.com/photo-1604382354936-07c5d2446c77?w=1400",
  "https://images.unsplash.com/photo-1565299623644-8d9a2c5e0d3e?w=1400",
  "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=1400",
  "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=1400",
  "https://images.unsplash.com/photo-1600585154340-be6161a56a9c?w=1400",
  "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1400"
];

let currentImage = 0;
function changeHero() {
  const hero = document.getElementById('home');
  currentImage = (currentImage + 1) % heroImages.length;
  hero.style.backgroundImage = `url('${heroImages[currentImage]}')`;
}
setInterval(changeHero, 6000);


const foods = [
  {id:1, name:"ცხარე პეპერონი პიცა", category:"spicy", price:15, img:"https://images.unsplash.com/photo-1604382354936-07c5d2446c77?w=800", tag:"🌶️"},
  {id:2, name:"კლასიკური ჩიზბურგერი", category:"nonspicy", price:13, img:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800", tag:""},
  {id:3, name:"ვეგანური ავოკადოს სალათა", category:"vegan", price:11, img:"https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800", tag:"🌿"},
  {id:4, name:"მექსიკური ჩილი", category:"spicy", price:16, img:"https://images.unsplash.com/photo-1598679253544-2c979d4f6a7b?w=800", tag:"🌶️"},
  {id:5, name:"კრემისებრი პასტა", category:"nonspicy", price:14, img:"https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=800", tag:""},
  {id:6, name:"ვეგანური ბურგერი", category:"vegan", price:12, img:"https://images.unsplash.com/photo-1585238341269-0d9e9c2a4b5f?w=800", tag:"🌿"},
  {id:7, name:"ცხარე ტაკო", category:"spicy", price:13, img:"https://images.unsplash.com/photo-1565299585323-38d6f7b7c5a4?w=800", tag:"🌶️"},
  {id:8, name:"გრილზე ქათამი", category:"nonspicy", price:17, img:"https://images.unsplash.com/photo-1598103442097-7d3e9c5f3a5a?w=800", tag:""},
  {id:9, name:"ვეგანური პიცა", category:"vegan", price:14, img:"https://images.unsplash.com/photo-1604382354936-07c5d2446c77?w=800", tag:"🌿"},
  {id:10, name:"ცხარე ფალაფელი", category:"spicy", price:10, img:"https://images.unsplash.com/photo-1593001874117-3d0c1f8c8c8c?w=800", tag:"🌶️"},
  {id:11, name:"ლაზანია", category:"nonspicy", price:18, img:"https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=800", tag:""},
  {id:12, name:"ვეგანური პად-თაი", category:"vegan", price:13, img:"https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800", tag:"🌿"},
  {id:13, name:"ჩილი კონ კარნე", category:"spicy", price:19, img:"https://images.unsplash.com/photo-1598679253544-2c979d4f6a7b?w=800", tag:"🌶️"},
  {id:14, name:"კლასიკური სტეიკი", category:"nonspicy", price:25, img:"https://images.unsplash.com/photo-1600585154340-be6161a56a9c?w=800", tag:""},
  {id:15, name:"ვეგანური სუში", category:"vegan", price:15, img:"https://images.unsplash.com/photo-1517248135467-2c7ed3ab7229?w=800", tag:"🌿"},
  {id:16, name:"ცხარე ფრიდ რაისი", category:"spicy", price:12, img:"https://images.unsplash.com/photo-1604382354936-07c5d2446c77?w=800", tag:"🌶️"},
  {id:17, name:"გრილზე თევზი", category:"nonspicy", price:20, img:"https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800", tag:""},
  {id:18, name:"ვეგანური ყავის ნამცხვარი", category:"vegan", price:9, img:"https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800", tag:"🌿"}
];


let filteredFoods = foods;
let currentIndex = 0;
const itemsPerPage = 6;

function renderMenu() {
  const grid = document.getElementById('menuGrid');
  const slice = filteredFoods.slice(currentIndex, currentIndex + itemsPerPage);

  slice.forEach(food => {
    const div = document.createElement('div');
    div.className = 'menu-item';
    div.innerHTML = `
      <img src="${food.img}" alt="${food.name}">
      <div class="info">
        <h3>${food.name}</h3>
        <p>${food.price} ₾</p>
        ${food.tag ? `<span class="tag ${food.category === 'spicy' ? 'spicy' : 'vegan'}">${food.tag}</span>` : ''}
        <button onclick="addToCart(${food.id})" style="margin-top:12px;width:100%;padding:10px;background:var(--primary);color:white;border:none;border-radius:8px;cursor:pointer;">კალათაში</button>
      </div>
    `;
    grid.appendChild(div);
  });

  setTimeout(() => {
    document.querySelectorAll('.menu-item').forEach((el,i) => {
      setTimeout(() => el.classList.add('visible'), i*80);
    });
  }, 50);

  
  const loadBtn = document.getElementById('loadMoreBtn');
  if (currentIndex + itemsPerPage >= filteredFoods.length) {
    loadBtn.style.display = 'none';
  } else {
    loadBtn.style.display = 'inline-block';
  }
}

function loadMoreDishes() {
  currentIndex += itemsPerPage;
  renderMenu();
}

function filterCategory(cat) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  event.target.classList.add('active');

  currentIndex = 0;
  document.getElementById('menuGrid').innerHTML = '';

  if (cat === 'all') filteredFoods = foods;
  else filteredFoods = foods.filter(f => f.category === cat);

  renderMenu();
}


let cart = JSON.parse(localStorage.getItem('cart')) || [];

function addToCart(id) {
  const food = foods.find(f => f.id === id);
  if (food) {
    cart.push(food);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCart();
    alert(`${food.name} დაემატა კალათაში!`);
  }
}

function updateCart() {
  document.getElementById('cart-count').textContent = cart.length;
  const list = document.getElementById('cart-items');
  list.innerHTML = '';
  let total = 0;

  cart.forEach(item => {
    total += item.price;
    const li = document.createElement('li');
    li.style.margin = "12px 0";
    li.textContent = `${item.name} — ${item.price} ₾`;
    list.appendChild(li);
  });
  document.getElementById('cart-total').textContent = `Total: ${total} ₾`;
}

function toggleCart() {
  document.getElementById('cart').classList.toggle('open');
}


function registerUser() {
  const name = document.getElementById('reg-name').value.trim();
  const email = document.getElementById('reg-email').value.trim();
  const password = document.getElementById('reg-password').value.trim();
  const msg = document.getElementById('reg-message');

  if (!name || !email || !password) {
    msg.style.color = 'red';
    msg.textContent = "ყველა ველი სავალდებულოა!";
    return;
  }
  if (password.length < 6) {
    msg.style.color = 'red';
    msg.textContent = "პაროლი უნდა შედგებოდეს მინიმუმ 6 სიმბოლოსგან!";
    return;
  }

  const users = JSON.parse(localStorage.getItem('users')) || [];
  users.push({name, email, password});
  localStorage.setItem('users', JSON.stringify(users));

  msg.style.color = '#4caf50';
  msg.textContent = "რეგისტრაცია წარმატებით დასრულდა! 🎉";
  
  setTimeout(() => {
    document.getElementById('reg-name').value = '';
    document.getElementById('reg-email').value = '';
    document.getElementById('reg-password').value = '';
    msg.textContent = '';
  }, 3000);
}


function loginUser() {
  const email = document.getElementById('login-email').value.trim();
  const pass = document.getElementById('login-password').value.trim();
  const msg = document.getElementById('login-message');

  const users = JSON.parse(localStorage.getItem('users')) || [];
  const user = users.find(u => u.email === email && u.password === pass);

  if (user) {
    msg.style.color = '#4caf50';
    msg.textContent = `კეთილი იყოს თქვენი მობრძანება, ${user.name}!`;
    setTimeout(() => window.location.href = "index.html", 1500);
  } else {
    msg.style.color = 'red';
    msg.textContent = "არასწორი ელფოსტა ან პაროლი";
  }
}


document.addEventListener('DOMContentLoaded', () => {
  // Hero სურათი
  document.getElementById('home').style.backgroundImage = `url('${heroImages[0]}')`;

  filteredFoods = foods;
  renderMenu();

  updateCart();
});