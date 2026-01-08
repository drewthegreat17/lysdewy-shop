// Modal functions
function openAboutModal() {
    document.getElementById('about-modal').classList.add('active');
}

function closeAboutModal() {
    document.getElementById('about-modal').classList.remove('active');
}

// Close modal when pressing Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeAboutModal();
    }
});

// Modal functions
function openAboutModal() {
    document.getElementById('about-modal').classList.add('active');
}

function closeAboutModal() {
    document.getElementById('about-modal').classList.remove('active');
}

// Close modal when pressing Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeAboutModal();
    }
});

// Load products from API
let products = [];
const API_URL = 'https://lysdewy-shop.onrender.com';

function loadProductsFromStorage() {
     fetch(API_URL + '/api/products')
         .then(r => r.json())
         .then(data => {
             products = data;
             renderProducts();
         })
         .catch(e => {
             console.error('Failed to load products:', e);
             products = [];
             renderProducts();
         });
}

let currentCategory = 'all';
let currentSort = 'newest';
let searchTerm = '';
let filterCondition = '';

// Initialize
document.addEventListener('DOMContentLoaded', () => {
     loadProductsFromStorage();
     attachEventListeners();
});

function attachEventListeners() {
     // Category buttons
     document.querySelectorAll('.category-btn').forEach(btn => {
         btn.addEventListener('click', (e) => {
             document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
             e.target.classList.add('active');
             currentCategory = e.target.dataset.category;
             renderProducts();
         });
     });

     // Search input
     document.getElementById('search-input').addEventListener('input', (e) => {
         searchTerm = e.target.value.toLowerCase();
         renderProducts();
     });

     // Sort select
     document.getElementById('sort-select').addEventListener('change', (e) => {
         currentSort = e.target.value;
         renderProducts();
     });

     // Featured section buttons
     document.querySelectorAll('.featured-btn').forEach(btn => {
         btn.addEventListener('click', (e) => {
             const featured = e.target.dataset.featured;
             const filtered = products.filter(p => p.featured === featured);
             renderFeaturedProducts(filtered, featured);
         });
     });
}

function renderFeaturedProducts(items, featuredType) {
     const grid = document.getElementById('products-grid');
     grid.innerHTML = '';

     if (items.length === 0) {
         grid.innerHTML = `<div class="empty-state"><h2>No ${featuredType} items</h2><p>Check back soon!</p></div>`;
         return;
     }

     items.forEach(product => {
         const card = document.createElement('div');
         card.className = 'product-card';
         let badgeHtml = '';
         if (product.badge) {
             badgeHtml = `<div class="badge">${product.badge}</div>`;
         }
         card.innerHTML = `
             <div class="product-image">
                 ${badgeHtml}
                 <img src="${product.image || 'PICTURES/placeholder.jpg'}" alt="${product.name}" class="product-img">
             </div>
             <div class="product-info">
                 <h3>${product.name}</h3>
                 <span class="product-category">${product.category}</span>
                 <div class="product-price">₱${parseFloat(product.price).toFixed(2)}</div>
                 <div class="product-description">${product.description}</div>
                 <div class="product-condition">✓ ${product.condition}</div>
             </div>
         `;
         grid.appendChild(card);
     });
}

function filterByCondition(condition) {
    filterCondition = condition;
    renderProducts();
}

function getFilteredProducts() {
    let filtered = products;

    // Filter by category
    if (currentCategory !== 'all') {
        filtered = filtered.filter(p => p.category === currentCategory);
    }

    // Filter by search term
    if (searchTerm) {
        filtered = filtered.filter(p => 
            p.name.toLowerCase().includes(searchTerm) ||
            p.description.toLowerCase().includes(searchTerm)
        );
    }

    // Filter by condition
    if (filterCondition) {
        filtered = filtered.filter(p => p.condition === filterCondition);
    }

    return filtered;
}

function getSortedProducts(items) {
    const sorted = [...items];

    switch(currentSort) {
         case 'price-low':
             sorted.sort((a, b) => parseFloat(a.price) - parseFloat(b.price));
             break;
         case 'price-high':
             sorted.sort((a, b) => parseFloat(b.price) - parseFloat(a.price));
             break;
        case 'name':
            sorted.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'newest':
        default:
            sorted.sort((a, b) => b.id - a.id);
            break;
    }

    return sorted;
}

function renderProducts() {
    const grid = document.getElementById('products-grid');
    const filterInfo = document.getElementById('filter-info');

    // Get filtered products
    let filtered = getFilteredProducts();

    // Get sorted products
    let sorted = getSortedProducts(filtered);

    // Update filter info
    let infoText = `Showing ${sorted.length} item${sorted.length !== 1 ? 's' : ''}`;
    if (currentCategory !== 'all') {
        infoText += ` in ${currentCategory}`;
    }
    if (searchTerm) {
        infoText += ` matching "${searchTerm}"`;
    }
    filterInfo.textContent = infoText;

    // Clear grid
    grid.innerHTML = '';

    if (sorted.length === 0) {
        grid.innerHTML = '<div class="empty-state"><h2>No items found</h2><p>Try adjusting your search or filters.</p></div>';
        return;
    }

    // Render products
    sorted.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        let badgeHtml = '';
        if (product.badge) {
            badgeHtml = `<div class="badge">${product.badge}</div>`;
        }
        card.innerHTML = `
             <div class="product-image">
                 ${badgeHtml}
                 <img src="${product.image || 'PICTURES/placeholder.jpg'}" alt="${product.name}" class="product-img">
             </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <span class="product-category">${product.category}</span>
                <div class="product-price">₱${parseFloat(product.price).toFixed(2)}</div>
                <div class="product-description">${product.description}</div>
                <div class="product-condition">✓ ${product.condition}</div>
            </div>
        `;
        grid.appendChild(card);
    });
}
