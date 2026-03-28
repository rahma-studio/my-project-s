/* ============================================
   RAHMA BOUTIQUE — JavaScript
   Features: i18n (EN/AR), navbar, scroll
   reveal, testimonial slider, hero particles,
   form handling, active nav tracking
   ============================================ */

// ── 1. TRANSLATION DICTIONARY ──────────────────────────────────────────────
const translations = {
    en: {
        page_title: "Rahma Boutique | Luxury Fashion & Beauty in Laghouat",
        brand_name: "Rahma",
        brand_sub: "Boutique",
        nav_story: "Our Story",
        nav_collections: "Collections",
        nav_lookbook: "Lookbook",
        nav_testimonials: "Testimonials",
        nav_visit: "Visit",
        nav_cta: "Discover",
        hero_badge: "Laghouat's Premier Boutique",
        hero_line1: "Where Elegance",
        hero_line2: "Meets",
        hero_line2_em: "Heritage",
        hero_subtitle: "Curated luxury fashion & beauty — exclusively for the discerning woman",
        btn_explore: "Explore Collections",
        btn_story: "Our Story",
        scroll_cue: "Scroll",
        eyebrow_story: "Our Story",
        story_title_1: "A Legacy of",
        story_title_2: "Refined Taste",
        story_lead: "Born in the heart of Laghouat, Rahma Boutique was founded on a single vision — to bring world-class fashion within reach of the Algerian woman who demands more.",
        story_body: "We curate each piece with intention: from the finest European Haute Couture to artisanal North African craftsmanship. Every collection tells a story of culture, femininity, and timeless grace.",
        badge_est: "Est. 2018",
        stat_years: "Years of Excellence",
        stat_clients: "Loyal Clients",
        stat_brands: "Curated Brands",
        eyebrow_collections: "What We Offer",
        col_title_1: "Our",
        col_title_2: " Collections",
        col_subtitle: "An artfully curated selection spanning fashion, beauty, and lifestyle — chosen to elevate every dimension of a woman's world.",
        col_fashion_title: "Haute Couture",
        col_fashion_desc: "Exclusive runway-inspired pieces from Europe's finest ateliers.",
        col_beauty_title: "Luxury Beauty",
        col_beauty_desc: "Prestige cosmetics, skincare, and world-renowned fragrances.",
        col_lifestyle_title: "Accessories & Jewels",
        col_lifestyle_desc: "Fine jewellery, handbags, and curated lifestyle pieces.",
        col_styling_title: "Personal Styling",
        col_styling_desc: "Bespoke styling sessions tailored to your unique elegance.",
        btn_discover: "Discover →",
        eyebrow_lookbook: "Visual Journey",
        look_title_1: "The",
        look_title_2: " Lookbook",
        look_1: "Automne / Hiver",
        look_2: "Couture Details",
        look_3: "Fine Jewellery",
        look_4: "Spring Collection",
        look_5: "Beauty Ritual",
        eyebrow_testi: "What They Say",
        testi_title_1: "Client",
        testi_title_2: " Impressions",
        testi_rating: "5.0 — Exceptionally Rated",
        testi_1: '"Rahma Boutique completely transformed my wardrobe. The curation is so refined — every piece they recommended felt made for me. There is nowhere else like it in Laghouat."',
        testi_2: '"The personal styling session was an extraordinary experience. They understood my style instantly and introduced me to pieces I never would have discovered on my own."',
        testi_3: '"The fragrance collection alone is worth the visit. Rare oud compositions and prestigious European houses under one exquisite roof. Truly a world-class experience."',
        eyebrow_visit: "Find Us",
        visit_title_1: "Plan Your",
        visit_title_2: " Visit",
        visit_addr_lbl: "Address",
        visit_addr_val: "Centre Commercial, Laghouat<br>03000, Algeria",
        visit_hours_lbl: "Opening Hours",
        visit_hours_val: "Sunday – Thursday: 10:00 – 22:00<br>Friday: 14:00 – 22:00",
        visit_phone_lbl: "Reservations",
        visit_whatsapp: "Message us directly",
        form_title: "Book a Styling Session",
        form_name: "Your Name",
        form_phone: "Phone Number",
        form_service_lbl: "Select a Service",
        form_svc_1: "Haute Couture Consultation",
        form_svc_2: "Beauty & Fragrance",
        form_svc_3: "Personal Styling Session",
        form_svc_4: "Trousseau Planning",
        form_note: "Any special requests...",
        btn_book: "Book Appointment",
        footer_desc: "Laghouat's most exclusive destination for luxury fashion, beauty, and personal styling. Where every woman becomes her finest self.",
        footer_nav_title: "Explore",
        footer_services_title: "Services",
        footer_contact_title: "Contact",
        footer_trousseau: "Trousseau Planning",
        footer_addr: "Laghouat, Algeria",
        footer_hours: "10:00 – 22:00 Daily",
        footer_copyright: "© 2026 Rahma Boutique. All rights reserved.",
        footer_privacy: "Privacy Policy",
        footer_terms: "Terms of Use"
    },
    ar: {
        page_title: "بوتيك رحمة | أزياء وجمال فاخر في الأغواط",
        brand_name: "رحمة",
        brand_sub: "بوتيك",
        nav_story: "قصتنا",
        nav_collections: "المجموعات",
        nav_lookbook: "ألبوم الأزياء",
        nav_testimonials: "آراء العملاء",
        nav_visit: "زيارتنا",
        nav_cta: "اكتشفي",
        hero_badge: "الوجهة الأولى للأناقة في الأغواط",
        hero_line1: "حيث تلتقي الأناقة",
        hero_line2: "بعبق",
        hero_line2_em: "التراث",
        hero_subtitle: "أزياء وجمال فاخر مُختار بعناية — لكل سيدة تستحق الأفضل",
        btn_explore: "استكشفي المجموعات",
        btn_story: "قصتنا",
        scroll_cue: "للأسفل",
        eyebrow_story: "قصتنا",
        story_title_1: "إرث من",
        story_title_2: "الذوق الرفيع",
        story_lead: "وُلد بوتيك رحمة في قلب الأغواط من رؤية واحدة: إتاحة الأزياء العالمية الراقية للمرأة الجزائرية التي تطمح إلى الأفضل.",
        story_body: "نختار كل قطعة بعناية فائقة، من أرقى دور الأزياء الأوروبية إلى الحرف اليدوية الشمال أفريقية الأصيلة. كل مجموعة تحكي قصة أنوثة وثقافة وأناقة خارج الزمن.",
        badge_est: "تأسس عام 2018",
        stat_years: "سنوات من التميز",
        stat_clients: "عميلة وفية",
        stat_brands: "علامة تجارية مختارة",
        eyebrow_collections: "ما نقدمه",
        col_title_1: "مجموعاتنا",
        col_title_2: " الحصرية",
        col_subtitle: "تشكيلة مدروسة تمتد بين الأزياء والجمال ونمط الحياة — لترتقي بكل جانب من جوانب عالمك.",
        col_fashion_title: "الأزياء الراقية",
        col_fashion_desc: "قطع حصرية مستوحاة من أرفع مراسم الأزياء الأوروبية.",
        col_beauty_title: "الجمال الفاخر",
        col_beauty_desc: "مستحضرات تجميل فاخرة، عناية بالبشرة، وعطور عالمية مرموقة.",
        col_lifestyle_title: "المجوهرات والإكسسوار",
        col_lifestyle_desc: "مجوهرات رفيعة، حقائب مصممة، وإكسسوار راقي مُنتقى.",
        col_styling_title: "التوجيه الشخصي",
        col_styling_desc: "جلسات تنسيق أزياء مصممة خصيصاً لأناقتك الفريدة.",
        btn_discover: "اكتشفي ←",
        eyebrow_lookbook: "رحلة بصرية",
        look_title_1: "ألبوم",
        look_title_2: " الأزياء",
        look_1: "خريف / شتاء",
        look_2: "تفاصيل الكوتور",
        look_3: "مجوهرات رفيعة",
        look_4: "مجموعة الربيع",
        look_5: "طقوس الجمال",
        eyebrow_testi: "ماذا يقلن",
        testi_title_1: "انطباعات",
        testi_title_2: " العميلات",
        testi_rating: "5.0 — تقييم استثنائي",
        testi_1: '«بوتيك رحمة غيّر خزانة ملابسي تماماً. الاختيار دقيق ومتميز للغاية — كل قطعة أوصوا بها شعرت أنها صُنعت لي. لا يوجد مكان مثله في الأغواط.»',
        testi_2: '«جلسة التنسيق الشخصي كانت تجربة لا تُنسى. فهموا ذوقي فوراً وعرفوني على قطع لم أكن لأكتشفها بمفردي أبداً.»',
        testi_3: '«مجموعة العطور وحدها تستحق الزيارة. تركيبات عود نادرة ودور أوروبية مرموقة تحت سقف واحد رائع. تجربة عالمية المستوى.»',
        eyebrow_visit: "جدينا",
        visit_title_1: "خططي",
        visit_title_2: " لزيارتك",
        visit_addr_lbl: "العنوان",
        visit_addr_val: "المركز التجاري، الأغواط<br>03000، الجزائر",
        visit_hours_lbl: "ساعات العمل",
        visit_hours_val: "الأحد – الخميس: 10:00 – 22:00<br>الجمعة: 14:00 – 22:00",
        visit_phone_lbl: "الحجوزات",
        visit_whatsapp: "راسلينا مباشرة",
        form_title: "احجزي جلسة تنسيق",
        form_name: "اسمك",
        form_phone: "رقم الهاتف",
        form_service_lbl: "اختاري الخدمة",
        form_svc_1: "استشارة الأزياء الراقية",
        form_svc_2: "الجمال والعطور",
        form_svc_3: "جلسة التنسيق الشخصي",
        form_svc_4: "تخطيط الجهاز",
        form_note: "أي طلبات خاصة...",
        btn_book: "حجز موعد",
        footer_desc: "الوجهة الأكثر حصرية في الأغواط للأزياء الفاخرة والجمال والتنسيق الشخصي. حيث تصبح كل امرأة في أبهى صورها.",
        footer_nav_title: "استكشفي",
        footer_services_title: "الخدمات",
        footer_contact_title: "تواصلي معنا",
        footer_trousseau: "تخطيط الجهاز",
        footer_addr: "الأغواط، الجزائر",
        footer_hours: "10:00 – 22:00 يومياً",
        footer_copyright: "© 2026 بوتيك رحمة. جميع الحقوق محفوظة.",
        footer_privacy: "سياسة الخصوصية",
        footer_terms: "شروط الاستخدام"
    }
};

// ── 2. DOM READY ────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {

    // ── 2.1 I18N ──────────────────────────────────────────────────────────
    const langToggleBtn = document.getElementById('langToggleBtn');
    const spanEn = document.querySelector('.lang-en');
    const spanAr = document.querySelector('.lang-ar');
    let currentLang = localStorage.getItem('rahmaLang') || 'en';

    function applyTranslation(lang) {
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang] && translations[lang][key] !== undefined) {
                el.innerHTML = translations[lang][key];
            }
        });
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (translations[lang] && translations[lang][key]) {
                el.setAttribute('placeholder', translations[lang][key]);
            }
        });
        if (lang === 'ar') {
            document.documentElement.dir = 'rtl';
            document.documentElement.lang = 'ar';
            document.body.classList.add('rtl-mode');
            spanEn.classList.remove('active');
            spanAr.classList.add('active');
        } else {
            document.documentElement.dir = 'ltr';
            document.documentElement.lang = 'en';
            document.body.classList.remove('rtl-mode');
            spanAr.classList.remove('active');
            spanEn.classList.add('active');
        }
    }

    applyTranslation(currentLang);

    if (langToggleBtn) {
        langToggleBtn.addEventListener('click', () => {
            currentLang = currentLang === 'en' ? 'ar' : 'en';
            localStorage.setItem('rahmaLang', currentLang);
            applyTranslation(currentLang);
        });
    }

    // ── 2.2 NAVBAR SCROLL STATE ───────────────────────────────────────────
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 60);
    }, { passive: true });

    // ── 2.3 MOBILE MENU ───────────────────────────────────────────────────
    const menuToggle = document.getElementById('menuToggle');
    const navLinks   = document.getElementById('navLinks');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            const isOpen = navLinks.classList.toggle('active');
            menuToggle.classList.toggle('open', isOpen);
            document.body.style.overflow = isOpen ? 'hidden' : '';
        });
        navLinks.querySelectorAll('a').forEach(a => {
            a.addEventListener('click', () => {
                navLinks.classList.remove('active');
                menuToggle.classList.remove('open');
                document.body.style.overflow = '';
            });
        });
    }

    // ── 2.4 ACTIVE NAV LINK ON SCROLL ────────────────────────────────────
    const allSections = document.querySelectorAll('section');
    const navItems    = navLinks ? navLinks.querySelectorAll('a') : [];

    window.addEventListener('scroll', () => {
        let current = '';
        allSections.forEach(sec => {
            if (window.scrollY >= sec.offsetTop - 180) current = sec.id;
        });
        navItems.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
        });
    }, { passive: true });

    // ── 2.5 SCROLL REVEAL ─────────────────────────────────────────────────
    const revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.scroll-reveal').forEach(el => revealObserver.observe(el));

    // ── 2.6 HERO PARTICLES ────────────────────────────────────────────────
    const particleContainer = document.getElementById('heroParticles');
    if (particleContainer) {
        const count = 18;
        for (let i = 0; i < count; i++) {
            const p = document.createElement('div');
            p.className = 'particle';
            p.style.cssText = `
                left: ${Math.random() * 100}%;
                top: ${20 + Math.random() * 70}%;
                --dur: ${6 + Math.random() * 8}s;
                --del: ${Math.random() * 5}s;
                width: ${1 + Math.random() * 2}px;
                height: ${1 + Math.random() * 2}px;
            `;
            particleContainer.appendChild(p);
        }
    }

    // ── 2.7 TESTIMONIAL SLIDER ────────────────────────────────────────────
    const track    = document.getElementById('testiTrack');
    const dotsWrap = document.getElementById('testiDots');
    const prevBtn  = document.getElementById('prevTesti');
    const nextBtn  = document.getElementById('nextTesti');

    if (track && dotsWrap) {
        const cards = track.querySelectorAll('.testi-card');
        let current = 0;

        // Build dots
        cards.forEach((_, i) => {
            const dot = document.createElement('button');
            dot.className = 'testi-dot' + (i === 0 ? ' active' : '');
            dot.setAttribute('aria-label', `Testimonial ${i + 1}`);
            dot.addEventListener('click', () => goTo(i));
            dotsWrap.appendChild(dot);
        });

        function goTo(index) {
            current = (index + cards.length) % cards.length;
            const dir = document.documentElement.dir === 'rtl' ? -1 : 1;
            track.style.transform = `translateX(${dir * -current * 100}%)`;
            dotsWrap.querySelectorAll('.testi-dot').forEach((d, i) => {
                d.classList.toggle('active', i === current);
            });
        }

        if (prevBtn) prevBtn.addEventListener('click', () => goTo(current - 1));
        if (nextBtn) nextBtn.addEventListener('click', () => goTo(current + 1));

        // Auto-advance
        let autoplay = setInterval(() => goTo(current + 1), 5000);
        [prevBtn, nextBtn].forEach(btn => {
            if (btn) btn.addEventListener('click', () => {
                clearInterval(autoplay);
                autoplay = setInterval(() => goTo(current + 1), 5000);
            });
        });

        // Touch swipe
        let startX = 0;
        track.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
        track.addEventListener('touchend', e => {
            const diff = startX - e.changedTouches[0].clientX;
            if (Math.abs(diff) > 50) goTo(current + (diff > 0 ? 1 : -1));
        });
    }

    // ── 2.8 BRAND STRIP — pause on hover ─────────────────────────────────
    const strip = document.querySelector('.strip-inner');
    if (strip) {
        strip.addEventListener('mouseenter', () => strip.style.animationPlayState = 'paused');
        strip.addEventListener('mouseleave', () => strip.style.animationPlayState = 'running');
    }

    // ── 2.9 BOOKING FORM ──────────────────────────────────────────────────
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', e => {
            e.preventDefault();
            const btn = bookingForm.querySelector('[type="submit"]');
            const originalHTML = btn.innerHTML;

            const loadingTxt = currentLang === 'ar' ? 'جاري الإرسال...' : 'Booking...';
            btn.innerHTML = `${loadingTxt} <i class="fa-solid fa-spinner fa-spin"></i>`;
            btn.disabled = true;

            setTimeout(() => {
                const successTitle = currentLang === 'ar' ? 'تم الحجز بنجاح!' : 'Appointment Booked!';
                const successDesc  = currentLang === 'ar'
                    ? 'شكراً لك! سيتواصل معك فريقنا لتأكيد الموعد.'
                    : 'Thank you! Our team will contact you shortly to confirm your appointment.';

                bookingForm.innerHTML = `
                    <div style="text-align:center; padding: 2rem 0;">
                        <div style="font-size: 3.5rem; margin-bottom: 1rem; background: var(--gold-grad); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">✦</div>
                        <h3 style="font-family: var(--font-display); font-size: 2rem; font-weight: 300; color: var(--gold); margin-bottom: 0.75rem;">${successTitle}</h3>
                        <p style="color: var(--text-muted); font-size: 0.95rem; max-width: 340px; margin: 0 auto;">${successDesc}</p>
                    </div>`;
            }, 1500);
        });
    }

    // ── 2.10 SMOOTH ANCHOR OFFSET ─────────────────────────────────────────
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', e => {
            const target = document.querySelector(anchor.getAttribute('href'));
            if (!target) return;
            e.preventDefault();
            const offset = navbar ? navbar.offsetHeight + 20 : 80;
            window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
        });
    });

    // ── 2.11 SHOP i18n KEYS ───────────────────────────────────────────────
    translations.en.eyebrow_shop  = 'Shop Now';
    translations.en.shop_title_1  = 'Curated';
    translations.en.shop_title_2  = ' Selection';
    translations.en.shop_subtitle = 'A handpicked curation of our finest pieces — add to your cart and our team will prepare your order for in-store or delivery.';
    translations.ar.eyebrow_shop  = 'تسوقي الآن';
    translations.ar.shop_title_1  = 'تشكيلة';
    translations.ar.shop_title_2  = ' مختارة';
    translations.ar.shop_subtitle = 'مجموعة منتقاة من أجمل قطعنا — أضيفيها إلى سلة التسوق وسيجهز فريقنا طلبك للاستلام أو التوصيل.';

    applyTranslation(currentLang);

});

// ── 3. SHOPPING CART MODULE ──────────────────────────────────────────────────
(function () {
    'use strict';

    // ── State ────────────────────────────────────────────────────────────────
    let cart = []; // [{id, name, price, img, size, qty}]

    // ── DOM refs ─────────────────────────────────────────────────────────────
    const cartNavBtn       = document.getElementById('cartNavBtn');
    const cartBadge        = document.getElementById('cartBadge');
    const cartDrawer       = document.getElementById('cartDrawer');
    const cartOverlay      = document.getElementById('cartOverlay');
    const cartCloseBtn     = document.getElementById('cartCloseBtn');
    const cartItemsList    = document.getElementById('cartItemsList');
    const cartEmpty        = document.getElementById('cartEmpty');
    const cartFooter       = document.getElementById('cartFooter');
    const cartSubtotal     = document.getElementById('cartSubtotal');
    const cartTotal        = document.getElementById('cartTotal');
    const btnCheckout      = document.getElementById('btnCheckout');
    const btnClearCart     = document.getElementById('btnClearCart');

    const orderModalOverlay = document.getElementById('orderModalOverlay');
    const orderModalClose   = document.getElementById('orderModalClose');
    const orderSummaryItems = document.getElementById('orderSummaryItems');
    const orderModalTotal   = document.getElementById('orderModalTotal');
    const orderForm         = document.getElementById('orderForm');
    const orderSuccess      = document.getElementById('orderSuccess');
    const orderModalHeader  = document.getElementById('orderModalHeader');
    const orderModalBody    = document.getElementById('orderModalBody');
    const orderNumber       = document.getElementById('orderNumber');
    const orderSuccessClose = document.getElementById('orderSuccessClose');
    const orderDelivery     = document.getElementById('orderDelivery');

    // ── Helpers ──────────────────────────────────────────────────────────────
    function fmtPrice(n) {
        return n.toLocaleString('fr-DZ') + ' DZD';
    }

    function genOrderId() {
        return 'RHM-' + Math.floor(100000 + Math.random() * 900000);
    }

    function totalItems() {
        return cart.reduce((s, i) => s + i.qty, 0);
    }

    function subtotal() {
        return cart.reduce((s, i) => s + i.price * i.qty, 0);
    }

    // ── Badge ────────────────────────────────────────────────────────────────
    function updateBadge() {
        const count = totalItems();
        cartBadge.textContent = count;
        cartBadge.classList.toggle('visible', count > 0);
    }

    // ── Render cart items ────────────────────────────────────────────────────
    function renderCart() {
        // Remove all .cart-item nodes (keep cartEmpty)
        cartItemsList.querySelectorAll('.cart-item').forEach(el => el.remove());

        const hasItems = cart.length > 0;
        cartEmpty.style.display = hasItems ? 'none' : 'flex';
        cartFooter.style.display = hasItems ? 'flex' : 'none';

        if (!hasItems) return;

        cart.forEach(item => {
            const el = document.createElement('div');
            el.className = 'cart-item';
            el.dataset.cartId = item.cartId;
            el.innerHTML = `
                <div class="cart-item-img">
                    <img src="${item.img}" alt="${item.name}" loading="lazy">
                </div>
                <div class="cart-item-info">
                    <span class="cart-item-name">${item.name}</span>
                    ${item.size ? `<span class="cart-item-size">Size: ${item.size}</span>` : ''}
                    <span class="cart-item-price">${fmtPrice(item.price * item.qty)}</span>
                </div>
                <div class="cart-item-qty">
                    <button class="qty-btn qty-up" data-cart-id="${item.cartId}" aria-label="Increase">+</button>
                    <span class="qty-num">${item.qty}</span>
                    <button class="qty-btn qty-down" data-cart-id="${item.cartId}" aria-label="Decrease">−</button>
                    <button class="qty-remove" data-cart-id="${item.cartId}" aria-label="Remove">
                        <i class="fa-solid fa-xmark"></i>
                    </button>
                </div>
            `;
            cartItemsList.appendChild(el);
        });

        // update totals
        const sub = subtotal();
        cartSubtotal.textContent = fmtPrice(sub);
        cartTotal.textContent    = fmtPrice(sub);
    }

    // ── Add to cart ──────────────────────────────────────────────────────────
    function addToCart(id, name, price, img, size) {
        const existing = cart.find(i => i.id === id && i.size === size);
        if (existing) {
            existing.qty++;
        } else {
            cart.push({
                cartId: id + '-' + Date.now(),
                id, name, price: Number(price), img, size, qty: 1
            });
        }
        updateBadge();
        renderCart();
    }

    // ── Qty change / remove ──────────────────────────────────────────────────
    cartItemsList.addEventListener('click', e => {
        const upBtn     = e.target.closest('.qty-up');
        const downBtn   = e.target.closest('.qty-down');
        const removeBtn = e.target.closest('.qty-remove');

        if (upBtn) {
            const cid = upBtn.dataset.cartId;
            const item = cart.find(i => i.cartId === cid);
            if (item) { item.qty++; renderCart(); updateBadge(); }
        }
        if (downBtn) {
            const cid = downBtn.dataset.cartId;
            const idx = cart.findIndex(i => i.cartId === cid);
            if (idx !== -1) {
                cart[idx].qty--;
                if (cart[idx].qty <= 0) cart.splice(idx, 1);
                renderCart();
                updateBadge();
            }
        }
        if (removeBtn) {
            const cid = removeBtn.dataset.cartId;
            cart = cart.filter(i => i.cartId !== cid);
            renderCart();
            updateBadge();
        }
    });

    // ── Clear cart ───────────────────────────────────────────────────────────
    if (btnClearCart) {
        btnClearCart.addEventListener('click', () => {
            cart = [];
            renderCart();
            updateBadge();
        });
    }

    // ── Open / Close drawer ──────────────────────────────────────────────────
    function openCart() {
        cartDrawer.classList.add('open');
        cartOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    function closeCart() {
        cartDrawer.classList.remove('open');
        cartOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    if (cartNavBtn)   cartNavBtn.addEventListener('click', openCart);
    if (cartCloseBtn) cartCloseBtn.addEventListener('click', closeCart);
    if (cartOverlay)  cartOverlay.addEventListener('click', closeCart);

    // ── Size chip selection ───────────────────────────────────────────────────
    document.querySelectorAll('.product-sizes').forEach(wrap => {
        wrap.querySelectorAll('.size-chip').forEach(chip => {
            chip.addEventListener('click', () => {
                wrap.querySelectorAll('.size-chip').forEach(c => c.classList.remove('selected'));
                chip.classList.add('selected');
            });
        });
    });

    // ── Wishlist toggle ──────────────────────────────────────────────────────
    document.querySelectorAll('.product-wishlist').forEach(btn => {
        btn.addEventListener('click', () => {
            btn.classList.toggle('active');
            const icon = btn.querySelector('i');
            if (btn.classList.contains('active')) {
                icon.className = 'fa-solid fa-heart';
            } else {
                icon.className = 'fa-regular fa-heart';
            }
        });
    });

    // ── Add-to-cart buttons ──────────────────────────────────────────────────
    document.querySelectorAll('.btn-add-cart').forEach(btn => {
        btn.addEventListener('click', () => {
            const card   = btn.closest('.product-card');
            const id     = btn.dataset.id;
            const name   = btn.dataset.name;
            const price  = btn.dataset.price;
            const img    = btn.dataset.img;
            const sizeEl = card ? card.querySelector('.size-chip.selected') : null;
            const size   = sizeEl ? sizeEl.textContent.trim() : '';

            addToCart(id, name, price, img, size);

            // Brief "Added ✓" feedback
            const orig = btn.innerHTML;
            btn.classList.add('added');
            btn.innerHTML = '<i class="fa-solid fa-check"></i> Added!';
            btn.disabled = true;
            setTimeout(() => {
                btn.classList.remove('added');
                btn.innerHTML = orig;
                btn.disabled = false;
            }, 1400);

            // Auto-open cart
            setTimeout(() => openCart(), 300);
        });
    });

    // ── Checkout → open order modal ──────────────────────────────────────────
    function openOrderModal() {
        // Populate summary
        orderSummaryItems.innerHTML = '';
        cart.forEach(item => {
            const row = document.createElement('div');
            row.className = 'order-summary-item';
            row.innerHTML = `<span>${item.name}${item.size ? ' · ' + item.size : ''} × ${item.qty}</span><span>${fmtPrice(item.price * item.qty)}</span>`;
            orderSummaryItems.appendChild(row);
        });
        orderModalTotal.textContent = fmtPrice(subtotal());

        // Reset success view
        orderSuccess.classList.remove('visible');
        orderModalHeader.style.display = '';
        orderModalBody.style.display   = '';
        if (orderForm) orderForm.reset();

        orderModalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    function closeOrderModal() {
        orderModalOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    if (btnCheckout) {
        btnCheckout.addEventListener('click', () => {
            closeCart();
            setTimeout(openOrderModal, 350);
        });
    }
    if (orderModalClose) orderModalClose.addEventListener('click', closeOrderModal);
    if (orderModalOverlay) {
        orderModalOverlay.addEventListener('click', e => {
            if (e.target === orderModalOverlay) closeOrderModal();
        });
    }

    // ── Update total when delivery changes ───────────────────────────────────
    if (orderDelivery) {
        orderDelivery.addEventListener('change', () => {
            const extra = orderDelivery.value === 'delivery' ? 500 : 0;
            orderModalTotal.textContent = fmtPrice(subtotal() + extra);
        });
    }

    // ── Place order (fake submission) ────────────────────────────────────────
    if (orderForm) {
        orderForm.addEventListener('submit', e => {
            e.preventDefault();
            const submitBtn = orderForm.querySelector('.btn-place-order');
            submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Processing…';
            submitBtn.disabled = true;

            setTimeout(() => {
                // Show success
                orderModalHeader.style.display = 'none';
                orderModalBody.style.display   = 'none';
                orderSuccess.classList.add('visible');
                orderNumber.textContent = 'Order #' + genOrderId();

                // Clear cart
                cart = [];
                updateBadge();
                renderCart();

                // Re-enable button for next time
                submitBtn.innerHTML = '<i class="fa-solid fa-check"></i> Place Order';
                submitBtn.disabled = false;
            }, 2000);
        });
    }

    // ── Close success → back to shop ─────────────────────────────────────────
    if (orderSuccessClose) {
        orderSuccessClose.addEventListener('click', () => {
            closeOrderModal();
            // scroll to shop
            const shopSection = document.getElementById('shop');
            if (shopSection) {
                const navEl = document.getElementById('navbar');
                const offset = navEl ? navEl.offsetHeight + 20 : 80;
                window.scrollTo({ top: shopSection.offsetTop - offset, behavior: 'smooth' });
            }
        });
    }

})();

