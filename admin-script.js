const ADMIN_PASSWORD = 'allidrew04';

function adminLogin() {
    if (document.getElementById('password-input').value === ADMIN_PASSWORD) {
        localStorage.setItem('admin_logged_in', 'true');
        document.getElementById('login-screen').style.display = 'none';
        document.getElementById('admin-dashboard').style.display = 'block';
        loadProducts();
    } else {
        alert('Incorrect password');
        document.getElementById('password-input').value = '';
    }
}

function adminLogout() {
    localStorage.removeItem('admin_logged_in');
    document.getElementById('login-screen').style.display = 'flex';
    document.getElementById('admin-dashboard').style.display = 'none';
}

const API_URL = 'https://lysdewy-shop.onrender.com';

function loadProducts() {
     fetch(API_URL + '/api/products')
         .then(r => r.text())
         .then(text => {
             try {
                 const products = text ? JSON.parse(text) : [];
                 const tbody = document.getElementById('products-tbody');
                 tbody.innerHTML = '';
                 
                 products.forEach(p => {
                     const tr = document.createElement('tr');
                     tr.innerHTML = '<td>' + p.id + '</td><td>' + (p.image ? '<img src="' + p.image + '" style="max-width:50px">' : '-') + '</td><td>' + p.name + '</td><td>' + (p.category || '') + '</td><td>₱' + parseFloat(p.price).toFixed(2) + '</td><td>' + (p.condition || '') + '</td><td>' + (p.description || '') + '</td><td>' + (p.badge || '') + '</td><td><button onclick="deleteProduct(' + p.id + ')" class="delete-btn">Delete</button></td>';
                     tbody.appendChild(tr);
                 });
                 
                 document.getElementById('total-products').textContent = products.length;
                 document.getElementById('books-count').textContent = products.filter(p => p.category === 'books').length;
                 document.getElementById('clothing-count').textContent = products.filter(p => p.category === 'clothing').length;
                 document.getElementById('electronics-count').textContent = products.filter(p => p.category === 'electronics').length;
             } catch (e) {
                 console.error('Parse error:', e, 'Text:', text);
             }
         });
}

document.getElementById('product-form').addEventListener('submit', function(e) {
     e.preventDefault();
     
     const name = document.getElementById('product-name').value;
     if (!name) {
         alert('Product name required');
         return;
     }
     
     const formData = new FormData();
     formData.append('name', name);
     formData.append('category', document.getElementById('product-category').value);
     formData.append('price', document.getElementById('product-price').value);
     formData.append('condition', document.getElementById('product-condition').value);
     formData.append('description', document.getElementById('product-description').value);
     formData.append('featured', document.getElementById('product-featured').value);
     formData.append('badge', document.getElementById('product-badge').value);
     
     const imageFile = document.getElementById('product-image').files[0];
     if (imageFile) {
         formData.append('image', imageFile);
     }
     
     console.log('About to POST to /api/products');
     
     fetch(API_URL + '/api/products', {
         method: 'POST',
         body: formData
     })
     .then(r => {
         console.log('Got response, status:', r.status);
         return r.text();
     })
     .then(text => {
         console.log('Response text:', text);
         console.log('Calling loadProducts now');
         alert('Product added!');
         document.getElementById('product-form').reset();
         loadProducts();
     })
     .catch(e => {
         console.error('Fetch error:', e);
         alert('Error: ' + e.message);
     });
});

function deleteProduct(id) {
     if (confirm('Delete?')) {
         fetch(API_URL + '/api/products/' + id, { method: 'DELETE' })
             .then(r => r.text())
             .then(text => {
                 if (text) {
                     const res = JSON.parse(text);
                     if (res.success) loadProducts();
                 }
             });
     }
}

function closeEditModal() {
     document.getElementById('edit-modal').style.display = 'none';
}

document.getElementById('edit-form').addEventListener('submit', function(e) {
     e.preventDefault();
});

window.addEventListener('load', function() {
     if (localStorage.getItem('admin_logged_in') === 'true') {
         document.getElementById('login-screen').style.display = 'none';
         document.getElementById('admin-dashboard').style.display = 'block';
         loadProducts();
     }
});

document.addEventListener('keydown', function(e) {
     if (e.key === 'Enter' && document.getElementById('password-input').value) {
         adminLogin();
     }
});
