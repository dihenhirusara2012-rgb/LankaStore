// Sample Data
const defaultProducts = [
    { id: 1, name: "Premium Wireless Headphones - Noise Cancelling", price: 12500, discount: 15, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800", limited: true, flash: true, featured: true },
    { id: 2, name: "Smart Watch Series 7 - Midnight Black", price: 8900, discount: 10, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800", limited: false, flash: true, featured: true },
    { id: 3, name: "Ergonomic Office Chair - Grey Mesh", price: 18500, discount: 20, image: "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&q=80&w=800", limited: true, flash: false, featured: false },
    { id: 4, name: "Mechanical Gaming Keyboard RGB", price: 6500, discount: 5, image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&q=80&w=800", limited: false, flash: false, featured: true },
    { id: 5, name: "Portable Power Bank 20000mAh", price: 4200, discount: 0, image: "https://images.unsplash.com/photo-1609091839311-d536819bc1b8?auto=format&fit=crop&q=80&w=800", limited: false, flash: true, featured: false },
    { id: 6, name: "HD Desktop Monitor 24-inch", price: 24500, discount: 10, image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=800", limited: true, flash: false, featured: false }
];

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initProducts();
    updateCartCount();
    startCountdown();
    setupSearch();
});

function initProducts() {
    let products = JSON.parse(localStorage.getItem('lanka_products'));
    if (!products || products.length === 0) {
        products = defaultProducts;
        localStorage.setItem('lanka_products', JSON.stringify(products));
    }
    renderProducts(products);
    renderFlashSale(products.filter(p => p.flash));
    renderFeaturedCollections(products.filter(p => p.featured));
}

function renderProducts(products) {
    const grid = document.getElementById('product-grid');
    if (!grid) return;

    if (products.length === 0) {
        grid.innerHTML = '<div class="col-span-full py-12 text-center text-gray-400 italic">No products found matching your search.</div>';
        return;
    }

    grid.innerHTML = products.map(product => `
        <div class="product-card bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col group fade-in">
            <div class="relative aspect-square overflow-hidden bg-gray-50">
                <img src="${product.image}" class="product-image w-full h-full object-cover transition-transform duration-500">
                ${product.discount > 0 ? `<div class="absolute top-2 left-2 bg-primary text-white text-[10px] font-bold px-2 py-1 rounded-lg shadow-sm">-${product.discount}%</div>` : ''}
                ${product.limited ? `<div class="absolute bottom-2 left-2 bg-secondary/90 text-white text-[10px] font-bold px-2 py-1 rounded-lg animate-pulse shadow-sm">Limited Stock</div>` : ''}
            </div>
            <div class="p-3 md:p-4 flex flex-col flex-grow">
                <h3 class="text-xs md:text-sm font-semibold text-gray-800 line-clamp-2 mb-2 min-h-[32px] md:min-h-[40px]">${product.name}</h3>
                <div class="mt-auto">
                    <div class="flex items-baseline gap-2 mb-3">
                        <span class="text-primary font-bold text-base md:text-lg">Rs. ${product.price.toLocaleString()}</span>
                        ${product.discount > 0 ? `<span class="text-gray-400 line-through text-[10px]">Rs. ${Math.round(product.price / (1 - product.discount/100)).toLocaleString()}</span>` : ''}
                    </div>
                    <button onclick="addToCart(${product.id})" class="w-full bg-primary hover:bg-orange-700 text-white py-2.5 rounded-xl flex items-center justify-center gap-2 text-xs font-bold transition-all shadow-md">
                        <i class="lucide-shopping-cart w-4 h-4"></i>
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function renderFlashSale(products) {
    const grid = document.getElementById('flash-sale-grid');
    if (!grid) return;

    if (products.length === 0) {
        grid.innerHTML = '<p class="text-gray-400 text-xs italic">No active flash sales.</p>';
        return;
    }

    grid.innerHTML = products.map(product => `
        <div class="min-w-[150px] md:min-w-[180px] bg-white rounded-xl border border-gray-50 overflow-hidden shadow-sm hover:shadow-md transition-all group">
            <div class="relative aspect-square overflow-hidden">
                <img src="${product.image}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500">
                <div class="absolute bottom-0 left-0 right-0 bg-primary/90 text-white text-[10px] font-bold py-1 text-center">
                    FLASH DEAL
                </div>
            </div>
            <div class="p-2">
                <p class="text-[10px] font-bold text-gray-800 line-clamp-1 mb-1">${product.name}</p>
                <p class="text-primary font-bold text-sm">Rs. ${product.price.toLocaleString()}</p>
            </div>
        </div>
    `).join('');
}

function renderFeaturedCollections(products) {
    const grid = document.getElementById('featured-grid');
    if (!grid) return;

    if (products.length === 0) {
        // Fallback to static cards if no products are marked as featured
        return;
    }

    grid.innerHTML = products.slice(0, 3).map(product => `
        <div onclick="window.scrollTo({ top: document.getElementById('product-grid').offsetTop - 150, behavior: 'smooth' })" 
             class="relative rounded-2xl overflow-hidden aspect-[16/10] group cursor-pointer shadow-sm">
            <img src="${product.image}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700">
            <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-4">
                <h4 class="text-white font-bold text-sm md:text-lg">${product.name}</h4>
                <p class="text-secondary text-[10px] md:text-xs font-bold uppercase tracking-widest">${product.discount > 0 ? product.discount + '% OFF' : 'Featured'}</p>
            </div>
        </div>
    `).join('');
}

// Search Logic
function setupSearch() {
    const input = document.getElementById('search-input');
    const btn = document.getElementById('search-btn');
    if (!input) return;

    const performSearch = () => {
        const query = input.value.toLowerCase().trim();
        const products = JSON.parse(localStorage.getItem('lanka_products')) || [];
        const filtered = products.filter(p => p.name.toLowerCase().includes(query));
        renderProducts(filtered);
        if (query) window.scrollTo({ top: document.getElementById('product-grid').offsetTop - 150, behavior: 'smooth' });
    };

    input.addEventListener('keyup', (e) => { if (e.key === 'Enter') performSearch(); });
    btn.addEventListener('click', performSearch);
}

// Countdown Logic
function startCountdown() {
    let hours = 2, minutes = 45, seconds = 10;
    const updateDisplay = () => {
        const hEl = document.getElementById('hours'); const mEl = document.getElementById('minutes'); const sEl = document.getElementById('seconds');
        if (!hEl) return;
        hEl.textContent = String(hours).padStart(2, '0'); mEl.textContent = String(minutes).padStart(2, '0'); sEl.textContent = String(seconds).padStart(2, '0');
    };
    setInterval(() => {
        if (seconds > 0) seconds--; else { if (minutes > 0) { minutes--; seconds = 59; } else { if (hours > 0) { hours--; minutes = 59; seconds = 59; } } }
        updateDisplay();
    }, 1000);
}

// Cart Logic
function addToCart(productId) {
    let cart = JSON.parse(localStorage.getItem('lanka_cart')) || [];
    let products = JSON.parse(localStorage.getItem('lanka_products'));
    let product = products.find(p => p.id === productId);
    if (product) {
        cart.push(product); localStorage.setItem('lanka_cart', JSON.stringify(cart)); updateCartCount();
        const btn = event.currentTarget; const original = btn.innerHTML;
        btn.innerHTML = '<i class="lucide-check w-4 h-4"></i> Added!'; btn.classList.add('bg-green-600');
        setTimeout(() => { btn.innerHTML = original; btn.classList.remove('bg-green-600'); }, 1500);
    }
}

function updateCartCount() {
    const countElement = document.getElementById('cart-count');
    if (!countElement) return;
    const cart = JSON.parse(localStorage.getItem('lanka_cart')) || [];
    countElement.textContent = cart.length;
}
