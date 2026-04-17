// ========================================
// 思念坊 Memory Gift - 核心功能
// ========================================

// 产品数据
const products = [
    {
        id: 1,
        name: { zh: '天堂银行套装', en: 'Heaven Bank Set' },
        desc: { zh: '100亿面额 × 50张，含金元宝', en: '100B denomination × 50 sheets, with gold ingots' },
        price: 29.99,
        emoji: '💵',
        badge: { zh: '热销', en: 'HOT' }
    },
    {
        id: 2,
        name: { zh: '金银元宝礼盒', en: 'Gold & Silver Ingot Box' },
        desc: { zh: '手工折叠元宝 × 88个', en: 'Hand-folded ingots × 88 pieces' },
        price: 49.99,
        emoji: '🪙',
        badge: null
    },
    {
        id: 3,
        name: { zh: '清明祭祖套装', en: 'Qingming Ancestor Set' },
        desc: { zh: '香烛纸钱全套，含祭拜指南', en: 'Complete incense, candles & paper set with guide' },
        price: 89.99,
        emoji: '🎁',
        badge: { zh: '推荐', en: 'REC' }
    },
    {
        id: 4,
        name: { zh: '豪华纸扎别墅', en: 'Luxury Paper Villa' },
        desc: { zh: '精致三屋别墅，带花园泳池', en: 'Exquisite 3-room villa with garden & pool' },
        price: 129.99,
        emoji: '🏠',
        badge: null
    },
    {
        id: 5,
        name: { zh: '纸扎豪华轿车', en: 'Paper Luxury Car' },
        desc: { zh: '奔驰S级造型，带司机', en: 'Mercedes S-Class style, with driver' },
        price: 79.99,
        emoji: '🚗',
        badge: null
    },
    {
        id: 6,
        name: { zh: '智能手机套装', en: 'Smartphone Set' },
        desc: { zh: 'iPhone 16 Pro + 充电器', en: 'iPhone 16 Pro + Charger' },
        price: 39.99,
        emoji: '📱',
        badge: { zh: '新品', en: 'NEW' }
    },
    {
        id: 7,
        name: { zh: '大悲咒元宝', en: 'Mantra Gold Ingots' },
        desc: { zh: '印有大悲咒，功德加倍', en: 'Printed with Great Compassion Mantra' },
        price: 59.99,
        emoji: '✨',
        badge: null
    },
    {
        id: 8,
        name: { zh: '檀香礼盒', en: 'Sandalwood Incense Box' },
        desc: { zh: '顶级老山檀香 × 108支', en: 'Premium old mountain sandalwood × 108 sticks' },
        price: 69.99,
        emoji: '🪵',
        badge: null
    }
];

// 多语言翻译
const i18n = {
    zh: {
        hero: {
            subtitle: '一份思念 · 一份孝心',
            title: '让爱跨越时空',
            desc: '为祖先送上最好的礼物，让思念化作永恒的光芒',
            cta: '探索产品'
        },
        values: {
            filial: { title: '传承孝心', desc: '每一次祭拜，都是对先人的深深敬意' },
            quality: { title: '品质保证', desc: '精选优质材料，匠心制作每一份祭品' },
            global: { title: '全球配送', desc: '专线路线，让心意准时送达' }
        },
        products: {
            title: '精选产品',
            subtitle: '每一件都承载着深深的爱'
        },
        festivals: {
            title: '重要祭祖节日',
            qingming: '缅怀先人，寄托哀思',
            zhongyuan: '普渡众生，孝亲报恩',
            hanyi: '送寒衣，暖先人'
        },
        about: {
            title: '关于思念坊',
            desc1: '思念坊专注于海外祭祀用品，我们深知海外华人的思乡之情。每一份祭品，都承载着对先人的深深思念和无尽孝心。',
            desc2: '我们承诺：用心选材、精心制作、安心配送。让您的每一份心意，都能完美传达。',
            countries: '服务国家',
            customers: '满意客户',
            years: '年行业经验'
        },
        contact: {
            title: '联系我们',
            address: '中国·佛山'
        },
        cart: {
            title: '购物车',
            total: '总计',
            checkout: '结账',
            empty: '购物车是空的'
        },
        payment: {
            title: '选择支付方式',
            paypal: '国际信用卡 / PayPal账户',
            alipay: '扫码支付',
            cancel: '取消'
        },
        footer: {
            tagline: '让思念跨越千山万水',
            privacy: '隐私政策',
            terms: '服务条款',
            shipping: '配送说明'
        }
    },
    en: {
        hero: {
            subtitle: 'A Memory · A Tribute',
            title: 'Let Love Cross Time & Space',
            desc: 'Send the best gifts to your ancestors, let memories become eternal light',
            cta: 'Explore Products'
        },
        values: {
            filial: { title: 'Filial Piety', desc: 'Every worship is a deep respect for ancestors' },
            quality: { title: 'Quality Assurance', desc: 'Premium materials, crafted with care' },
            global: { title: 'Global Shipping', desc: 'Dedicated routes, your心意 arrives on time' }
        },
        products: {
            title: 'Featured Products',
            subtitle: 'Each carries deep love'
        },
        festivals: {
            title: 'Important Ancestor Worship Festivals',
            qingming: 'Honor ancestors, express remembrance',
            zhongyuan: 'Universal salvation, filial gratitude',
            hanyi: 'Send winter clothes, warm ancestors'
        },
        about: {
            title: 'About Memory Gift',
            desc1: 'Memory Gift specializes in overseas worship supplies. We understand the longing of overseas Chinese. Every offering carries deep remembrance and endless filial piety.',
            desc2: 'We promise: careful material selection, exquisite craftsmanship, safe delivery. Let every intention be perfectly conveyed.',
            countries: 'Countries Served',
            customers: 'Happy Customers',
            years: 'Years Experience'
        },
        contact: {
            title: 'Contact Us',
            address: 'Foshan, China'
        },
        cart: {
            title: 'Shopping Cart',
            total: 'Total',
            checkout: 'Checkout',
            empty: 'Your cart is empty'
        },
        payment: {
            title: 'Select Payment Method',
            paypal: 'International Credit Card / PayPal',
            alipay: 'Scan to Pay',
            cancel: 'Cancel'
        },
        footer: {
            tagline: 'Let memories cross mountains and seas',
            privacy: 'Privacy Policy',
            terms: 'Terms of Service',
            shipping: 'Shipping Info'
        }
    }
};

// ========================================
// 应用状态
// ========================================

let cart = [];
let currentLang = 'zh';

// ========================================
// DOM元素
// ========================================

const cartBtn = document.getElementById('cartBtn');
const cartSidebar = document.getElementById('cartSidebar');
const closeCart = document.getElementById('closeCart');
const cartItems = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const totalAmount = document.getElementById('totalAmount');
const checkoutBtn = document.getElementById('checkoutBtn');
const paymentModal = document.getElementById('paymentModal');
const paypalBtn = document.getElementById('paypalBtn');
const alipayBtn = document.getElementById('alipayBtn');
const cancelPayment = document.getElementById('cancelPayment');
const productGrid = document.getElementById('productGrid');

// ========================================
// 初始化
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    setupEventListeners();
    setupLanguageSwitch();
    animateOnScroll();
});

// ========================================
// 渲染产品
// ========================================

function renderProducts() {
    productGrid.innerHTML = products.map(product => `
        <div class="product-card" data-id="${product.id}">
            <div class="product-image">
                ${product.badge ? `<span class="product-badge">${product.badge[currentLang]}</span>` : ''}
                ${product.emoji}
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name[currentLang]}</h3>
                <p class="product-desc">${product.desc[currentLang]}</p>
                <div class="product-footer">
                    <div class="product-price">
                        $${product.price.toFixed(2)}
                        <small>USD</small>
                    </div>
                    <button class="add-to-cart" data-id="${product.id}">
                        ${currentLang === 'zh' ? '加入购物车' : 'Add to Cart'}
                    </button>
                </div>
            </div>
        </div>
    `).join('');

    // 绑定添加购物车按钮
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', () => addToCart(parseInt(btn.dataset.id)));
    });
}

// ========================================
// 购物车功能
// ========================================

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCart();
    showNotification(currentLang === 'zh' ? '已加入购物车' : 'Added to cart');
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

function updateQuantity(productId, delta) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCart();
        }
    }
}

function updateCart() {
    // 更新数量
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = count;

    // 更新总价
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    totalAmount.textContent = `$${total.toFixed(2)}`;

    // 渲染购物车商品
    if (cart.length === 0) {
        cartItems.innerHTML = `<p style="text-align: center; color: var(--text-muted); padding: 40px;">${i18n[currentLang].cart.empty}</p>`;
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">${item.emoji}</div>
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name[currentLang]}</div>
                    <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                    <div class="cart-item-qty">
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                </div>
            </div>
        `).join('');
    }
}

// ========================================
// 支付功能
// ========================================

function openPaymentModal() {
    if (cart.length === 0) {
        showNotification(currentLang === 'zh' ? '购物车是空的' : 'Cart is empty', 'error');
        return;
    }
    paymentModal.classList.add('open');
}

function handlePaypalPayment() {
    // PayPal支付逻辑
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    
    // 这里需要集成真实的PayPal SDK
    // 示例：跳转到PayPal支付页面
    showNotification('正在跳转 PayPal...', 'info');
    
    // 模拟支付流程
    setTimeout(() => {
        alert(`PayPal 支付\n\n订单金额: $${total.toFixed(2)}\n\n请配置您的 PayPal Business 账户以启用真实支付功能。\n\n当前为演示模式。`);
        paymentModal.classList.remove('open');
    }, 1000);
}

function handleAlipayPayment() {
    // 支付宝支付逻辑
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    
    showNotification('正在生成支付宝二维码...', 'info');
    
    // 模拟支付宝支付
    setTimeout(() => {
        alert(`支付宝扫码支付\n\n订单金额: $${total.toFixed(2)}\n\n请配置您的支付宝商户账户以启用真实支付功能。\n\n当前为演示模式。`);
        paymentModal.classList.remove('open');
    }, 1000);
}

// ========================================
// 语言切换
// ========================================

function setupLanguageSwitch() {
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            currentLang = btn.dataset.lang;
            
            // 更新按钮状态
            document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // 更新页面文本
            updatePageLanguage();
        });
    });
}

function updatePageLanguage() {
    const t = i18n[currentLang];
    
    // 更新所有带 data-i18n 属性的元素
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.dataset.i18n;
        const value = key.split('.').reduce((obj, k) => obj && obj[k], t);
        if (value) el.textContent = value;
    });
    
    // 重新渲染产品
    renderProducts();
    
    // 更新购物车
    updateCart();
}

// ========================================
// 事件监听
// ========================================

function setupEventListeners() {
    // 打开购物车
    cartBtn.addEventListener('click', () => {
        cartSidebar.classList.add('open');
    });

    // 关闭购物车
    closeCart.addEventListener('click', () => {
        cartSidebar.classList.remove('open');
    });

    // 结账
    checkoutBtn.addEventListener('click', openPaymentModal);

    // 支付按钮
    paypalBtn.addEventListener('click', handlePaypalPayment);
    alipayBtn.addEventListener('click', handleAlipayPayment);

    // 取消支付
    cancelPayment.addEventListener('click', () => {
        paymentModal.classList.remove('open');
    });

    // 点击外部关闭购物车
    document.addEventListener('click', (e) => {
        if (!cartSidebar.contains(e.target) && !cartBtn.contains(e.target)) {
            cartSidebar.classList.remove('open');
        }
    });
}

// ========================================
// 通知提示
// ========================================

function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 24px;
        padding: 16px 24px;
        background: ${type === 'error' ? '#ef4444' : type === 'info' ? '#3b82f6' : '#10b981'};
        color: white;
        border-radius: 8px;
        z-index: 4000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// ========================================
// 滚动动画
// ========================================

function animateOnScroll() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.value-card, .product-card, .festival-item').forEach(el => {
        observer.observe(el);
    });
}

// ========================================
// 添加动画样式
// ========================================

const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);
