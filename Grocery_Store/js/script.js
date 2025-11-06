// Search button toggle
const searchForm = document.querySelector('.search-form');
const searchBtn = document.querySelector('#search-btn');

searchBtn.addEventListener('click', () => {
  searchForm.classList.toggle('active');
});



const searchBox = document.getElementById('search-box');
const products = document.querySelectorAll('.product-box');
const productContainer = document.getElementById('productContainer');

searchBox.addEventListener('input', () => {
  const query = searchBox.value.toLowerCase().trim();
  let found = false;

  products.forEach(product => {
    const name = product.getAttribute('data-name').toLowerCase();
    if (name.includes(query)) {
      product.style.display = 'block';
      found = true;
    } else {
      product.style.display = 'none';
    }
  });

  const noResult = document.getElementById('noResult');
  if (!found) {
    if (!noResult) {
      const msg = document.createElement('p');
      msg.id = 'noResult';
      msg.textContent = 'No products found';
      msg.style.textAlign = 'center';
      msg.style.marginTop = '20px';
      productContainer.appendChild(msg);
    }
    productContainer.classList.remove('filtered');
  } else {
    if (noResult) noResult.remove();
    productContainer.classList.add('filtered');
  }

  if (query === '') {
    productContainer.classList.remove('filtered');
  }
});

document.querySelectorAll('.categories .btn').forEach(btn => {
  btn.addEventListener('click', e => {
    e.preventDefault();
    document.querySelector('#products').scrollIntoView({ behavior: 'smooth' });
  });
});

// Add to Cart functionality
document.querySelectorAll('.product-box .btn').forEach(button => {
  button.addEventListener('click', e => {
    e.preventDefault();

    const productBox = button.closest('.product-box');
    const name = productBox.querySelector('h3').textContent;
    const price = parseFloat(productBox.querySelector('p').textContent.replace('$', ''));
    const image = productBox.querySelector('img').src;

    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existing = cart.find(item => item.name === name);

    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ name, price, image, quantity: 1 });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();

    alert(`${name} added to cart!`);
  });
});

// Update cart count in navbar
function updateCartCount() {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Find the cart icon button
  const cartIcon = document.querySelector('#cart-btn');

  if (!cartIcon) return;

  // Check if a badge already exists
  let badge = cartIcon.querySelector('.cart-count');

  if (!badge) {
    badge = document.createElement('span');
    badge.className = 'cart-count';
    badge.style.position = 'absolute';
    badge.style.top = '-6px';
    badge.style.right = '-6px';
    badge.style.background = '#ff6600';
    badge.style.color = '#fff';
    badge.style.borderRadius = '50%';
    badge.style.padding = '2px 6px';
    badge.style.fontSize = '12px';
    badge.style.fontWeight = 'bold';
    badge.style.lineHeight = '1';
    badge.style.minWidth = '18px';
    badge.style.textAlign = 'center';
    badge.style.zIndex = '10';
    cartIcon.style.position = 'relative'; // ensures positioning
    cartIcon.appendChild(badge);
  }

  badge.textContent = count;
}


// Show initial cart count
updateCartCount();