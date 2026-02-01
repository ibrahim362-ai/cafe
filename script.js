// Modern JavaScript for Dire Dawa Coffee House

// Utility Functions
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

// Custom Cursor
class CustomCursor {
    constructor() {
        this.dot = $('[data-cursor-dot]');
        this.outline = $('[data-cursor-outline]');
        this.delay = 8;
        this.endX = window.innerWidth / 2;
        this.endY = window.innerHeight / 2;
        this.curX = 0;
        this.curY = 0;
        this.requestRef = null;
        
        this.init();
    }
    
    init() {
        if (!this.dot || !this.outline) return;
        
        document.addEventListener('mousemove', (e) => {
            this.endX = e.clientX;
            this.endY = e.clientY;
            this.dot.style.top = this.endY + 'px';
            this.dot.style.left = this.endX + 'px';
        });
        
        this.animateOutline();
        this.addHoverEffects();
    }
    
    animateOutline() {
        this.curX += (this.endX - this.curX) / this.delay;
        this.curY += (this.endY - this.curY) / this.delay;
        this.outline.style.top = this.curY + 'px';
        this.outline.style.left = this.curX + 'px';
        this.requestRef = requestAnimationFrame(() => this.animateOutline());
    }
    
    addHoverEffects() {
        const hoverElements = $$('a, button, .menu-card, .gallery-item, .nav-link');
        
        hoverElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                this.dot.style.transform = 'scale(2)';
                this.outline.style.transform = 'scale(2)';
                this.outline.style.borderColor = 'var(--accent-orange)';
            });
            
            el.addEventListener('mouseleave', () => {
                this.dot.style.transform = 'scale(1)';
                this.outline.style.transform = 'scale(1)';
                this.outline.style.borderColor = 'rgba(212, 98, 26, 0.3)';
            });
        });
    }
}

// Navigation Controller
class Navigation {
    constructor() {
        this.navbar = $('#navbar');
        this.navToggle = $('#mobile-menu');
        this.navMenu = $('#nav-menu');
        this.navLinks = $$('.nav-link');
        this.isMenuOpen = false;
        
        this.init();
    }
    
    init() {
        this.handleScroll();
        this.handleMobileMenu();
        this.handleSmoothScroll();
        this.handleActiveLinks();
    }
    
    handleScroll() {
        let lastScrollY = window.scrollY;
        
        window.addEventListener('scroll', () => {
            const currentScrollY = window.scrollY;
            
            // Add scrolled class for styling
            if (currentScrollY > 50) {
                this.navbar.classList.add('scrolled');
            } else {
                this.navbar.classList.remove('scrolled');
            }
            
            // Hide/show navbar on scroll
            if (currentScrollY > lastScrollY && currentScrollY > 100) {
                this.navbar.style.transform = 'translateY(-100%)';
            } else {
                this.navbar.style.transform = 'translateY(0)';
            }
            
            lastScrollY = currentScrollY;
        });
    }
    
    handleMobileMenu() {
        this.navToggle.addEventListener('click', () => {
            this.toggleMenu();
        });
        
        // Close menu when clicking on links
        this.navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (this.isMenuOpen) {
                    this.toggleMenu();
                }
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (this.isMenuOpen && !this.navbar.contains(e.target)) {
                this.toggleMenu();
            }
        });
    }
    
    toggleMenu() {
        this.isMenuOpen = !this.isMenuOpen;
        this.navToggle.classList.toggle('active');
        this.navMenu.classList.toggle('active');
        document.body.style.overflow = this.isMenuOpen ? 'hidden' : '';
    }
    
    handleSmoothScroll() {
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetSection = $(targetId);
                
                if (targetSection) {
                    const offsetTop = targetSection.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
    
    handleActiveLinks() {
        const sections = $$('section[id]');
        
        window.addEventListener('scroll', () => {
            const scrollPos = window.scrollY + 100;
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;
                const sectionId = section.getAttribute('id');
                
                if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                    this.navLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === `#${sectionId}`) {
                            link.classList.add('active');
                        }
                    });
                }
            });
        });
    }
}

// Scroll Animations
class ScrollAnimations {
    constructor() {
        this.elements = $$('.scroll-reveal');
        this.observer = null;
        this.init();
    }
    
    init() {
        this.createObserver();
        this.observeElements();
        this.addInitialClasses();
    }
    
    createObserver() {
        const options = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    // Add staggered animation delay
                    const delay = Array.from(entry.target.parentNode.children).indexOf(entry.target) * 100;
                    entry.target.style.transitionDelay = `${delay}ms`;
                }
            });
        }, options);
    }
    
    observeElements() {
        this.elements.forEach(el => {
            this.observer.observe(el);
        });
    }
    
    addInitialClasses() {
        // Add scroll-reveal class to elements that should animate
        const animateElements = [
            '.menu-card',
            '.gallery-item',
            '.feature',
            '.contact-item',
            '.about-text',
            '.visual-card'
        ];
        
        animateElements.forEach(selector => {
            $$(selector).forEach(el => {
                el.classList.add('scroll-reveal');
                this.observer.observe(el);
            });
        });
    }
}

// Menu Filter
class MenuFilter {
    constructor() {
        this.filterBtns = $$('.category-btn');
        this.menuCards = $$('.menu-card');
        this.init();
    }
    
    init() {
        this.filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const category = btn.dataset.category;
                this.filterItems(category);
                this.updateActiveButton(btn);
            });
        });
    }
    
    filterItems(category) {
        this.menuCards.forEach(card => {
            const cardCategory = card.dataset.category;
            const shouldShow = category === 'all' || cardCategory === category;
            
            if (shouldShow) {
                card.style.display = 'block';
                card.style.animation = 'fadeInUp 0.5s ease forwards';
            } else {
                card.style.display = 'none';
            }
        });
    }
    
    updateActiveButton(activeBtn) {
        this.filterBtns.forEach(btn => btn.classList.remove('active'));
        activeBtn.classList.add('active');
    }
}

// Hero Animations
class HeroAnimations {
    constructor() {
        this.heroElements = $$('.hero-content > *');
        this.init();
    }
    
    init() {
        this.animateHeroElements();
        this.addParallaxEffect();
    }
    
    animateHeroElements() {
        this.heroElements.forEach((el, index) => {
            el.classList.add('fade-in');
            el.style.animationDelay = `${index * 0.2}s`;
        });
    }
    
    addParallaxEffect() {
        const hero = $('.hero');
        const heroContent = $('.hero-content');
        
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.3;
            
            if (hero && scrolled < hero.offsetHeight) {
                heroContent.style.transform = `translateY(${rate}px)`;
            }
        });
    }
}

// Interactive Effects
class InteractiveEffects {
    constructor() {
        this.init();
    }
    
    init() {
        this.addCardHoverEffects();
        this.addGalleryEffects();
        this.addButtonEffects();
        this.addLoadingAnimation();
    }
    
    addCardHoverEffects() {
        $$('.menu-card').forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-12px) scale(1.02)';
            });
            
            card.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1)';
            });
        });
    }
    
    addGalleryEffects() {
        $$('.gallery-item').forEach(item => {
            item.addEventListener('click', function() {
                // Add click ripple effect
                const ripple = document.createElement('div');
                ripple.style.cssText = `
                    position: absolute;
                    border-radius: 50%;
                    background: rgba(212, 98, 26, 0.3);
                    transform: scale(0);
                    animation: ripple 0.6s linear;
                    pointer-events: none;
                `;
                
                const rect = this.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                ripple.style.width = ripple.style.height = size + 'px';
                ripple.style.left = (rect.width / 2 - size / 2) + 'px';
                ripple.style.top = (rect.height / 2 - size / 2) + 'px';
                
                this.appendChild(ripple);
                
                setTimeout(() => {
                    ripple.remove();
                }, 600);
            });
        });
    }
    
    addButtonEffects() {
        $$('.btn-primary, .btn-secondary').forEach(btn => {
            btn.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-3px) scale(1.05)';
            });
            
            btn.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1)';
            });
        });
    }
    
    addLoadingAnimation() {
        window.addEventListener('load', () => {
            document.body.style.opacity = '0';
            document.body.style.transition = 'opacity 0.5s ease';
            
            setTimeout(() => {
                document.body.style.opacity = '1';
            }, 100);
        });
    }
}

// Performance Optimizations
class PerformanceOptimizer {
    constructor() {
        this.init();
    }
    
    init() {
        this.lazyLoadImages();
        this.optimizeScrollEvents();
        this.preloadCriticalResources();
    }
    
    lazyLoadImages() {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.classList.remove('lazy');
                        imageObserver.unobserve(img);
                    }
                }
            });
        });
        
        $$('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
    
    optimizeScrollEvents() {
        let ticking = false;
        
        const optimizedScroll = () => {
            // Batch scroll-related operations
            if (!ticking) {
                requestAnimationFrame(() => {
                    // Scroll operations here
                    ticking = false;
                });
                ticking = true;
            }
        };
        
        window.addEventListener('scroll', optimizedScroll, { passive: true });
    }
    
    preloadCriticalResources() {
        // Preload critical fonts
        const fontLinks = [
            'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap',
            'https://fonts.googleapis.com/css2?family=Crimson+Text:wght@400;600&display=swap'
        ];
        
        fontLinks.forEach(href => {
            const link = document.createElement('link');
            link.rel = 'preload';
            link.as = 'style';
            link.href = href;
            document.head.appendChild(link);
        });
    }
}

// Statistics Counter Animation
class StatsCounter {
    constructor() {
        this.stats = $$('.stat-number');
        this.init();
    }
    
    init() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateCounter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        });
        
        this.stats.forEach(stat => observer.observe(stat));
    }
    
    animateCounter(element) {
        const target = parseInt(element.textContent);
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        
        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                element.textContent = element.textContent.replace(/\d+/, target);
                clearInterval(timer);
            } else {
                element.textContent = element.textContent.replace(/\d+/, Math.floor(current));
            }
        }, 16);
    }
}

// Theme Controller (for future dark mode)
class ThemeController {
    constructor() {
        this.currentTheme = localStorage.getItem('theme') || 'light';
        this.init();
    }
    
    init() {
        this.applyTheme();
        this.createThemeToggle();
    }
    
    applyTheme() {
        document.documentElement.setAttribute('data-theme', this.currentTheme);
    }
    
    createThemeToggle() {
        // Future implementation for theme toggle
        // Can be added to navigation or as floating button
    }
    
    toggleTheme() {
        this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        localStorage.setItem('theme', this.currentTheme);
        this.applyTheme();
    }
}

// Initialize Application
class App {
    constructor() {
        this.init();
    }
    
    init() {
        // Wait for DOM to be ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.initializeComponents());
        } else {
            this.initializeComponents();
        }
    }
    
    initializeComponents() {
        // Initialize all components
        new CustomCursor();
        new Navigation();
        new ScrollAnimations();
        new MenuFilter();
        new HeroAnimations();
        new InteractiveEffects();
        new PerformanceOptimizer();
        new StatsCounter();
        new ThemeController();
        
        // Add global error handling
        this.addErrorHandling();
        
        // Add accessibility improvements
        this.addAccessibilityFeatures();
    }
    
    addErrorHandling() {
        window.addEventListener('error', (e) => {
            console.error('Application error:', e.error);
        });
        
        window.addEventListener('unhandledrejection', (e) => {
            console.error('Unhandled promise rejection:', e.reason);
        });
    }
    
    addAccessibilityFeatures() {
        // Add keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Tab') {
                document.body.classList.add('keyboard-navigation');
            }
        });
        
        document.addEventListener('mousedown', () => {
            document.body.classList.remove('keyboard-navigation');
        });
        
        // Add focus indicators
        const focusableElements = $$('a, button, input, textarea, select, [tabindex]');
        focusableElements.forEach(el => {
            el.addEventListener('focus', function() {
                this.classList.add('focused');
            });
            
            el.addEventListener('blur', function() {
                this.classList.remove('focused');
            });
        });
    }
}

// Add CSS for ripple animation
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    .keyboard-navigation *:focus {
        outline: 2px solid var(--accent-orange) !important;
        outline-offset: 2px;
    }
    
    .focused {
        box-shadow: 0 0 0 3px rgba(212, 98, 26, 0.3);
    }
`;
document.head.appendChild(style);

// Start the application
new App();