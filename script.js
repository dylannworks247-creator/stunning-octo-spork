// Navbar scroll effect
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Add animation classes to elements
document.querySelectorAll('.feature-card, .product-card, .review-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Color selector functionality
document.querySelectorAll('.color-selector .color-dot').forEach(dot => {
    dot.addEventListener('click', function() {
        document.querySelectorAll('.color-selector .color-dot').forEach(d => {
            d.classList.remove('active');
        });
        this.classList.add('active');
    });
});

// Product card color options
document.querySelectorAll('.color-options .color-dot').forEach(dot => {
    dot.addEventListener('click', function() {
        const parent = this.closest('.color-options');
        parent.querySelectorAll('.color-dot').forEach(d => {
            d.style.transform = 'scale(1)';
        });
        this.style.transform = 'scale(1.2)';
    });
});

// Add to cart animation
document.querySelectorAll('.btn-primary').forEach(btn => {
    if (btn.textContent.includes('Shop')) {
        btn.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            ripple.style.position = 'absolute';
            ripple.style.width = '20px';
            ripple.style.height = '20px';
            ripple.style.background = 'rgba(255,255,255,0.5)';
            ripple.style.borderRadius = '50%';
            ripple.style.transform = 'scale(0)';
            ripple.style.animation = 'ripple 0.6s ease-out';

            const rect = this.getBoundingClientRect();
            ripple.style.left = (e.clientX - rect.left) + 'px';
            ripple.style.top = (e.clientY - rect.top) + 'px';

            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);

            setTimeout(() => ripple.remove(), 600);
        });
    }
});

// Add ripple animation keyframes
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Newsletter form submission
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const input = this.querySelector('input');
        const email = input.value;

        if (email && email.includes('@')) {
            // Simulate submission
            input.value = 'Thank you for subscribing!';
            input.style.color = '#2ed573';

            setTimeout(() => {
                input.value = '';
                input.style.color = '';
            }, 3000);
        }
    });
}

// Parallax effect for hero image
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroImage = document.querySelector('.sneaker-img');

    if (heroImage && scrolled < window.innerHeight) {
        heroImage.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
});

// Dynamic year in footer
const currentYear = new Date().getFullYear();
const footerText = document.querySelector('.footer-bottom p');
if (footerText) {
    footerText.textContent = footerText.textContent.replace('2026', currentYear);
}

// Product hover effect - show quick view
document.querySelectorAll('.product-card').forEach(card => {
    const overlay = card.querySelector('.product-overlay');

    card.addEventListener('mouseenter', () => {
        if (overlay) {
            overlay.style.transition = 'opacity 0.3s ease';
        }
    });
});

// Heart icon toggle (favorite)
document.querySelectorAll('.btn-icon .fa-heart').forEach(heart => {
    heart.addEventListener('click', function(e) {
        e.stopPropagation();
        this.classList.toggle('fas');
        this.classList.toggle('far');

        if (this.classList.contains('fas')) {
            this.style.color = '#ff4757';
        } else {
            this.style.color = '';
        }
    });
});

// Scroll progress indicator (optional enhancement)
const createScrollProgress = () => {
    const progressBar = document.createElement('div');
    progressBar.style.position = 'fixed';
    progressBar.style.top = '0';
    progressBar.style.left = '0';
    progressBar.style.width = '0%';
    progressBar.style.height = '3px';
    progressBar.style.background = 'linear-gradient(to right, #5f27cd, #341f97)';
    progressBar.style.zIndex = '9999';
    progressBar.style.transition = 'width 0.1s ease';

    document.body.appendChild(progressBar);

    window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (window.scrollY / windowHeight) * 100;
        progressBar.style.width = scrolled + '%';
    });
};

createScrollProgress();

// Lazy loading images optimization
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img').forEach(img => imageObserver.observe(img));
}

console.log('UrbanStride Sneaker Website Loaded Successfully! 👟');