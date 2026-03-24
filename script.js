/**
 * LUXE Portfolio Core Logic
 * - Language Engine
 * - Intersection Observer (Scroll Anims & Video Performance)
 * - Navigation Effects
 */

const translations = {
    en: {
        "nav-about": "About",
        "nav-work": "Work",
        "nav-contact": "Contact",
        "hero-name": "Alex Sterling",
        "hero-title": "Visual Alchemist",
        "cta-text": "View Work",
        "about-head": "The Philosophy",
        "about-p1": "Crafting digital experiences that bridge the gap between human emotion and commercial function. Minimalist by nature, impactful by design.",
        "work1-title": "Ethereal Branding",
        "work2-title": "Noir Editorial",
        "work3-title": "Urban Motion",
        "work-cat": "Case Study",
        "contact-head": "Let's create something iconic."
    },
    ar: {
        "nav-about": "من نحن",
        "nav-work": "أعمالي",
        "nav-contact": "تواصل معي",
        "hero-name": "أليكس ستيرلينغ",
        "hero-title": "كيميائي بصري",
        "cta-text": "مشاهدة الأعمال",
        "about-head": "الفلسفة التصميمية",
        "about-p1": "صناعة تجارب رقمية تجمع بين المشاعر الإنسانية والوظيفة التجارية. بساطة في الجوهر، وتأثير في التصميم.",
        "work1-title": "هوية أثيري",
        "work2-title": "تحرير نوار",
        "work3-title": "حركة عصرية",
        "work-cat": "دراسة حالة",
        "contact-head": "لنصنع شيئاً أيقونياً."
    }
};

// 1. Language Toggle Logic
const langBtn = document.getElementById('lang-toggle');
let currentLang = localStorage.getItem('lang') || 'en';

function updateLanguage(lang) {
    const html = document.documentElement;
    const isRtl = lang === 'ar';
    
    html.setAttribute('lang', lang);
    html.setAttribute('dir', isRtl ? 'rtl' : 'ltr');
    document.body.classList.toggle('rtl', isRtl);
    langBtn.textContent = isRtl ? 'English' : 'العربية';
    
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        el.textContent = translations[lang][key];
    });
    
    localStorage.setItem('lang', lang);
}

langBtn.addEventListener('click', () => {
    currentLang = currentLang === 'en' ? 'ar' : 'en';
    updateLanguage(currentLang);
});

// 2. Preloader
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    preloader.style.opacity = '0';
    setTimeout(() => preloader.remove(), 800);
    updateLanguage(currentLang); // Init lang
});

// 3. Scroll Effects (Navbar)
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.navbar');
    nav.classList.toggle('scrolled', window.scrollY > 50);
});

// 4. Intersection Observer for Scroll Reveals & Video Playback
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        // Reveal elements
        if (entry.isIntersecting && entry.target.classList.contains('scroll-reveal')) {
            entry.target.classList.add('visible');
        }
        
        // Performance Optimized Video Playback
        if (entry.target.tagName === 'VIDEO') {
            if (entry.isIntersecting) {
                entry.target.play().catch(() => {}); // Catch browser autoplay blocks
            } else {
                entry.target.pause();
            }
        }
    });
}, observerOptions);

// Attach observer to elements
document.querySelectorAll('.scroll-reveal, video').forEach(el => observer.observe(el));

// 5. Smooth Mouse Interaction for Work Cards (Optional Luxury Touch)
document.querySelectorAll('.work-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const { left, top, width, height } = card.getBoundingClientRect();
        const x = (e.clientX - left) / width;
        const y = (e.clientY - top) / height;
        
        // Subtle tilt effect
        card.style.transform = `perspective(1000px) rotateY(${(x - 0.5) * 5}deg) rotateX(${(y - 0.5) * -5}deg)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = `none`;
    });
});