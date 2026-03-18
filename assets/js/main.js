/* ========================================
   PERFORMANCE MIX STORE - MAIN JS
   ======================================== */

// Initialize AOS
AOS.init({
    duration: 800,
    once: true,
    offset: 100
});

// Products Data
const eletronicos = [
    { 
        id: 'e1', 
        name: 'Fone Bluetooth Pro 5.3', 
        price: 89.90, 
        oldPrice: 149.90, 
        image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&h=400&fit=crop', 
        badge: '-40%', 
        rating: 4.8,
        description: 'Fone de ouvido Bluetooth 5.3 com cancelamento de ruído, bateria de 30h e som Hi-Res.'
    },
    { 
        id: 'e2', 
        name: 'Smartwatch Ultra Series 8', 
        price: 199.90, 
        oldPrice: 399.90, 
        image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400&h=400&fit=crop', 
        badge: 'MAIS VENDIDO', 
        rating: 4.9,
        description: 'Smartwatch com monitor cardíaco, GPS, resistência à água e 100+ modos esportivos.'
    },
    { 
        id: 'e3', 
        name: 'Caixa de Som Bluetooth 20W', 
        price: 129.90, 
        oldPrice: 229.90, 
        image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop', 
        badge: '-43%', 
        rating: 4.7,
        description: 'Som potente de 20W, bateria de 12h, à prova d\'água IPX5 e conexão TWS.'
    },
    { 
        id: 'e4', 
        name: 'Carregador Turbo 65W', 
        price: 79.90, 
        oldPrice: 159.90, 
        image: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=400&h=400&fit=crop', 
        badge: '-50%', 
        rating: 4.6,
        description: 'Carregador rápido 65W com 3 portas USB-C e proteção contra sobrecarga.'
    }
];

const camisas = [
    { 
        id: 'c1', 
        name: 'Camisa Brasil 2024/25 Home', 
        price: 149.90, 
        oldPrice: 349.90, 
        image: 'https://images.unsplash.com/photo-1577210944464-653ecce4e0c7?w=400&h=400&fit=crop', 
        badge: '1.1 PREMIUM', 
        rating: 5.0, 
        team: 'brasil',
        description: 'Camisa tailandesa 1.1 da seleção brasileira. Tecido dry-fit, escudo bordado e costuras reforçadas.'
    },
    { 
        id: 'c2', 
        name: 'Camisa Real Madrid 24/25', 
        price: 159.90, 
        oldPrice: 399.90, 
        image: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=400&h=400&fit=crop', 
        badge: 'NOVIDADE', 
        rating: 4.9, 
        team: 'europa',
        description: 'Uniforme oficial do Real Madrid. Qualidade tailandesa 1.1 idêntica à original.'
    },
    { 
        id: 'c3', 
        name: 'Camisa Flamengo 2024/25', 
        price: 149.90, 
        oldPrice: 329.90, 
        image: 'https://images.unsplash.com/photo-1529900748604-07564a03e7a6?w=400&h=400&fit=crop', 
        badge: '1.1', 
        rating: 4.8, 
        team: 'brasil',
        description: 'Manto sagrado do Flamengo. Qualidade premium com todos os detalhes oficiais.'
    },
    { 
        id: 'c4', 
        name: 'Camisa Manchester City 24/25', 
        price: 159.90, 
        oldPrice: 389.90, 
        image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&h=400&fit=crop', 
        badge: 'VERSÃO JOGADOR', 
        rating: 4.9, 
        team: 'europa',
        description: 'Camisa do Manchester City versão jogador. Tecnologia de ventilação avançada.'
    }
];

// Cart State
let cart = [];
let currentFilter = 'todos';

// DOM Elements
const cartSidebar = document.getElementById('cart-sidebar');
const overlay = document.getElementById('overlay');
const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const cartCount = document.getElementById('cart-count');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderEletronicos();
    renderCamisas();
    startCountdown();
    initCounters();
    initSmoothScroll();
});

// Render Eletronicos
function renderEletronicos() {
    const grid = document.getElementById('eletronicos-grid');
    if (!grid) return;

    grid.innerHTML = eletronicos.map(product => `
        <div class="product-card" data-aos="fade-up">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <span class="product-badge">${product.badge}</span>
                <button class="quick-view-btn" onclick="openQuickView('${product.id}', 'eletronico')">
                    <i class="fas fa-eye"></i>
                </button>
            </div>
            <div class="product-info">
                <div class="product-rating">
                    ${Array(5).fill(0).map((_, i) => 
                        `<i class="${i < Math.floor(product.rating) ? 'fas' : 'far'} fa-star"></i>`
                    ).join('')}
                    <span>(${product.rating})</span>
                </div>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-price">
                    <span class="price-current">R$ ${product.price.toFixed(2)}</span>
                    <span class="price-old">R$ ${product.oldPrice.toFixed(2)}</span>
                </div>
                <button class="btn-primary btn-full" onclick="addToCart('${product.id}', '${product.name}', ${product.price}, '${product.image}')">
                    <i class="fas fa-cart-plus"></i> Adicionar
                </button>
            </div>
        </div>
    `).join('');
}

// Render Camisas
function renderCamisas(filter = 'todos') {
    const grid = document.getElementById('camisas-grid');
    if (!grid) return;

    const filtered = filter === 'todos' ? camisas : camisas.filter(c => c.team === filter);

    grid.innerHTML = filtered.map(product => `
        <div class="product-card" data-aos="fade-up">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <span class="product-badge" style="background: linear-gradient(135deg, #E63946, #ff6b6b);">${product.badge}</span>
                <div style="position: absolute; bottom: 12px; left: 12px; right: 12px; opacity: 0; transition: opacity 0.3s;" class="product-overlay">
                    <button class="btn-primary btn-full" onclick="openQuickView('${product.id}', 'camisa')" style="font-size: 0.875rem;">
                        Ver Detalhes
                    </button>
                </div>
            </div>
            <div class="product-info">
                <div class="product-rating">
                    ${Array(5).fill(0).map((_, i) => 
                        `<i class="${i < Math.floor(product.rating) ? 'fas' : 'far'} fa-star"></i>`
                    ).join('')}
                </div>
                <h3 class="product-name">${product.name}</h3>
                <p style="font-size: 0.75rem; color: #9CA3AF; margin-bottom: 12px;">Qualidade Tailandesa 1.1</p>
                <div class="product-price">
                    <span class="price-current">R$ ${product.price.toFixed(2)}</span>
                    <span class="price-old">R$ ${product.oldPrice.toFixed(2)}</span>
                </div>
                <button class="btn-primary btn-full" style="background: linear-gradient(135deg, #E63946, #c1121f);" 
                        onclick="addToCart('${product.id}', '${product.name}', ${product.price}, '${product.image}')">
                    <i class="fas fa-shopping-bag"></i> Comprar Agora
                </button>
            </div>
        </div>
    `).join('');

    // Add hover effect for overlay
    document.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('mouseenter', () => {
            const overlay = card.querySelector('.product-overlay');
            if (overlay) overlay.style.opacity = '1';
        });
        card.addEventListener('mouseleave', () => {
            const overlay = card.querySelector('.product-overlay');
            if (overlay) overlay.style.opacity = '0';
        });
    });
}

// Filter Camisas
function filterCamisas(type) {
    currentFilter = type;
    renderCamisas(type);

    // Update button styles
    document.querySelectorAll('.filter-btn').forEach(btn => {
        if (btn.dataset.filter === type) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

// Cart Functions
function addToCart(id, name, price, image) {
    const existing = cart.find(item => item.id === id);
    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ id, name, price, image, quantity: 1 });
    }
    updateCartUI();
    showNotification(`${name} adicionado ao carrinho!`);
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCartUI();
}

function updateQuantity(id, delta) {
    const item = cart.find(item => item.id === id);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            removeFromCart(id);
        } else {
            updateCartUI();
        }
    }
}

function updateCartUI() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = count;

    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Seu carrinho está vazio</p>';
        cartTotal.textContent = 'R$ 0,00';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">R$ ${item.price.toFixed(2)}</div>
                    <div class="cart-item-qty">
                        <button class="qty-btn" onclick="updateQuantity('${item.id}', -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="qty-btn" onclick="updateQuantity('${item.id}', 1)">+</button>
                    </div>
                </div>
                <button class="remove-item" onclick="removeFromCart('${item.id}')">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `).join('');

        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotal.textContent = `R$ ${total.toFixed(2)}`;
    }
}

function toggleCart() {
    cartSidebar.classList.toggle('active');
    overlay.classList.toggle('active');
    document.body.style.overflow = cartSidebar.classList.contains('active') ? 'hidden' : '';
}

function checkout() {
    if (cart.length === 0) {
        showNotification('Seu carrinho está vazio!', 'error');
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const message = `Olá! Gostaria de finalizar minha compra na Performance Mix Store:%0A%0A` +
        cart.map(item => `- ${item.name} (x${item.quantity}): R$ ${(item.price * item.quantity).toFixed(2)}`).join('%0A') +
        `%0A%0ATotal: R$ ${total.toFixed(2)}`;

    window.open(`https://wa.me/5511999999999?text=${message}`, '_blank');
}

// Quick View Modal
function openQuickView(id, type) {
    const product = type === 'eletronico' 
        ? eletronicos.find(p => p.id === id)
        : camisas.find(p => p.id === id);

    if (!product) return;

    const modal = document.getElementById('quick-view-modal');
    const content = document.getElementById('quick-view-content');

    content.innerHTML = `
        <button class="modal-close" onclick="closeQuickView()">
            <i class="fas fa-times"></i>
        </button>
        <div class="modal-grid">
            <div class="modal-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="modal-info">
                <span class="modal-badge">${product.badge}</span>
                <h2 class="modal-title">${product.name}</h2>
                <div class="modal-rating">
                    ${Array(5).fill(0).map((_, i) => 
                        `<i class="${i < Math.floor(product.rating) ? 'fas' : 'far'} fa-star"></i>`
                    ).join('')}
                    <span>(${product.rating})</span>
                </div>
                <div class="modal-price">
                    <span class="current">R$ ${product.price.toFixed(2)}</span>
                    <span class="old">R$ ${product.oldPrice.toFixed(2)}</span>
                </div>
                <p class="modal-description">${product.description}</p>
                <div class="modal-features">
                    <div class="modal-feature">
                        <i class="fas fa-check-circle"></i>
                        <span>Em estoque</span>
                    </div>
                    <div class="modal-feature">
                        <i class="fas fa-truck"></i>
                        <span>Entrega em 10-20 dias úteis</span>
                    </div>
                    <div class="modal-feature">
                        <i class="fas fa-shield-alt"></i>
                        <span>7 dias de garantia</span>
                    </div>
                </div>
                <button class="btn-primary btn-full" onclick="addToCart('${product.id}', '${product.name}', ${product.price}, '${product.image}'); closeQuickView();">
                    <i class="fas fa-shopping-cart"></i> Adicionar ao Carrinho
                </button>
            </div>
        </div>
    `;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeQuickView() {
    document.getElementById('quick-view-modal').classList.remove('active');
    document.body.style.overflow = '';
}

// Login Modal
function openLoginModal() {
    document.getElementById('login-modal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLoginModal() {
    document.getElementById('login-modal').classList.remove('active');
    document.body.style.overflow = '';
}

function handleLogin() {
    showNotification('Login realizado com sucesso!');
    closeLoginModal();
}

// Mobile Menu
function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    menu.classList.toggle('hidden');
}

// Countdown Timer
function startCountdown() {
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    if (!hoursEl || !minutesEl || !secondsEl) return;

    let hours = 4, minutes = 32, seconds = 15;

    setInterval(() => {
        seconds--;
        if (seconds < 0) {
            seconds = 59;
            minutes--;
            if (minutes < 0) {
                minutes = 59;
                hours--;
                if (hours < 0) hours = 23;
            }
        }

        hoursEl.textContent = String(hours).padStart(2, '0');
        minutesEl.textContent = String(minutes).padStart(2, '0');
        secondsEl.textContent = String(seconds).padStart(2, '0');
    }, 1000);
}

// Counter Animation
function initCounters() {
    const counters = document.querySelectorAll('.counter');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.dataset.target);
                animateCounter(counter, target);
                observer.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element, target) {
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;

    const update = () => {
        current += increment;
        if (current < target) {
            element.textContent = Math.ceil(current).toLocaleString();
            requestAnimationFrame(update);
        } else {
            element.textContent = target.toLocaleString();
        }
    };

    update();
}

// Smooth Scroll
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}

function scrollToSection(id) {
    const element = document.getElementById(id);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// Notification
function showNotification(message, type = 'success') {
    const notif = document.createElement('div');
    notif.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'error' ? '#E63946' : '#10B981'};
        color: white;
        padding: 16px 24px;
        border-radius: 12px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        z-index: 100;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        display: flex;
        align-items: center;
        gap: 8px;
        font-weight: 500;
    `;
    notif.innerHTML = `<i class="fas ${type === 'error' ? 'fa-exclamation-circle' : 'fa-check-circle'}"></i> ${message}`;
    document.body.appendChild(notif);

    setTimeout(() => notif.style.transform = 'translateX(0)', 100);
    setTimeout(() => {
        notif.style.transform = 'translateX(400px)';
        setTimeout(() => notif.remove(), 300);
    }, 3000);
}

// Newsletter
function subscribeNewsletter() {
    showNotification('Cadastro realizado com sucesso!');
}

// Search functionality
document.getElementById('search-input')?.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    // Implement search logic here
    console.log('Searching for:', query);
});

// Close modals on escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeQuickView();
        closeLoginModal();
        if (cartSidebar.classList.contains('active')) toggleCart();
    }
});
