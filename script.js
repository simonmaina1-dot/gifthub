// Gifthub Clothing - JavaScript for Product Management

document.addEventListener('DOMContentLoaded', function() {
    const productGrid = document.getElementById('product-grid');
    const flashSalesGrid = document.getElementById('flash-sales-grid');
    const newInStockGrid = document.getElementById('new-in-stock-grid');
    const adminToggle = document.getElementById('admin-toggle');
    const adminSection = document.getElementById('admin-section');
    const addProductForm = document.getElementById('add-product-form');
    const loginModal = document.getElementById('login-modal');
    const loginForm = document.getElementById('login-form');
    const closeBtn = document.querySelector('.close');
    const logoutBtn = document.getElementById('logout-btn');
    const navLinks = document.querySelectorAll('nav a');
    const productCount = document.getElementById('product-count');
    const clearAllBtn = document.getElementById('clear-all-btn');
    const categoryFilter = document.getElementById('category-filter');
    const editModal = document.getElementById('edit-modal');
    const editCloseBtn = document.getElementById('edit-close');
    const editProductForm = document.getElementById('edit-product-form');
    const confirmModal = document.getElementById('confirm-modal');
    const confirmCloseBtn = document.getElementById('confirm-close');
    const confirmYesBtn = document.getElementById('confirm-yes');
    const confirmNoBtn = document.getElementById('confirm-no');
    const confirmMessage = document.getElementById('confirm-message');
    const confirmIndexInput = document.getElementById('confirm-index');
    const confirmTypeInput = document.getElementById('confirm-type');

    let isLoggedIn = false;

    // Initial products with categories
    const initialProducts = [
        { name: 'T-Shirt', price: 20.00, category: 'T-Shirts', image: 'images/prod 1.jpeg' },
        { name: 'Jeans', price: 50.00, category: 'Jeans', image: 'images/prod 2.jpeg' },
        { name: 'Jacket', price: 80.00, category: 'Jackets', image: 'images/prod 3.jpeg' },
        { name: 'Dress', price: 60.00, category: 'Dresses', image: 'images/prod 4.jpeg' }
    ];

    // Load products from localStorage or use initial
    let products = JSON.parse(localStorage.getItem('gifthub-products')) || initialProducts;

    // Function to save products to localStorage
    function saveProducts() {
        localStorage.setItem('gifthub-products', JSON.stringify(products));
    }

    // Function to update product count
    function updateProductCount() {
        productCount.textContent = `Total Products: ${products.length}`;
    }

    // Function to get admin button group HTML
    function getAdminButtonGroup(index) {
        return `
            <div class="admin-btn-group">
                <button class="edit-btn" data-index="${index}">Edit</button>
                <button class="remove-btn" data-index="${index}">Remove</button>
            </div>
        `;
    }

    // Function to display products in main section
    function displayProducts() {
        if (!productGrid) return;
        
        productGrid.innerHTML = '';
        const filter = categoryFilter ? categoryFilter.value : 'all';
        const filteredProducts = filter === 'all' ? products : products.filter(p => p.category === filter);
        
        if (filteredProducts.length === 0) {
            productGrid.innerHTML = '<p class="no-products">No products found in this category.</p>';
            return;
        }
        
        filteredProducts.forEach((product, index) => {
            const actualIndex = products.indexOf(product);
            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            productCard.innerHTML = `
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <span class="category-badge">${product.category}</span>
                <p>$${product.price.toFixed(2)}</p>
                ${adminSection.classList.contains('hidden') ? '' : getAdminButtonGroup(actualIndex)}
            `;
            productGrid.appendChild(productCard);
        });

        // Add event listeners to edit buttons
        document.querySelectorAll('.product-grid .edit-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const index = parseInt(this.getAttribute('data-index'));
                openEditModal(index);
            });
        });

        // Add event listeners to remove buttons
        document.querySelectorAll('.product-grid .remove-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const index = parseInt(this.getAttribute('data-index'));
                openConfirmModal(index, 'delete');
            });
        });
    }

    // Function to display flash sales (show first 2 products)
    function displayFlashSales() {
        if (!flashSalesGrid) return;
        
        flashSalesGrid.innerHTML = '';
        const flashProducts = products.slice(0, 2);
        
        if (flashProducts.length === 0) {
            flashSalesGrid.innerHTML = '<p class="no-products">No flash sale products available.</p>';
            return;
        }
        
        flashProducts.forEach((product, index) => {
            const actualIndex = products.indexOf(product);
            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            productCard.innerHTML = `
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <span class="category-badge">${product.category}</span>
                <p class="sale-price">$${product.price.toFixed(2)}</p>
                <span class="sale-badge">SALE!</span>
                ${adminSection.classList.contains('hidden') ? '' : getAdminButtonGroup(actualIndex)}
            `;
            flashSalesGrid.appendChild(productCard);
        });

        // Add event listeners to edit buttons in flash sales
        document.querySelectorAll('#flash-sales-grid .edit-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const index = parseInt(this.getAttribute('data-index'));
                openEditModal(index);
            });
        });

        // Add event listeners to remove buttons in flash sales
        document.querySelectorAll('#flash-sales-grid .remove-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const index = parseInt(this.getAttribute('data-index'));
                openConfirmModal(index, 'delete');
            });
        });
    }

    // Function to display new in stock (show last 2 products)
    function displayNewInStock() {
        if (!newInStockGrid) return;
        
        newInStockGrid.innerHTML = '';
        const newProducts = products.slice(-2);
        
        if (newProducts.length === 0) {
            newInStockGrid.innerHTML = '<p class="no-products">No new products available.</p>';
            return;
        }
        
        newProducts.forEach((product) => {
            const actualIndex = products.indexOf(product);
            const productCard = document.createElement('div');
            productCard.className = 'product-card new-badge';
            productCard.innerHTML = `
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <span class="category-badge">${product.category}</span>
                <p>$${product.price.toFixed(2)}</p>
                <span class="new-item-badge">NEW!</span>
                ${adminSection.classList.contains('hidden') ? '' : getAdminButtonGroup(actualIndex)}
            `;
            newInStockGrid.appendChild(productCard);
        });

        // Add event listeners to edit buttons in new in stock
        document.querySelectorAll('#new-in-stock-grid .edit-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const index = parseInt(this.getAttribute('data-index'));
                openEditModal(index);
            });
        });

        // Add event listeners to remove buttons in new in stock
        document.querySelectorAll('#new-in-stock-grid .remove-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const index = parseInt(this.getAttribute('data-index'));
                openConfirmModal(index, 'delete');
            });
        });
    }

    // Function to open edit modal
    function openEditModal(index) {
        const product = products[index];
        document.getElementById('edit-product-index').value = index;
        document.getElementById('edit-product-name').value = product.name;
        document.getElementById('edit-product-price').value = product.price;
        document.getElementById('edit-product-category').value = product.category;
        document.getElementById('edit-product-image').value = product.image;
        editModal.classList.remove('hidden');
    }

    // Function to close edit modal
    function closeEditModal() {
        editModal.classList.add('hidden');
    }

    // Function to open confirm modal
    function openConfirmModal(index, type) {
        confirmIndexInput.value = index;
        confirmTypeInput.value = type;
        
        if (type === 'clearall') {
            confirmMessage.textContent = 'Are you sure you want to delete ALL products? This action cannot be undone!';
        } else {
            confirmMessage.textContent = `Are you sure you want to delete "${products[index].name}"?`;
        }
        
        confirmModal.classList.remove('hidden');
    }

    // Function to close confirm modal
    function closeConfirmModal() {
        confirmModal.classList.add('hidden');
    }

    // Navbar smooth scrolling event listeners
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Admin toggle
    adminToggle.addEventListener('click', function() {
        if (isLoggedIn) {
            adminSection.classList.toggle('hidden');
            displayProducts(); // Re-display to show/hide admin buttons
        } else {
            loginModal.classList.remove('hidden');
        }
    });

    // Login form submission
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;

        if (username === 'Tioshi123' && password === 'Tioshi123') {
            isLoggedIn = true;
            loginModal.classList.add('hidden');
            adminSection.classList.remove('hidden');
            updateProductCount();
            displayProducts();
            loginForm.reset();
        } else {
            alert('Invalid credentials');
        }
    });

    // Close modal
    closeBtn.addEventListener('click', function() {
        loginModal.classList.add('hidden');
    });

    // Close modal when clicking outside
    window.addEventListener('click', function(e) {
        if (e.target === loginModal) {
            loginModal.classList.add('hidden');
        }
    });

    // Close edit modal
    editCloseBtn.addEventListener('click', closeEditModal);
    window.addEventListener('click', function(e) {
        if (e.target === editModal) {
            closeEditModal();
        }
    });

    // Close confirm modal
    confirmCloseBtn.addEventListener('click', closeConfirmModal);
    window.addEventListener('click', function(e) {
        if (e.target === confirmModal) {
            closeConfirmModal();
        }
    });

    // Confirm yes button
    confirmYesBtn.addEventListener('click', function() {
        const index = parseInt(confirmIndexInput.value);
        const type = confirmTypeInput.value;
        
        if (type === 'clearall') {
            products = [];
            alert('All products have been deleted.');
        } else {
            const productName = products[index].name;
            products.splice(index, 1);
            alert(`${productName} has been deleted.`);
        }
        
        saveProducts();
        updateProductCount();
        displayProducts();
        displayFlashSales();
        displayNewInStock();
        closeConfirmModal();
    });

    // Confirm no button
    confirmNoBtn.addEventListener('click', closeConfirmModal);

    // Logout
    logoutBtn.addEventListener('click', function() {
        isLoggedIn = false;
        adminSection.classList.add('hidden');
        displayProducts();
    });

    // Clear all products
    clearAllBtn.addEventListener('click', function() {
        openConfirmModal(0, 'clearall');
    });

    // Category filter
    categoryFilter.addEventListener('change', function() {
        displayProducts();
    });

    // Add product form submission
    addProductForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('product-name').value;
        const price = parseFloat(document.getElementById('product-price').value);
        const category = document.getElementById('product-category').value;
        const image = document.getElementById('product-image').value;

        if (name && price && category && image) {
            products.push({ name, price, category, image });
            saveProducts();
            updateProductCount();
            displayProducts();
            displayFlashSales();
            displayNewInStock();
            addProductForm.reset();
            alert(`${name} has been added successfully!`);
        }
    });

    // Edit product form submission
    editProductForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const index = parseInt(document.getElementById('edit-product-index').value);
        const name = document.getElementById('edit-product-name').value;
        const price = parseFloat(document.getElementById('edit-product-price').value);
        const category = document.getElementById('edit-product-category').value;
        const image = document.getElementById('edit-product-image').value;

        if (name && price && category && image) {
            products[index] = { name, price, category, image };
            saveProducts();
            displayProducts();
            displayFlashSales();
            displayNewInStock();
            closeEditModal();
            alert(`${name} has been updated successfully!`);
        }
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            loginModal.classList.add('hidden');
            editModal.classList.add('hidden');
            confirmModal.classList.add('hidden');
        }
    });

    // Initial display
    updateProductCount();
    displayProducts();
    displayFlashSales();
    displayNewInStock();
});

