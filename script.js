/* ==========================================================================
   OTG PRODUCTIONS - JAVASCRIPT LOGIC
   Handles Portfolio Grid Rendering, Reordering, Shop Deep-linking, & Cart
   ========================================================================== */

// Initial Sample Data (Artworks & Shop Items)
let artworks = [
  {
    id: 'openEar',
    title: 'Open Ear',
    category: 'Surrealism', 
    medium: 'Acrylic on canvas',
    dimensions: '32" x 20"',
    year: '2023',
    price: 12345,
    image: 'images/16.jpg',
    description: 'I painted this piece as a interpretation of my emotions after my first ear surgery. I was partially deaf for most of my life, and I wore hearing aids to help that. This painting depicts the feeling of having real human hearing again after recovering from surgery. This piece also received an honorable mention at the Scholastic art and writing awards'
  },
  {
    id: 'mom',
    title: 'Mom',
    category: 'Fleeting Memories',
    medium: 'Palette Knife Acrylic on Canvas',
    dimensions: '30" x 35"',
    year: '2024',
    price: 12345,
    image: 'images/17.jpg',
    description: 'Part 1 of my Scholastic Gold Key winning portfolio titled, "Fleeting Memories". It depicts the memory of my mother helping me with my homework in our home kitchen. I took inspiration from impressionist painters and used only a palette knife to apply the paint. '
  },
  {
    id: 'billards',
    title: 'Billiards',
    category: 'Fleeting Memories',
    medium: 'Palette Knife Acrylic on Canvas',
    dimensions: '24" x 18"',
    year: '2024',
    price: 12345,
    image: 'images/7.jpeg',
    description: 'Part 2 of my Scholastic Gold Key winning portfolio titled, "Fleeting Memories". The piece depicts my father and I playing pool in the house I grew up in. I took inspiration from impressionist painters and used only a palette knife to apply the paint.'
  },
  {
    id: 'bikes',
    title: 'Bikes',
    category: 'Fleeting Memories',
    medium: 'Palette Knife Acrylic on Canvas',
    dimensions: '24" x 18"',
    year: '2024',
    price: 4500,
    image: 'images/8.jpeg',
    description: 'Part 3 of my Scholastic Gold Key winning portfolio titled, "Fleeting Memories". The piece depicts my cousin and I on the Honda mini dirtbikes that we used to ride around my back yard. I took inspiration from impressionist painters and used only a palette knife to apply the paint.'
  },
  {
    id: 'truck',
    title: 'Truck',
    category: 'Fleeting Memories',
    medium: 'Palette Knife Acrylic on Canvas',
    dimensions: '24" x 18"',
    year: '2024',
    price: 4500,
    image: 'images/5.jpeg',
    description: 'Part 4 of my Scholastic Gold Key winning portfolio titled, "Fleeting Memories". The piece depicts my first car, it was a bear up old Dodge that got me through a lot. I took inspiration from impressionist painters and used only a palette knife to apply the paint.'
  },
  {
    id: 'friends',
    title: 'Friends',
    category: 'Fleeting Memories',
    medium: 'Palette Knife Acrylic on Canvas',
    dimensions: '16" x 20"',
    year: '2024',
    price: 12345,
    image: 'images/6.jpeg',
    description: 'Part 5 of my Scholastic Gold Key winning portfolio titled, "Fleeting Memories". The piece depicts my friends and I from a very influential summer playing spikeball on the beach at sunset. I took inspiration from impressionist painters and used only a palette knife to apply the paint.'
  },
  {
    id: 'sushiFingers',
    title: 'Sushi Fingers',
    category: 'Surrealism',
    medium: 'Ink on toned paper',
    dimensions: '20" x 18"',
    year: '2023',
    price: 430,
    image: 'images/15.JPG',
    description: 'An ink cross contour drawing from my sophomore of high school'
  },
  {
    id: 'oilPastel1',
    title: 'Oil Pastel Still Life 1 ',
    category: 'Still Life',
    medium: 'Oil pastel on paper',
    dimensions: '18" x 24"',
    year: '2026',
    price: 960,
    image: 'images/14.jpg',
    description: 'An oil pastel still life piece created during my freshman year of college'
  },
  {
    id: 'charcoal1',
    title: 'Charcoal Still Life 1',
    category: 'Still Life',
    medium: 'Charcoal on green toned paper',
    dimensions: '18" x 24"',
    year: '2022',
    price: 430,
    image: 'images/13.JPG',
    description: 'A charcoal still life piece created during my freshman year of high school'
  },
  {
    id: 'scrolling',
    title: 'Scrolling',
    category: 'Realism',
    medium: 'Charcoal on paper',
    dimensions: '18" x 24"',
    year: '2025',
    price: 1250,
    image: 'images/12.JPG',
    description: 'commentary on the affect social media, cell phones, and other parts of the modern digital age have on the creative process. This piece was selected to be in a student art exhibition at Miami University titled, "Self in The Digital Age". The piece was also voted second place prize winner in the exhibition'
  },
   {
    id: 'charcoal2',
    title: 'Charcoal Still Life 2',
    category: 'Still Life',
    medium: 'Charcoal on paper',
    dimensions: '24" x 18"',
    year: '2025',
    price: 430,
    image: 'images/11.JPG',
    description: 'A charcoal still life piece created during my freshman year of college'
   },
  {
    id: 'charcoal3',
    title: 'Charcoal Still Life 3',
    category: 'Still Life',
    medium: 'Charcoal on paper',
    dimensions: '24" x 18"',
    year: '2025',
    price: 430,
    image: 'images/9.JPG',
    description: 'A charcoal still life piece created during my freshman year of college'
   },
  {
    id: 'graphite1',
    title: 'Graphite Still Life 1',
    category: 'Still Life',
    medium: 'Graphite on paper',
    dimensions: '11" x 14"',
    year: '2025',
    price: 430,
    image: 'images/10.JPG',
    description: 'A charcoal still life piece created during my freshman year of college'
   },
  {
    id: 'oil1',
    title: 'Oil Still Life 1',
    category: 'Still Life',
    medium: 'Oil paint on paper',
    dimensions: '11" x 14"',
    year: '2026',
    price: 430,
    image: 'images/18.jpg',
    description: 'An oil painting still life piece created during my sophomore year of college'
   },
  {
    id: 'oil2',
    title: 'Oil Still Life 2',
    category: 'Still Life',
    medium: 'Oil paint on paper',
    dimensions: '14" x 11"',
    year: '2026',
    price: 430,
    image: 'images/19.JPG',
    description: 'An oil painting still life piece created during my sophomore year of college'
   },
  {
    id: 'cleanBreak',
    title: 'Clean Break',
    category: 'Surrealism',
    medium: 'Oil pastel and paint marker on paper',
    dimensions: '30" x "22',
    year: '2026',
    price: 1250,
    image: 'images/20.JPG',
    description: 'This was a drawing project created for a figure drawing class in college, the goal was the uniquely capture a figure in motion and in context. I love the bold colors and contrast of this piece'
   },
  {
    id: 'oil3',
    title: 'Oil Still Life 3',
    category: 'Still Life',
    medium: 'Oil paint on canvas',
    dimensions: '24" x 18"',
    year: '2026',
    price: 12345,
    image: 'images/21.JPG',
    description: 'An oil painting still life piece created during my sophomore year of college'
   },
  {
    id: 'abstract1',
    title: 'Abstract Experiment 1',
    category: 'Abstract',
    medium: 'Digital',
    dimensions: 'varies',
    year: '2022',
    price: 20,
    image: 'images/2.jpg',
    description: 'An abstract digital design experiment, available in prints'
   },
  {
    id: 'abstract2',
    title: 'Abstract Experiment 1',
    category: 'Abstract',
    medium: 'Digital',
    dimensions: 'varies',
    year: '2022',
    price: 20,
    image: 'images/4.jpg',
    description: 'An abstract digital design experiment, available in prints'
   },
  {
    id: 'abstract3',
    title: 'Abstract Experiment 1',
    category: 'Abstract',
    medium: 'Digital',
    dimensions: 'varies',
    year: '2022',
    price: 20,
    image: 'images/3.jpg',
    description: 'An abstract digital design experiment, available in prints'
   },
  {
    id: 'abstract4',
    title: 'Abstract Experiment 1',
    category: 'Abstract',
    medium: 'Digital',
    dimensions: 'varies',
    year: '2022',
    price: 20,
    image: 'images/1.jpg',
    description: 'An abstract digital design experiment, available in prints'
   },
  
];

let cart = [];
let reorderMode = false;
let currentPortfolioFilter = 'all';
let currentShopFilter = 'all';

// Initialize on DOM Load
document.addEventListener('DOMContentLoaded', () => {
  renderPinterestGrid();
  renderShopGrid();
  updateCartUI();
});

// Navigation Switcher
function switchTab(tabId) {
  document.querySelectorAll('.page-section').forEach(sec => sec.classList.remove('active'));
  document.querySelectorAll('.nav-link').forEach(btn => btn.classList.remove('active'));

  const targetSection = document.getElementById(`page-${tabId}`);
  const targetNav = document.getElementById(`nav-${tabId}`);

  if (targetSection) targetSection.classList.add('active');
  if (targetNav) targetNav.classList.add('active');

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// RENDER PINTEREST-STYLE MASONRY GALLERY
function renderPinterestGrid() {
  const grid = document.getElementById('pinterestGrid');
  grid.innerHTML = '';

  const filtered = currentPortfolioFilter === 'all' 
    ? artworks 
    : artworks.filter(a => a.category.toLowerCase() === currentPortfolioFilter.toLowerCase());

  filtered.forEach((art, index) => {
    const card = document.createElement('div');
    card.className = 'pin-card';

    card.innerHTML = `
      <div class="pin-image-wrapper" onclick="openDetailModal('${art.id}')">
        <img src="${art.image}" alt="${art.title}" loading="lazy">
        <div class="pin-overlay">
          <div class="pin-top-bar">
            <span class="pin-badge">${art.category}</span>
          </div>
          <div class="pin-bottom-bar">
            <button class="btn-pin-action" onclick="event.stopPropagation(); linkToShopProduct('${art.id}')">
              <i class="fa-solid fa-cart-shopping"></i> Buy in Shop
            </button>
          </div>
        </div>
      </div>
      
      <div class="pin-meta">
        <h3 class="pin-title">${art.title}</h3>
        <p class="pin-subtext">${art.medium} • ${art.dimensions}</p>
      </div>

      ${reorderMode ? `
        <div class="reorder-controls">
          <button class="reorder-btn" onclick="moveArtwork(${index}, -1)" ${index === 0 ? 'disabled style="opacity:0.3"' : ''}>
            <i class="fa-solid fa-chevron-left"></i> Move Up
          </button>
          <button class="reorder-btn" onclick="moveArtwork(${index}, 1)" ${index === filtered.length - 1 ? 'disabled style="opacity:0.3"' : ''}>
            Move Down <i class="fa-solid fa-chevron-right"></i>
          </button>
        </div>
      ` : ''}
    `;

    grid.appendChild(card);
  });
}

// Portfolio Filter
function filterPortfolio(cat) {
  currentPortfolioFilter = cat;
  document.querySelectorAll('#portfolioFilterBar .pill').forEach(pill => {
    pill.classList.toggle('active', pill.innerText.toLowerCase().includes(cat.toLowerCase()) || (cat === 'all' && pill.innerText.includes('All')));
  });
  renderPinterestGrid();
}

// Toggle Reorder Mode
function toggleReorderMode() {
  reorderMode = !reorderMode;
  document.getElementById('reorderBtnText').innerText = reorderMode ? 'Done Reordering' : 'Reorder Pins';
  document.getElementById('reorderToggleBtn').classList.toggle('btn-primary', reorderMode);
  renderPinterestGrid();
}

// Move Artwork Position in Array
function moveArtwork(index, direction) {
  const newIndex = index + direction;
  if (newIndex < 0 || newIndex >= artworks.length) return;
  
  const temp = artworks[index];
  artworks[index] = artworks[newIndex];
  artworks[newIndex] = temp;

  renderPinterestGrid();
}

// RENDER SHOP PAGE
function renderShopGrid() {
  const grid = document.getElementById('shopGrid');
  grid.innerHTML = '';

  artworks.forEach(art => {
    // Generate Product Card
    const card = document.createElement('div');
    card.className = 'product-card';
    card.id = `product-${art.id}`;

    card.innerHTML = `
      <img src="${art.image}" alt="${art.title}" class="product-img">
      <div class="product-details">
        <h3 class="product-title">${art.title}</h3>
        <div class="product-price">$${art.price.toFixed(2)}</div>
        
        <select class="variant-select" id="variant-${art.id}">
          <option value="original">Original Painting ($${art.price})</option>
          <option value="print-16x20">Archival Print (16" x 20") - $120.00</option>
          <option value="print-24x36">Archival Print (24" x 36") - $220.00</option>
          <option value="merch-tee">Studio Heavyweight Tee - $48.00</option>
        </select>

        <button class="btn btn-primary btn-full" onclick="addToCartFromShop('${art.id}')">
          <i class="fa-solid fa-plus"></i> Add to Cart
        </button>
      </div>
    `;

    grid.appendChild(card);
  });
}

// Filter Shop
function filterShop(type) {
  currentShopFilter = type;
  renderShopGrid();
}

// DEEP LINKING: Portfolio Artwork -> Shop Item
function linkToShopProduct(artId) {
  closeDetailModal();
  switchTab('shop');

  setTimeout(() => {
    const el = document.getElementById(`product-${artId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el.classList.add('highlight-flash');
      setTimeout(() => el.classList.remove('highlight-flash'), 2000);
    }
  }, 200);
}

// MODAL CONTROLS
function openDetailModal(artId) {
  const art = artworks.find(a => a.id === artId);
  if (!art) return;

  document.getElementById('modalImg').src = art.image;
  document.getElementById('modalTitle').innerText = art.title;
  document.getElementById('modalCategory').innerText = art.category;
  document.getElementById('modalMedium').innerText = art.medium;
  document.getElementById('modalDimensions').innerText = art.dimensions;
  document.getElementById('modalDescription').innerText = art.description;

  document.getElementById('modalShopBtn').onclick = () => linkToShopProduct(art.id);

  document.getElementById('detailModal').classList.add('active');
}

function closeDetailModal() {
  document.getElementById('detailModal').classList.remove('active');
}

function openAddModal() {
  document.getElementById('addModal').classList.add('active');
}

function closeAddModal() {
  document.getElementById('addModal').classList.remove('active');
}

// ADD NEW ARTWORK DYNAMICALLY
function handleAddArtwork(event) {
  event.preventDefault();

  const newArt = {
    id: 'art-' + Date.now(),
    title: document.getElementById('newTitle').value,
    category: document.getElementById('newCategory').value,
    medium: document.getElementById('newMedium').value || 'Mixed Media',
    dimensions: document.getElementById('newDimensions').value || 'Custom Size',
    year: '2026',
    price: parseFloat(document.getElementById('newPrice').value) || 500,
    image: document.getElementById('newImgUrl').value,
    description: document.getElementById('newDesc').value || 'New studio addition.'
  };

  artworks.unshift(newArt);
  renderPinterestGrid();
  renderShopGrid();

  closeAddModal();
  document.getElementById('addArtworkForm').reset();
}

// SHOPPING CART SYSTEM
function addToCartFromShop(artId) {
  const art = artworks.find(a => a.id === artId);
  const variantSelect = document.getElementById(`variant-${artId}`);
  const selectedVariantText = variantSelect.options[variantSelect.selectedIndex].text;

  let price = art.price;
  if (variantSelect.value === 'print-16x20') price = 120;
  if (variantSelect.value === 'print-24x36') price = 220;
  if (variantSelect.value === 'merch-tee') price = 48;

  cart.push({
    title: art.title,
    variant: selectedVariantText,
    price: price,
    image: art.image
  });

  updateCartUI();
  toggleCartDrawer(true);
}

function updateCartUI() {
  document.getElementById('cartBadge').innerText = cart.length;

  const container = document.getElementById('cartItemsContainer');
  container.innerHTML = '';

  let total = 0;

  if (cart.length === 0) {
    container.innerHTML = '<p style="color:var(--text-muted); text-align:center; margin-top:2rem;">Your cart is currently empty.</p>';
  } else {
    cart.forEach((item, idx) => {
      total += item.price;
      const div = document.createElement('div');
      div.className = 'cart-item';
      div.innerHTML = `
        <img src="${item.image}" alt="Cart item">
        <div class="cart-item-info">
          <h4>${item.title}</h4>
          <p style="font-size:0.75rem; color:var(--text-muted);">${item.variant}</p>
          <span class="cart-item-price">$${item.price.toFixed(2)}</span>
        </div>
      `;
      container.appendChild(div);
    });
  }

  document.getElementById('cartSubtotal').innerText = `$${total.toFixed(2)}`;
}

function toggleCartDrawer(forceOpen = false) {
  const drawer = document.getElementById('cartDrawer');
  const overlay = document.getElementById('cartDrawerOverlay');

  if (forceOpen) {
    drawer.classList.add('open');
    overlay.classList.add('active');
  } else {
    drawer.classList.toggle('open');
    overlay.classList.toggle('active');
  }
}

function checkoutSimulate() {
  if (cart.length === 0) {
    alert('Your cart is empty!');
    return;
  }
  alert('Thank you for your order! This concludes the studio checkout demonstration.');
  cart = [];
  updateCartUI();
  toggleCartDrawer();
}