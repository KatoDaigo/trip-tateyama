// 新しいインタラクティブ機能付きJavaScript
document.addEventListener('DOMContentLoaded', function() {
    // スムーズスクロール
    const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // ヘッダーの背景変更
    const header = document.querySelector('.header');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
            header.style.boxShadow = '0 2px 30px rgba(0, 0, 0, 0.15)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        }
    });

    // お問い合わせフォームの処理
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            if (name && email && message) {
                showNotification('お問い合わせありがとうございます！', 'success');
                contactForm.reset();
            } else {
                showNotification('すべての項目を入力してください。', 'error');
            }
        });
    }

    // プランボタンの処理
    const planButtons = document.querySelectorAll('.plan-button');
    planButtons.forEach(button => {
        button.addEventListener('click', function() {
            const planName = this.parentElement.querySelector('h3').textContent;
            showModal(`<h3>${planName}</h3><p>詳細情報を表示中...</p><p>お問い合わせフォームからご相談ください。</p>`);
        });
    });

    // 要素のアニメーション
    const animatedElements = document.querySelectorAll('.spot-card, .gallery-item, .plan-card');
    const elementObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    });

    animatedElements.forEach(el => elementObserver.observe(el));

    // モバイルメニューの切り替え
    const mobileMenuToggle = document.createElement('button');
    mobileMenuToggle.className = 'mobile-menu-toggle';
    mobileMenuToggle.innerHTML = '<span></span><span></span><span></span>';
    
    const navContainer = document.querySelector('.nav-container');
    navContainer.appendChild(mobileMenuToggle);

    mobileMenuToggle.addEventListener('click', function() {
        const navMenu = document.querySelector('.nav-menu');
        navMenu.classList.toggle('active');
        this.classList.toggle('active');
    });

    // カウントダウンタイマー
    createCountdownTimer();

    // ダークモード切り替え
    createDarkModeToggle();

    // メンバー紹介のインタラクティブ機能
    setupMemberInteraction();

    // パーティクル背景
    createParticleBackground();
});

// 通知表示機能
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// モーダル表示機能
function showModal(content) {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="modal-close">&times;</span>
            ${content}
        </div>
    `;
    
    document.body.appendChild(modal);
    
    setTimeout(() => modal.classList.add('show'), 100);
    
    modal.addEventListener('click', function(e) {
        if (e.target === modal || e.target.classList.contains('modal-close')) {
            modal.classList.remove('show');
            setTimeout(() => document.body.removeChild(modal), 300);
        }
    });
}

// カウントダウンタイマー
function createCountdownTimer() {
    const timerSection = document.createElement('section');
    timerSection.className = 'countdown-timer';
    timerSection.innerHTML = `
        <div class="container">
            <h2 class="section-title">次の旅行まで</h2>
            <div class="timer-grid">
                <div class="timer-item">
                    <span class="timer-number" id="days">00</span>
                    <span class="timer-label">日</span>
                </div>
                <div class="timer-item">
                    <span class="timer-number" id="hours">00</span>
                    <span class="timer-label">時間</span>
                </div>
                <div class="timer-item">
                    <span class="timer-number" id="minutes">00</span>
                    <span class="timer-label">分</span>
                </div>
                <div class="timer-item">
                    <span class="timer-number" id="seconds">00</span>
                    <span class="timer-label">秒</span>
                </div>
            </div>
        </div>
    `;
    
    const heroSection = document.querySelector('.hero');
    heroSection.parentNode.insertBefore(timerSection, heroSection.nextSibling);
    
    // カウントダウンの更新
    function updateCountdown() {
        const now = new Date().getTime();
        const targetDate = new Date('2025-08-19T23:59:59').getTime();
        const distance = targetDate - now;
        
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        document.getElementById('days').textContent = days.toString().padStart(2, '0');
        document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
        document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
        document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
    }
    
    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// ダークモード切り替え
function createDarkModeToggle() {
    const toggle = document.createElement('button');
    toggle.className = 'dark-mode-toggle';
    toggle.innerHTML = '🌙';
    toggle.title = 'ダークモード切り替え';
    
    const navContainer = document.querySelector('.nav-container');
    navContainer.appendChild(toggle);
    
    toggle.addEventListener('click', function() {
        document.body.classList.toggle('dark-mode');
        this.innerHTML = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';
        
        // ローカルストレージに保存
        localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
    });
    
    // ローカルストレージから復元
    if (localStorage.getItem('darkMode') === 'true') {
        document.body.classList.add('dark-mode');
        toggle.innerHTML = '☀️';
    }
}

// メンバー紹介のインタラクティブ機能
function setupMemberInteraction() {
    const memberItems = document.querySelectorAll('.gallery-item');
    
    memberItems.forEach(item => {
        item.addEventListener('click', function() {
            const memberName = this.querySelector('.gallery-overlay span').textContent;
            const memberImage = this.querySelector('img').src;
            
            showModal(`
                <div class="member-modal">
                    <img src="${memberImage}" alt="${memberName}" class="member-modal-image">
                    <h3>${memberName}</h3>
                    <p>このメンバーについての詳細情報がここに表示されます。</p>
                    <div class="member-stats">
                        <div class="stat">
                            <span class="stat-number">${Math.floor(Math.random() * 100) + 1}</span>
                            <span class="stat-label">旅行回数</span>
                        </div>
                        <div class="stat">
                            <span class="stat-number">${Math.floor(Math.random() * 50) + 1}</span>
                            <span class="stat-label">お気に入りスポット</span>
                        </div>
                    </div>
                </div>
            `);
        });
    });
}

// パーティクル背景
function createParticleBackground() {
    const canvas = document.createElement('canvas');
    canvas.className = 'particle-canvas';
    document.body.appendChild(canvas);
    
    const ctx = canvas.getContext('2d');
    let particles = [];
    
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    
    function createParticle() {
        return {
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 2,
            vy: (Math.random() - 0.5) * 2,
            size: Math.random() * 3 + 1,
            opacity: Math.random() * 0.5 + 0.2
        };
    }
    
    function initParticles() {
        particles = [];
        for (let i = 0; i < 50; i++) {
            particles.push(createParticle());
        }
    }
    
    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(particle => {
            particle.x += particle.vx;
            particle.y += particle.vy;
            
            if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
            if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;
            
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(44, 90, 160, ${particle.opacity})`;
            ctx.fill();
        });
        
        requestAnimationFrame(animateParticles);
    }
    
    resizeCanvas();
    initParticles();
    animateParticles();
    
    window.addEventListener('resize', resizeCanvas);
}

// スタイルの動的追加
const style = document.createElement('style');
style.textContent = `
    .notification {
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 2rem;
        border-radius: 8px;
        color: white;
        font-weight: 600;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        z-index: 10000;
    }
    
    .notification.show {
        transform: translateX(0);
    }
    
    .notification.success {
        background: #27ae60;
    }
    
    .notification.error {
        background: #e74c3c;
    }
    
    .notification.info {
        background: #3498db;
    }
    
    .modal {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 10000;
    }
    
    .modal.show {
        opacity: 1;
        visibility: visible;
    }
    
    .modal-content {
        background: white;
        padding: 2rem;
        border-radius: 15px;
        max-width: 500px;
        width: 90%;
        position: relative;
        transform: scale(0.7);
        transition: transform 0.3s ease;
    }
    
    .modal.show .modal-content {
        transform: scale(1);
    }
    
    .modal-close {
        position: absolute;
        top: 10px;
        right: 20px;
        font-size: 2rem;
        cursor: pointer;
        color: #666;
    }
    
    .modal-close:hover {
        color: #333;
    }
    
    .countdown-timer {
        padding: 3rem 0;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
    }
    
    .timer-grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 2rem;
        max-width: 600px;
        margin: 0 auto;
    }
    
    .timer-item {
        text-align: center;
    }
    
    .timer-number {
        display: block;
        font-size: 3rem;
        font-weight: 700;
        margin-bottom: 0.5rem;
    }
    
    .timer-label {
        font-size: 1.1rem;
        opacity: 0.9;
    }
    
    .dark-mode-toggle {
        background: none;
        border: none;
        font-size: 1.5rem;
        cursor: pointer;
        padding: 0.5rem;
        border-radius: 50%;
        transition: all 0.3s ease;
    }
    
    .dark-mode-toggle:hover {
        background: rgba(0, 0, 0, 0.1);
    }
    
    .dark-mode {
        background: #1a1a1a;
        color: #fff;
    }
    
    .dark-mode .header {
        background: rgba(26, 26, 26, 0.95) !important;
    }
    
    .dark-mode .spot-card,
    .dark-mode .plan-card,
    .dark-mode .contact-form {
        background: #2d2d2d;
        color: #fff;
    }
    
    .dark-mode .section-title {
        color: #64b5f6;
    }
    
    .member-modal {
        text-align: center;
    }
    
    .member-modal-image {
        width: 150px;
        height: 150px;
        border-radius: 50%;
        object-fit: cover;
        margin-bottom: 1rem;
    }
    
    .member-stats {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 1rem;
        margin-top: 1rem;
    }
    
    .stat {
        text-align: center;
        padding: 1rem;
        background: #f8f9fa;
        border-radius: 8px;
    }
    
    .stat-number {
        display: block;
        font-size: 2rem;
        font-weight: 700;
        color: #2c5aa0;
    }
    
    .stat-label {
        font-size: 0.9rem;
        color: #666;
    }
    
    .particle-canvas {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: -1;
    }
    
    .mobile-menu-toggle {
        display: none;
        background: none;
        border: none;
        cursor: pointer;
        padding: 0.5rem;
        flex-direction: column;
        gap: 4px;
    }
    
    .mobile-menu-toggle span {
        display: block;
        width: 25px;
        height: 3px;
        background: #333;
        transition: all 0.3s ease;
    }
    
    .mobile-menu-toggle.active span:nth-child(1) {
        transform: rotate(45deg) translate(5px, 5px);
    }
    
    .mobile-menu-toggle.active span:nth-child(2) {
        opacity: 0;
    }
    
    .mobile-menu-toggle.active span:nth-child(3) {
        transform: rotate(-45deg) translate(7px, -6px);
    }
    
    .animate-in {
        animation: slideInUp 0.6s ease forwards;
    }
    
    @keyframes slideInUp {
        from {
            opacity: 0;
            transform: translateY(50px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @media (max-width: 768px) {
        .mobile-menu-toggle {
            display: flex;
        }
        
        .nav-menu {
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: white;
            flex-direction: column;
            padding: 1rem;
            box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
            transform: translateY(-100%);
            opacity: 0;
            transition: all 0.3s ease;
        }
        
        .nav-menu.active {
            transform: translateY(0);
            opacity: 1;
        }
        
        .timer-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 1rem;
        }
        
        .timer-number {
            font-size: 2rem;
        }
    }
`;

document.head.appendChild(style);
