// Product data (in a real application, this would come from a database)
const products = [
    {
        id: 1,
        name: "Emerald",
        price: 150,
        weight: 2.5,
        store: "GB Gems Store",
        origin: "Gilgit",
        image: "images/gems/emerald.jpg",
        description: "Beautiful green emerald from the mountains of Gilgit."
    },
    {
        id: 2,
        name: "Ruby",
        price: 200,
        weight: 3.0,
        store: "Hunza Gems",
        origin: "Hunza",
        image: "images/gems/ruby.jpg",
        description: "Vibrant red ruby with excellent clarity."
    },
    {
        id: 3,
        name: "Sapphire",
        price: 180,
        weight: 2.8,
        store: "Skardu Minerals",
        origin: "Skardu",
        image: "images/gems/sapphire.jpg",
        description: "Deep blue sapphire with a brilliant shine."
    },
    {
        id: 4,
        name: "Topaz",
        price: 120,
        weight: 2.2,
        store: "GB Gems Store",
        origin: "Gilgit",
        image: "images/gems/topaz.jpg",
        description: "Golden topaz with excellent transparency."
    },
    {
        id: 5,
        name: "Aquamarine",
        price: 135,
        weight: 2.7,
        store: "Hunza Gems",
        origin: "Hunza",
        image: "images/gems/aquamarine.jpg",
        description: "Light blue aquamarine with a soothing color."
    },
    {
        id: 6,
        name: "Tourmaline",
        price: 160,
        weight: 2.9,
        store: "Skardu Minerals",
        origin: "Skardu",
        image: "images/gems/tourmaline.jpg",
        description: "Multi-colored tourmaline with unique patterns."
    }
];

// Cart functionality
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Update cart count in navigation
function updateCartCount() {
    const cartCount = document.getElementById('cart-count');
    if (cartCount) {
        cartCount.textContent = cart.reduce((total, item) => total + item.quantity, 0);
    }
}

// Add product to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }
    
    saveCart();
    updateCartCount();
    alert(`${product.name} added to cart!`);
}

// Display products on the products page
function displayProducts(productsToDisplay = products) {
    const container = document.getElementById('products-container');
    if (!container) return;
    
    container.innerHTML = '';
    
    productsToDisplay.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="product-price">$${product.price}</p>
                <p>Weight: ${product.weight} carats</p>
                <p>Store: ${product.store}</p>
                <p>Origin: ${product.origin}</p>
                <button class="add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        `;
        container.appendChild(productCard);
    });
}

// Display featured products on the home page
function displayFeaturedProducts() {
    const container = document.getElementById('featured-products-container');
    if (!container) return;
    
    // Get first 3 products as featured
    const featuredProducts = products.slice(0, 3);
    
    featuredProducts.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="product-price">$${product.price}</p>
                <p>Weight: ${product.weight} carats</p>
                <p>Store: ${product.store}</p>
                <p>Origin: ${product.origin}</p>
                <button class="add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        `;
        container.appendChild(productCard);
    });
}

// Filter products
function setupFilters() {
    const originFilter = document.getElementById('origin-filter');
    const priceFilter = document.getElementById('price-filter');
    const searchInput = document.getElementById('search');
    
    if (originFilter) {
        originFilter.addEventListener('change', filterProducts);
    }
    
    if (priceFilter) {
        priceFilter.addEventListener('change', filterProducts);
    }
    
    if (searchInput) {
        searchInput.addEventListener('input', filterProducts);
    }
}

function filterProducts() {
    const originValue = document.getElementById('origin-filter').value;
    const priceValue = document.getElementById('price-filter').value;
    const searchValue = document.getElementById('search').value.toLowerCase();
    
    let filteredProducts = products;
    
    // Filter by origin
    if (originValue) {
        filteredProducts = filteredProducts.filter(product => product.origin === originValue);
    }
    
    // Filter by price
    if (priceValue) {
        if (priceValue === '0-50') {
            filteredProducts = filteredProducts.filter(product => product.price <= 50);
        } else if (priceValue === '50-100') {
            filteredProducts = filteredProducts.filter(product => product.price > 50 && product.price <= 100);
        } else if (priceValue === '100-200') {
            filteredProducts = filteredProducts.filter(product => product.price > 100 && product.price <= 200);
        } else if (priceValue === '200+') {
            filteredProducts = filteredProducts.filter(product => product.price > 200);
        }
    }
    
    // Filter by search
    if (searchValue) {
        filteredProducts = filteredProducts.filter(product => 
            product.name.toLowerCase().includes(searchValue) ||
            product.description.toLowerCase().includes(searchValue)
        );
    }
    
    displayProducts(filteredProducts);
}

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
    
    if (document.getElementById('products-container')) {
        displayProducts();
        setupFilters();
    }
    
    if (document.getElementById('featured-products-container')) {
        displayFeaturedProducts();
    }
});