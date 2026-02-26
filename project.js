// E-commerce Application in ES6

class ECommerceApp {
    constructor() {
        this.currentUser = null;
        this.cart = [];
        this.products = [
            { id: 1, name: 'Laptop', price: 999, image: 'laptop.avif', badge: 'Featured', rating: 4.8, reviews: 234 },
            { id: 2, name: 'Phone', price: 599, image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop', badge: 'Popular', rating: 4.6, reviews: 189 },
            { id: 3, name: 'Headphones', price: 199, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop', badge: null, rating: 4.4, reviews: 312 },
            { id: 4, name: 'Tablet', price: 399, image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&h=300&fit=crop', badge: 'Sale', rating: 4.3, reviews: 98 },
            { id: 5, name: 'Smartwatch', price: 299, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop', badge: 'New', rating: 4.7, reviews: 156 },
            { id: 6, name: 'Keyboard', price: 99, image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=300&fit=crop', badge: null, rating: 4.5, reviews: 421 }
        ];
        this.toastQueue = [];
        this.init();
    }

    init() {
        this.injectFonts();
        this.loadData();
        this.createStyles();
        this.createUI();
        if (this.currentUser) {
            this.showDashboard();
        } else {
            this.showLogin();
        }
    }

    injectFonts() {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap';
        document.head.appendChild(link);

        const meta = document.createElement('meta');
        meta.name = 'viewport';
        meta.content = 'width=device-width, initial-scale=1.0';
        document.head.appendChild(meta);

        document.title = 'TechVault - Premium Electronics';
    }

    loadData() {
        const users = localStorage.getItem('users');
        this.users = users ? JSON.parse(users) : [];
        const cart = localStorage.getItem('cart');
        this.cart = cart ? JSON.parse(cart) : [];
        const currentUser = localStorage.getItem('currentUser');
        if (currentUser) {
            this.currentUser = JSON.parse(currentUser);
        }
    }

    saveData() {
        localStorage.setItem('users', JSON.stringify(this.users));
        localStorage.setItem('cart', JSON.stringify(this.cart));
        if (this.currentUser) {
            localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
        } else {
            localStorage.removeItem('currentUser');
        }
    }

    createStyles() {
        const style = document.createElement('style');
        style.textContent = `
            *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

            body {
                font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
                background: #0f0f11;
                color: #e4e4e7;
                min-height: 100vh;
                overflow-x: hidden;
            }

            /* ── Animated background ── */
            .bg-glow {
                position: fixed; top: -40%; left: -20%; width: 80vw; height: 80vw;
                background: radial-gradient(circle, rgba(99,102,241,.15) 0%, transparent 70%);
                pointer-events: none; z-index: 0;
                animation: bgFloat 20s ease-in-out infinite alternate;
            }
            .bg-glow-2 {
                position: fixed; bottom: -30%; right: -20%; width: 70vw; height: 70vw;
                background: radial-gradient(circle, rgba(168,85,247,.12) 0%, transparent 70%);
                pointer-events: none; z-index: 0;
                animation: bgFloat 25s ease-in-out infinite alternate-reverse;
            }
            @keyframes bgFloat {
                from { transform: translate(0, 0) scale(1); }
                to   { transform: translate(40px, 30px) scale(1.08); }
            }

            .container { max-width: 1200px; margin: 0 auto; padding: 24px; position: relative; z-index: 1; }

            /* ── Nav ── */
            .nav {
                background: rgba(24,24,27,.75);
                backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);
                border: 1px solid rgba(63,63,70,.5);
                padding: 16px 28px; border-radius: 16px;
                margin-bottom: 32px;
                display: flex; justify-content: space-between; align-items: center;
                transition: opacity .4s, transform .4s;
            }
            .nav-brand {
                font-size: 22px; font-weight: 800;
                background: linear-gradient(135deg, #818cf8, #a78bfa);
                -webkit-background-clip: text; -webkit-text-fill-color: transparent;
                letter-spacing: -.5px;
            }
            .nav-user { color: #a1a1aa; font-size: 14px; }
            .nav-user strong { color: #e4e4e7; font-weight: 600; }
            .nav-actions { display: flex; gap: 10px; align-items: center; }
            .nav-btn {
                padding: 10px 20px; border: none; border-radius: 10px;
                font-family: inherit; font-size: 14px; font-weight: 600;
                cursor: pointer; transition: all .25s;
            }
            .nav-btn-primary {
                background: linear-gradient(135deg, #6366f1, #8b5cf6);
                color: #fff; box-shadow: 0 4px 15px rgba(99,102,241,.3);
            }
            .nav-btn-primary:hover {
                transform: translateY(-2px);
                box-shadow: 0 6px 25px rgba(99,102,241,.45);
            }
            .nav-btn-ghost {
                background: rgba(63,63,70,.4); color: #a1a1aa;
                border: 1px solid rgba(63,63,70,.6);
            }
            .nav-btn-ghost:hover { background: rgba(63,63,70,.7); color: #fff; }
            .cart-badge {
                background: #ef4444; color: #fff; font-size: 11px; font-weight: 700;
                padding: 2px 7px; border-radius: 50px; margin-left: 6px;
                display: inline-block; min-width: 20px; text-align: center;
            }

            /* ── Forms ── */
            .form {
                background: rgba(24,24,27,.8);
                backdrop-filter: blur(24px); -webkit-backdrop-filter: blur(24px);
                border: 1px solid rgba(63,63,70,.5);
                padding: 48px 40px; border-radius: 24px;
                max-width: 440px; margin: 60px auto;
                box-shadow: 0 25px 60px rgba(0,0,0,.4);
                animation: fadeUp .5s ease-out;
            }
            @keyframes fadeUp {
                from { opacity: 0; transform: translateY(24px); }
                to   { opacity: 1; transform: translateY(0); }
            }
            .form-logo {
                text-align: center; margin-bottom: 8px;
                font-size: 28px; font-weight: 800;
                background: linear-gradient(135deg, #818cf8, #c084fc);
                -webkit-background-clip: text; -webkit-text-fill-color: transparent;
            }
            .form h2 {
                text-align: center; margin-bottom: 32px; color: #a1a1aa;
                font-size: 15px; font-weight: 400;
            }
            .input-group { position: relative; margin-bottom: 20px; }
            .input-group label {
                display: block; font-size: 13px; font-weight: 500;
                color: #a1a1aa; margin-bottom: 6px;
            }
            .form input {
                width: 100%; padding: 13px 16px;
                background: rgba(39,39,42,.7);
                border: 1px solid rgba(63,63,70,.6);
                border-radius: 10px; color: #e4e4e7;
                font-family: inherit; font-size: 15px;
                outline: none; transition: border-color .25s, box-shadow .25s;
            }
            .form input::placeholder { color: #52525b; }
            .form input:focus {
                border-color: #6366f1;
                box-shadow: 0 0 0 3px rgba(99,102,241,.15);
            }
            .error { color: #f87171; font-size: 12px; margin-top: 4px; min-height: 16px; }
            .form-btn {
                width: 100%; padding: 14px;
                background: linear-gradient(135deg, #6366f1, #8b5cf6);
                color: #fff; border: none; border-radius: 12px;
                font-family: inherit; font-size: 16px; font-weight: 600;
                cursor: pointer; margin-top: 8px;
                transition: all .3s; box-shadow: 0 4px 20px rgba(99,102,241,.35);
            }
            .form-btn:hover {
                transform: translateY(-2px);
                box-shadow: 0 8px 30px rgba(99,102,241,.5);
            }
            .form-btn:active { transform: translateY(0); }
            .link { text-align: center; margin-top: 28px; font-size: 14px; color: #71717a; }
            .link a {
                color: #818cf8; text-decoration: none; font-weight: 500;
                transition: color .2s;
            }
            .link a:hover { color: #a78bfa; }

            /* ── Hero Slider ── */
            .hero-slider {
                position: relative;
                border-radius: 24px;
                margin-bottom: 40px;
                overflow: hidden;
                animation: fadeUp .5s ease-out;
            }
            .hero-track {
                display: flex;
                transition: transform 0.6s cubic-bezier(.77,0,.18,1);
                will-change: transform;
            }
            .hero-slide {
                min-width: 100%; box-sizing: border-box;
                background: linear-gradient(135deg, rgba(99,102,241,.12), rgba(168,85,247,.08));
                border: 1px solid rgba(99,102,241,.15);
                border-radius: 24px; padding: 48px 40px;
                display: flex; align-items: center; gap: 40px;
                position: relative;
            }
            .hero-slide::before {
                content: ''; position: absolute; top: -50%; right: -20%;
                width: 400px; height: 400px;
                background: radial-gradient(circle, rgba(99,102,241,.2), transparent 70%);
                pointer-events: none;
            }
            .hero-text { flex: 1; z-index: 1; }
            .hero-text h1 {
                font-size: 36px; font-weight: 800; line-height: 1.15;
                background: linear-gradient(135deg, #e4e4e7, #a1a1aa);
                -webkit-background-clip: text; -webkit-text-fill-color: transparent;
                margin-bottom: 12px;
            }
            .hero-text p { color: #71717a; font-size: 16px; line-height: 1.6; max-width: 420px; }
            .hero-img {
                width: 280px; height: 200px; object-fit: cover; border-radius: 16px;
                box-shadow: 0 20px 50px rgba(0,0,0,.5);
                z-index: 1;
            }
            /* Slider arrows */
            .hero-arrow {
                position: absolute; top: 50%; transform: translateY(-50%);
                z-index: 10; background: rgba(24,24,27,.7); border: 1px solid rgba(99,102,241,.25);
                color: #e4e4e7; width: 40px; height: 40px; border-radius: 50%;
                display: flex; align-items: center; justify-content: center;
                cursor: pointer; font-size: 18px; transition: all .25s;
                backdrop-filter: blur(8px);
            }
            .hero-arrow:hover { background: rgba(99,102,241,.35); border-color: rgba(99,102,241,.5); }
            .hero-arrow.prev { left: 16px; }
            .hero-arrow.next { right: 16px; }
            /* Slider dots */
            .hero-dots {
                position: absolute; bottom: 16px; left: 50%;
                transform: translateX(-50%); display: flex; gap: 8px; z-index: 10;
            }
            .hero-dot {
                width: 10px; height: 10px; border-radius: 50%;
                background: rgba(255,255,255,.25); border: none; cursor: pointer;
                transition: all .3s; padding: 0;
            }
            .hero-dot.active {
                background: #818cf8; box-shadow: 0 0 8px rgba(129,140,248,.5);
                width: 28px; border-radius: 5px;
            }

            /* ── Dashboard ── */
            .dashboard { animation: fadeUp .5s ease-out; }
            .section-title {
                font-size: 22px; font-weight: 700; color: #e4e4e7;
                margin-bottom: 24px;
            }
            .products {
                display: grid;
                grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
                gap: 24px;
            }
            .product {
                background: rgba(24,24,27,.7);
                backdrop-filter: blur(12px);
                border: 1px solid rgba(63,63,70,.4);
                border-radius: 20px; overflow: hidden;
                transition: transform .3s, box-shadow .3s, border-color .3s;
                animation: fadeUp .5s ease-out backwards;
            }
            .product:hover {
                transform: translateY(-6px);
                box-shadow: 0 20px 50px rgba(0,0,0,.4);
                border-color: rgba(99,102,241,.3);
            }
            .product-img-wrap {
                position: relative; overflow: hidden;
                height: 200px; background: #18181b;
            }
            .product-img-wrap img {
                width: 100%; height: 100%; object-fit: cover;
                transition: transform .5s;
            }
            .product:hover .product-img-wrap img { transform: scale(1.08); }
            .product-badge {
                position: absolute; top: 12px; left: 12px;
                padding: 4px 12px; border-radius: 50px;
                font-size: 11px; font-weight: 700; text-transform: uppercase;
                letter-spacing: .5px;
            }
            .badge-featured { background: linear-gradient(135deg, #6366f1, #8b5cf6); color: #fff; }
            .badge-popular { background: linear-gradient(135deg, #f59e0b, #d97706); color: #fff; }
            .badge-sale    { background: linear-gradient(135deg, #ef4444, #dc2626); color: #fff; }
            .badge-new     { background: linear-gradient(135deg, #10b981, #059669); color: #fff; }
            .product-body { padding: 20px; }
            .product-name {
                font-size: 17px; font-weight: 600; color: #e4e4e7;
                margin-bottom: 6px;
            }
            .product-rating {
                display: flex; align-items: center; gap: 6px;
                font-size: 13px; color: #a1a1aa; margin-bottom: 12px;
            }
            .product-stars { color: #fbbf24; letter-spacing: 1px; }
            .product-footer {
                display: flex; justify-content: space-between; align-items: center;
            }
            .product-price {
                font-size: 22px; font-weight: 700;
                background: linear-gradient(135deg, #818cf8, #a78bfa);
                -webkit-background-clip: text; -webkit-text-fill-color: transparent;
            }
            .add-btn {
                padding: 10px 20px;
                background: linear-gradient(135deg, #6366f1, #8b5cf6);
                color: #fff; border: none; border-radius: 10px;
                font-family: inherit; font-size: 13px; font-weight: 600;
                cursor: pointer; transition: all .25s;
                box-shadow: 0 4px 15px rgba(99,102,241,.25);
            }
            .add-btn:hover {
                transform: translateY(-2px);
                box-shadow: 0 6px 25px rgba(99,102,241,.4);
            }
            .add-btn:active { transform: scale(.96); }

            /* ── Cart ── */
            .cart {
                background: rgba(24,24,27,.7);
                backdrop-filter: blur(12px);
                border: 1px solid rgba(63,63,70,.4);
                padding: 36px; border-radius: 20px;
                animation: fadeUp .5s ease-out;
            }
            .cart h2 {
                font-size: 22px; font-weight: 700; color: #e4e4e7;
                margin-bottom: 24px;
            }
            .cart-empty {
                text-align: center; padding: 60px 0; color: #52525b;
            }
            .cart-empty-icon { font-size: 48px; margin-bottom: 12px; }
            .cart-empty-text { font-size: 16px; }
            .cart-item {
                display: flex; justify-content: space-between; align-items: center;
                padding: 16px 0; border-bottom: 1px solid rgba(63,63,70,.4);
                transition: background .2s;
            }
            .cart-item:last-child { border-bottom: none; }
            .cart-item-info { display: flex; align-items: center; gap: 16px; }
            .cart-item-img {
                width: 56px; height: 56px; border-radius: 10px;
                object-fit: cover; background: #27272a;
            }
            .cart-item-name { font-weight: 600; color: #e4e4e7; font-size: 15px; }
            .cart-item-meta { font-size: 13px; color: #71717a; margin-top: 2px; }
            .cart-item-right { display: flex; align-items: center; gap: 16px; }
            .cart-item-qty {
                display: flex; align-items: center; gap: 0;
                border: 1px solid rgba(63,63,70,.5); border-radius: 8px; overflow: hidden;
            }
            .qty-btn {
                width: 32px; height: 32px; border: none;
                background: rgba(39,39,42,.8); color: #a1a1aa;
                font-size: 16px; cursor: pointer; transition: all .2s;
                display: flex; align-items: center; justify-content: center;
            }
            .qty-btn:hover { background: rgba(63,63,70,.8); color: #fff; }
            .qty-val {
                width: 36px; height: 32px; display: flex; align-items: center;
                justify-content: center; font-weight: 600; font-size: 14px;
                color: #e4e4e7; background: rgba(24,24,27,.5);
            }
            .cart-item-price { font-weight: 700; color: #818cf8; font-size: 15px; min-width: 70px; text-align: right; }
            .remove-btn {
                background: none; border: none; color: #71717a;
                cursor: pointer; font-size: 18px; transition: color .2s;
                padding: 4px;
            }
            .remove-btn:hover { color: #ef4444; }
            .cart-footer {
                display: flex; justify-content: space-between; align-items: center;
                margin-top: 28px; padding-top: 20px;
                border-top: 1px solid rgba(63,63,70,.4);
            }
            .cart-total-label { color: #a1a1aa; font-size: 16px; }
            .cart-total-value {
                font-size: 28px; font-weight: 800;
                background: linear-gradient(135deg, #818cf8, #c084fc);
                -webkit-background-clip: text; -webkit-text-fill-color: transparent;
            }
            .checkout-btn {
                padding: 14px 36px;
                background: linear-gradient(135deg, #10b981, #059669);
                color: #fff; border: none; border-radius: 12px;
                font-family: inherit; font-size: 16px; font-weight: 600;
                cursor: pointer; transition: all .3s;
                box-shadow: 0 4px 20px rgba(16,185,129,.3);
            }
            .checkout-btn:hover {
                transform: translateY(-2px);
                box-shadow: 0 8px 30px rgba(16,185,129,.45);
            }
            .checkout-btn:disabled {
                opacity: .4; cursor: not-allowed; transform: none;
                box-shadow: none;
            }

            /* ── Toast ── */
            .toast-container {
                position: fixed; top: 24px; right: 24px; z-index: 9999;
                display: flex; flex-direction: column; gap: 10px;
            }
            .toast {
                background: rgba(24,24,27,.92);
                backdrop-filter: blur(16px);
                border: 1px solid rgba(63,63,70,.5);
                padding: 14px 22px; border-radius: 12px;
                color: #e4e4e7; font-size: 14px; font-weight: 500;
                box-shadow: 0 10px 40px rgba(0,0,0,.4);
                display: flex; align-items: center; gap: 10px;
                animation: toastIn .35s ease-out;
                min-width: 280px;
            }
            .toast-success { border-left: 3px solid #10b981; }
            .toast-error   { border-left: 3px solid #ef4444; }
            .toast-info    { border-left: 3px solid #6366f1; }
            .toast-icon { font-size: 18px; }
            @keyframes toastIn {
                from { opacity: 0; transform: translateX(40px); }
                to   { opacity: 1; transform: translateX(0); }
            }
            @keyframes toastOut {
                from { opacity: 1; transform: translateX(0); }
                to   { opacity: 0; transform: translateX(40px); }
            }

            /* ── Utility ── */
            .hidden { display: none !important; }

            /* ── Responsive ── */
            @media (max-width: 768px) {
                .hero-slide { flex-direction: column; text-align: center; padding: 32px 24px; }
                .hero-text p { max-width: 100%; }
                .hero-img { width: 100%; max-width: 320px; height: 180px; }
                .hero-text h1 { font-size: 28px; }
                .hero-arrow { width: 32px; height: 32px; font-size: 14px; }
                .hero-arrow.prev { left: 8px; }
                .hero-arrow.next { right: 8px; }
                .nav { flex-direction: column; gap: 12px; text-align: center; }
                .form { margin: 24px 12px; padding: 32px 24px; }
                .cart-footer { flex-direction: column; gap: 16px; text-align: center; }
                .cart-item { flex-direction: column; align-items: flex-start; gap: 12px; }
                .cart-item-right { width: 100%; justify-content: space-between; }
            }
        `;
        document.head.appendChild(style);
    }

    createUI() {
        // Animated background blobs
        const glow1 = document.createElement('div');
        glow1.className = 'bg-glow';
        document.body.appendChild(glow1);
        const glow2 = document.createElement('div');
        glow2.className = 'bg-glow-2';
        document.body.appendChild(glow2);

        // Toast container
        this.toastContainer = document.createElement('div');
        this.toastContainer.className = 'toast-container';
        document.body.appendChild(this.toastContainer);

        this.container = document.createElement('div');
        this.container.className = 'container';
        document.body.appendChild(this.container);

        this.nav = document.createElement('div');
        this.nav.className = 'nav hidden';
        this.container.appendChild(this.nav);
        this.buildNav();

        this.loginForm = this.createLoginForm();
        this.registerForm = this.createRegisterForm();
        this.dashboardSection = document.createElement('div');
        this.dashboardSection.className = 'dashboard hidden';
        this.cartView = this.createCartView();

        this.container.appendChild(this.loginForm);
        this.container.appendChild(this.registerForm);
        this.container.appendChild(this.dashboardSection);
        this.container.appendChild(this.cartView);

        this.bindEvents();
    }

    buildNav() {
        this.nav.innerHTML = '';

        const left = document.createElement('div');
        left.style.cssText = 'display:flex;align-items:center;gap:20px;';

        const brand = document.createElement('span');
        brand.className = 'nav-brand';
        brand.textContent = 'TechVault';
        left.appendChild(brand);

        const userSpan = document.createElement('span');
        userSpan.className = 'nav-user';
        userSpan.innerHTML = `Hello, <strong id="userName">${this.currentUser ? this.currentUser.name : ''}</strong>`;
        left.appendChild(userSpan);

        const right = document.createElement('div');
        right.className = 'nav-actions';

        const dashBtn = document.createElement('button');
        dashBtn.className = 'nav-btn nav-btn-ghost';
        dashBtn.id = 'dashboardBtn';
        dashBtn.textContent = 'Shop';
        right.appendChild(dashBtn);

        const cartBtn = document.createElement('button');
        cartBtn.className = 'nav-btn nav-btn-primary';
        cartBtn.id = 'cartBtn';
        const cartCount = this.cart.reduce((s, i) => s + i.quantity, 0);
        cartBtn.innerHTML = `Cart <span class="cart-badge" id="cartBadge">${cartCount}</span>`;
        right.appendChild(cartBtn);

        const logoutBtn = document.createElement('button');
        logoutBtn.className = 'nav-btn nav-btn-ghost';
        logoutBtn.id = 'logoutBtn';
        logoutBtn.textContent = 'Logout';
        right.appendChild(logoutBtn);

        this.nav.appendChild(left);
        this.nav.appendChild(right);
    }

    createLoginForm() {
        const form = document.createElement('div');
        form.className = 'form hidden';
        form.id = 'loginForm';
        form.innerHTML = `
            <div class="form-logo">TechVault</div>
            <h2>Sign in to your account</h2>
            <div class="input-group">
                <label for="loginEmail">Email address</label>
                <input type="email" id="loginEmail" placeholder="you@example.com" required>
                <div class="error" id="loginEmailError"></div>
            </div>
            <div class="input-group">
                <label for="loginPassword">Password</label>
                <input type="password" id="loginPassword" placeholder="Enter your password" required>
                <div class="error" id="loginPasswordError"></div>
            </div>
            <button class="form-btn" id="loginBtn">Sign In</button>
            <div class="link">Don't have an account? <a href="#" id="showRegister">Create one</a></div>
        `;
        return form;
    }

    createRegisterForm() {
        const form = document.createElement('div');
        form.className = 'form hidden';
        form.id = 'registerForm';
        form.innerHTML = `
            <div class="form-logo">TechVault</div>
            <h2>Create a new account</h2>
            <div class="input-group">
                <label for="registerName">Full name</label>
                <input type="text" id="registerName" placeholder="John Doe" required>
                <div class="error" id="registerNameError"></div>
            </div>
            <div class="input-group">
                <label for="registerEmail">Email address</label>
                <input type="email" id="registerEmail" placeholder="you@example.com" required>
                <div class="error" id="registerEmailError"></div>
            </div>
            <div class="input-group">
                <label for="registerPassword">Password</label>
                <input type="password" id="registerPassword" placeholder="Min. 6 characters" required>
                <div class="error" id="registerPasswordError"></div>
            </div>
            <div class="input-group">
                <label for="registerConfirmPassword">Confirm password</label>
                <input type="password" id="registerConfirmPassword" placeholder="Re-enter your password" required>
                <div class="error" id="registerConfirmPasswordError"></div>
            </div>
            <button class="form-btn" id="registerBtn">Create Account</button>
            <div class="link">Already have an account? <a href="#" id="showLogin">Sign in</a></div>
        `;
        return form;
    }

    createCartView() {
        const cart = document.createElement('div');
        cart.className = 'cart hidden';
        cart.id = 'cart';
        cart.innerHTML = `
            <h2>Shopping Cart</h2>
            <div id="cartItems"></div>
            <div class="cart-footer" id="cartFooter" style="display:none;">
                <div>
                    <div class="cart-total-label">Total</div>
                    <div class="cart-total-value" id="cartTotal">$0</div>
                </div>
                <button class="checkout-btn" id="checkoutBtn">Proceed to Checkout</button>
            </div>
        `;
        return cart;
    }

    bindEvents() {
        document.getElementById('loginBtn').addEventListener('click', () => this.login());
        document.getElementById('registerBtn').addEventListener('click', () => this.register());
        document.getElementById('showRegister').addEventListener('click', (e) => { e.preventDefault(); this.showRegister(); });
        document.getElementById('showLogin').addEventListener('click', (e) => { e.preventDefault(); this.showLogin(); });
        document.getElementById('dashboardBtn').addEventListener('click', () => this.showDashboard());
        document.getElementById('cartBtn').addEventListener('click', () => this.showCart());
        document.getElementById('logoutBtn').addEventListener('click', () => this.logout());
        document.getElementById('checkoutBtn').addEventListener('click', () => this.checkout());

        // Enter key support for forms
        document.getElementById('loginPassword').addEventListener('keydown', (e) => {
            if (e.key === 'Enter') this.login();
        });
        document.getElementById('registerConfirmPassword').addEventListener('keydown', (e) => {
            if (e.key === 'Enter') this.register();
        });
    }

    // ── Toast notifications ──
    showToast(message, type = 'success') {
        const icons = { success: '\u2714', error: '\u2718', info: '\u2139' };
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.innerHTML = `<span class="toast-icon">${icons[type] || icons.info}</span><span>${message}</span>`;
        this.toastContainer.appendChild(toast);

        setTimeout(() => {
            toast.style.animation = 'toastOut .3s ease-in forwards';
            toast.addEventListener('animationend', () => toast.remove());
        }, 2800);
    }

    // ── View management ──
    showLogin() {
        this.hideAll();
        this.nav.classList.add('hidden');
        this.loginForm.classList.remove('hidden');
    }

    showRegister() {
        this.hideAll();
        this.nav.classList.add('hidden');
        this.registerForm.classList.remove('hidden');
    }

    showDashboard() {
        this.hideAll();
        this.nav.classList.remove('hidden');
        this.dashboardSection.classList.remove('hidden');
        this.buildNav();
        this.bindNavEvents();
        this.renderDashboard();
    }

    showCart() {
        this.hideAll();
        this.nav.classList.remove('hidden');
        this.cartView.classList.remove('hidden');
        this.buildNav();
        this.bindNavEvents();
        this.renderCart();
    }

    bindNavEvents() {
        document.getElementById('dashboardBtn').addEventListener('click', () => this.showDashboard());
        document.getElementById('cartBtn').addEventListener('click', () => this.showCart());
        document.getElementById('logoutBtn').addEventListener('click', () => this.logout());
    }

    hideAll() {
        this.loginForm.classList.add('hidden');
        this.registerForm.classList.add('hidden');
        this.dashboardSection.classList.add('hidden');
        this.cartView.classList.add('hidden');
    }

    // ── Auth ──
    login() {
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        this.clearErrors('login');

        if (!this.validateEmail(email)) {
            this.showError('loginEmailError', 'Please enter a valid email address');
            return;
        }
        if (!password) {
            this.showError('loginPasswordError', 'Password is required');
            return;
        }

        const user = this.users.find(u => u.email === email && u.password === password);
        if (user) {
            this.currentUser = user;
            this.saveData();
            this.showToast(`Welcome back, ${user.name}!`, 'success');
            this.showDashboard();
        } else {
            this.showError('loginPasswordError', 'Invalid email or password');
        }
    }

    register() {
        const name = document.getElementById('registerName').value.trim();
        const email = document.getElementById('registerEmail').value.trim();
        const password = document.getElementById('registerPassword').value;
        const confirmPassword = document.getElementById('registerConfirmPassword').value;
        this.clearErrors('register');

        if (!name) {
            this.showError('registerNameError', 'Name is required');
            return;
        }
        if (!this.validateEmail(email)) {
            this.showError('registerEmailError', 'Please enter a valid email address');
            return;
        }
        if (password.length < 6) {
            this.showError('registerPasswordError', 'Password must be at least 6 characters');
            return;
        }
        if (password !== confirmPassword) {
            this.showError('registerConfirmPasswordError', 'Passwords do not match');
            return;
        }
        if (this.users.find(u => u.email === email)) {
            this.showError('registerEmailError', 'An account with this email already exists');
            return;
        }

        const user = { name, email, password };
        this.users.push(user);
        this.currentUser = user;
        this.saveData();
        this.showToast(`Account created! Welcome, ${name}!`, 'success');
        this.showDashboard();
    }

    validateEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    clearErrors(prefix) {
        document.querySelectorAll(`#${prefix}Form .error`).forEach(e => e.textContent = '');
    }

    showError(id, message) {
        const el = document.getElementById(id);
        if (el) el.textContent = message;
    }

    // ── Hero Slider Logic ──
    initHeroSlider(slider, count) {
        let current = 0;
        const track = slider.querySelector('.hero-track');
        const dots = slider.querySelectorAll('.hero-dot');
        const go = (idx) => {
            current = (idx + count) % count;
            track.style.transform = `translateX(-${current * 100}%)`;
            dots.forEach((d, i) => d.classList.toggle('active', i === current));
        };
        slider.querySelector('.hero-arrow.prev').addEventListener('click', () => { go(current - 1); resetAuto(); });
        slider.querySelector('.hero-arrow.next').addEventListener('click', () => { go(current + 1); resetAuto(); });
        dots.forEach(d => d.addEventListener('click', () => { go(+d.dataset.slide); resetAuto(); }));
        // Auto-play
        const startAuto = () => { this.heroSliderInterval = setInterval(() => go(current + 1), 5000); };
        const resetAuto = () => { clearInterval(this.heroSliderInterval); startAuto(); };
        startAuto();
        // Pause on hover
        slider.addEventListener('mouseenter', () => clearInterval(this.heroSliderInterval));
        slider.addEventListener('mouseleave', startAuto);
    }

    // ── Dashboard ──
    renderDashboard() {
        this.dashboardSection.innerHTML = '';
        if (this.heroSliderInterval) { clearInterval(this.heroSliderInterval); this.heroSliderInterval = null; }

        // Hero slider
        const heroSlides = [
            {
                title: 'Premium Tech,<br>Unbeatable Prices',
                desc: 'Discover our curated selection of the latest electronics. From powerful laptops to sleek wearables — everything you need, all in one place.',
                img: 'laptop.avif',
                alt: 'Featured Laptop'
            },
            {
                title: 'Next-Gen Phones,<br>Now Available',
                desc: 'Experience blazing performance and stunning displays. Upgrade to the latest smartphones with cutting-edge cameras and all-day battery life.',
                img: 'phone.png',
                alt: 'Featured Phone'
            },
            {
                title: 'Smart Wearables,<br>Smarter You',
                desc: 'Track your fitness, stay connected, and look great doing it. Our smartwatch collection combines style with powerful health insights.',
                img: 'smartwatch.png',
                alt: 'Featured Smartwatch'
            }
        ];

        const slider = document.createElement('div');
        slider.className = 'hero-slider';
        slider.innerHTML = `
            <div class="hero-track">
                ${heroSlides.map(s => `
                    <div class="hero-slide">
                        <div class="hero-text">
                            <h1>${s.title}</h1>
                            <p>${s.desc}</p>
                        </div>
                        <img class="hero-img" src="${s.img}" alt="${s.alt}">
                    </div>
                `).join('')}
            </div>
            <button class="hero-arrow prev" aria-label="Previous slide">&#10094;</button>
            <button class="hero-arrow next" aria-label="Next slide">&#10095;</button>
            <div class="hero-dots">
                ${heroSlides.map((_, i) => `<button class="hero-dot${i === 0 ? ' active' : ''}" data-slide="${i}"></button>`).join('')}
            </div>
        `;
        this.dashboardSection.appendChild(slider);
        this.initHeroSlider(slider, heroSlides.length);

        // Products heading
        const title = document.createElement('h2');
        title.className = 'section-title';
        title.textContent = 'All Products';
        this.dashboardSection.appendChild(title);

        // Products grid
        const productsDiv = document.createElement('div');
        productsDiv.className = 'products';
        productsDiv.id = 'products';
        this.dashboardSection.appendChild(productsDiv);

        this.renderProducts();
    }

    renderProducts() {
        const productsDiv = document.getElementById('products');
        productsDiv.innerHTML = '';

        this.products.forEach((product, index) => {
            const card = document.createElement('div');
            card.className = 'product';
            card.style.animationDelay = `${index * 0.08}s`;

            const stars = this.renderStars(product.rating);
            const badgeHTML = product.badge
                ? `<span class="product-badge badge-${product.badge.toLowerCase()}">${product.badge}</span>`
                : '';

            card.innerHTML = `
                <div class="product-img-wrap">
                    <img src="${product.image}" alt="${product.name}" loading="lazy">
                    ${badgeHTML}
                </div>
                <div class="product-body">
                    <div class="product-name">${product.name}</div>
                    <div class="product-rating">
                        <span class="product-stars">${stars}</span>
                        <span>${product.rating}</span>
                        <span>(${product.reviews})</span>
                    </div>
                    <div class="product-footer">
                        <span class="product-price">$${product.price}</span>
                    </div>
                </div>
            `;

            // Add to cart button
            const addBtn = document.createElement('button');
            addBtn.className = 'add-btn';
            addBtn.textContent = 'Add to Cart';
            addBtn.addEventListener('click', () => this.addToCart(product.id));
            card.querySelector('.product-footer').appendChild(addBtn);

            productsDiv.appendChild(card);
        });
    }

    renderStars(rating) {
        const full = Math.floor(rating);
        const half = rating % 1 >= 0.5 ? 1 : 0;
        const empty = 5 - full - half;
        return '\u2605'.repeat(full) + (half ? '\u00BD' : '') + '\u2606'.repeat(empty);
    }

    // ── Cart ──
    addToCart(productId) {
        const product = this.products.find(p => p.id === productId);
        const cartItem = this.cart.find(c => c.id === productId);
        if (cartItem) {
            cartItem.quantity++;
        } else {
            this.cart.push({ ...product, quantity: 1 });
        }
        this.saveData();
        this.updateCartCount();
        this.showToast(`${product.name} added to cart`, 'success');
    }

    updateCartCount() {
        const badge = document.getElementById('cartBadge');
        if (badge) {
            const count = this.cart.reduce((s, i) => s + i.quantity, 0);
            badge.textContent = count;
        }
    }

    renderCart() {
        const cartItemsDiv = document.getElementById('cartItems');
        const cartFooter = document.getElementById('cartFooter');
        cartItemsDiv.innerHTML = '';

        if (this.cart.length === 0) {
            cartFooter.style.display = 'none';
            cartItemsDiv.innerHTML = `
                <div class="cart-empty">
                    <div class="cart-empty-icon">\uD83D\uDED2</div>
                    <div class="cart-empty-text">Your cart is empty</div>
                </div>
            `;
            return;
        }

        cartFooter.style.display = 'flex';
        let total = 0;

        this.cart.forEach(item => {
            total += item.price * item.quantity;
            const row = document.createElement('div');
            row.className = 'cart-item';
            row.innerHTML = `
                <div class="cart-item-info">
                    <img class="cart-item-img" src="${item.image}" alt="${item.name}">
                    <div>
                        <div class="cart-item-name">${item.name}</div>
                        <div class="cart-item-meta">$${item.price} each</div>
                    </div>
                </div>
                <div class="cart-item-right">
                    <div class="cart-item-qty">
                        <button class="qty-btn qty-minus">\u2212</button>
                        <span class="qty-val">${item.quantity}</span>
                        <button class="qty-btn qty-plus">\u002B</button>
                    </div>
                    <span class="cart-item-price">$${item.price * item.quantity}</span>
                    <button class="remove-btn" title="Remove">\u2715</button>
                </div>
            `;

            row.querySelector('.qty-minus').addEventListener('click', () => this.updateQuantity(item.id, -1));
            row.querySelector('.qty-plus').addEventListener('click', () => this.updateQuantity(item.id, 1));
            row.querySelector('.remove-btn').addEventListener('click', () => this.removeFromCart(item.id));

            cartItemsDiv.appendChild(row);
        });

        document.getElementById('cartTotal').textContent = `$${total.toLocaleString()}`;
    }

    updateQuantity(productId, delta) {
        const item = this.cart.find(c => c.id === productId);
        if (!item) return;
        item.quantity += delta;
        if (item.quantity <= 0) {
            this.removeFromCart(productId);
            return;
        }
        this.saveData();
        this.updateCartCount();
        this.renderCart();
    }

    removeFromCart(productId) {
        const item = this.cart.find(c => c.id === productId);
        this.cart = this.cart.filter(c => c.id !== productId);
        this.saveData();
        this.updateCartCount();
        this.renderCart();
        if (item) this.showToast(`${item.name} removed from cart`, 'info');
    }

    checkout() {
        if (this.cart.length === 0) {
            this.showToast('Your cart is empty', 'error');
            return;
        }
        const total = this.cart.reduce((s, i) => s + i.price * i.quantity, 0);
        this.showToast(`Order placed! Total: $${total.toLocaleString()}`, 'success');
        this.cart = [];
        this.saveData();
        this.updateCartCount();
        this.renderCart();
    }

    logout() {
        this.currentUser = null;
        localStorage.removeItem('currentUser');
        this.showToast('Signed out successfully', 'info');
        this.showLogin();
    }
}

const app = new ECommerceApp();