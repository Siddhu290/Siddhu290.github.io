// GSAP Animations Manager
class AnimationManager {
    constructor() {
        this.observers = [];
        this.animatedElements = new Set();
        this.init();
    }

    init() {
        this.setupScrollAnimations();
        this.setupHeroAnimations();
        this.setupTypingEffect();
        this.setupHoverAnimations();
    }

    setupHeroAnimations() {
        // Hero section entrance animation
        const tl = gsap.timeline();
        
        tl.from('.hero h1 span:first-child', {
            duration: 1.2,
            y: 100,
            opacity: 0,
            ease: 'power4.out'
        })
        .from('.hero h1 span:last-child', {
            duration: 1.2,
            y: 100,
            opacity: 0,
            ease: 'power4.out'
        }, '-=0.8')
        .from('#typed-text', {
            duration: 0.8,
            opacity: 0,
            ease: 'power2.out'
        }, '-=0.5')
        .from('.cta-button', {
            duration: 0.8,
            y: 50,
            opacity: 0,
            stagger: 0.2,
            ease: 'back.out(1.7)'
        }, '-=0.3')
        .from('.scroll-indicator', {
            duration: 0.8,
            opacity: 0,
            y: 20,
            ease: 'power2.out'
        }, '-=0.5');
    }

    setupTypingEffect() {
        const strings = [
            'Aspiring Python Developer',
            'Data Science Enthusiast',
            'AI & ML Specialist',
            'Techno Functional Consultant',
            'ERP Solutions Developer',
            'Django Framework Expert',
            'Machine Learning Engineer',
            'Data Analytics Expert',
            'OpenCV & Computer Vision Developer',
            'Frappe & ERPNext Specialist'
        ];

        const typed = new Typed('#typed-text', {
            strings: strings,
            typeSpeed: 60,
            backSpeed: 40,
            backDelay: 2000,
            loop: true,
            cursorChar: '|',
            autoInsertCss: false
        });

        // Store reference for cleanup
        this.typedInstance = typed;
    }

    setupScrollAnimations() {
        // Animate sections on scroll
        const sections = document.querySelectorAll('section:not(#home)');
        
        sections.forEach((section, index) => {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting && !this.animatedElements.has(entry.target)) {
                        this.animateSection(entry.target, index);
                        this.animatedElements.add(entry.target);
                    }
                });
            }, {
                threshold: 0.2,
                rootMargin: '-50px 0px'
            });

            observer.observe(section);
            this.observers.push(observer);
        });

        // Animate cards and elements
        this.setupCardAnimations();
        this.setupTechStackAnimations();
        this.setupProjectAnimations();
    }

    animateSection(section, index) {
        const title = section.querySelector('.section-title');
        const subtitle = section.querySelector('.section-subtitle');
        const content = section.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right, .scale-in');

        const tl = gsap.timeline();

        if (title) {
            tl.from(title, {
                duration: 1,
                y: 50,
                opacity: 0,
                ease: 'power3.out'
            });
        }

        if (subtitle) {
            tl.from(subtitle, {
                duration: 0.8,
                y: 30,
                opacity: 0,
                ease: 'power2.out'
            }, '-=0.5');
        }

        if (content.length > 0) {
            tl.from(content, {
                duration: 0.8,
                y: 50,
                opacity: 0,
                stagger: 0.1,
                ease: 'power2.out'
            }, '-=0.3');
        }
    }

    setupCardAnimations() {
        const cards = document.querySelectorAll('.tech-card, .project-card, .extension-card');
        
        cards.forEach(card => {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting && !this.animatedElements.has(entry.target)) {
                        gsap.from(entry.target, {
                            duration: 0.8,
                            y: 50,
                            opacity: 0,
                            scale: 0.9,
                            ease: 'back.out(1.7)'
                        });
                        this.animatedElements.add(entry.target);
                    }
                });
            }, {
                threshold: 0.3
            });

            observer.observe(card);
            this.observers.push(observer);
        });
    }

    setupTechStackAnimations() {
        const techCards = document.querySelectorAll('.tech-card');
        
        techCards.forEach((card, index) => {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting && !this.animatedElements.has(entry.target)) {
                        gsap.from(entry.target, {
                            duration: 0.6,
                            y: 30,
                            opacity: 0,
                            rotation: -5,
                            delay: index * 0.1,
                            ease: 'back.out(1.7)'
                        });
                        this.animatedElements.add(entry.target);
                    }
                });
            }, {
                threshold: 0.5
            });

            observer.observe(card);
            this.observers.push(observer);
        });
    }

    setupProjectAnimations() {
        const projectCards = document.querySelectorAll('.project-card');
        
        projectCards.forEach(card => {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting && !this.animatedElements.has(entry.target)) {
                        const tl = gsap.timeline();
                        
                        tl.from(entry.target, {
                            duration: 0.8,
                            y: 50,
                            opacity: 0,
                            ease: 'power3.out'
                        })
                        .from(entry.target.querySelector('h3'), {
                            duration: 0.6,
                            x: -30,
                            opacity: 0,
                            ease: 'power2.out'
                        }, '-=0.4')
                        .from(entry.target.querySelectorAll('p, .project-meta, .project-links'), {
                            duration: 0.5,
                            y: 20,
                            opacity: 0,
                            stagger: 0.1,
                            ease: 'power2.out'
                        }, '-=0.3');
                        
                        this.animatedElements.add(entry.target);
                    }
                });
            }, {
                threshold: 0.3
            });

            observer.observe(card);
            this.observers.push(observer);
        });
    }

    setupHoverAnimations() {
        // CTA Button hover effects
        const ctaButtons = document.querySelectorAll('.cta-button');
        
        ctaButtons.forEach(button => {
            button.addEventListener('mouseenter', () => {
                gsap.to(button, {
                    duration: 0.3,
                    scale: 1.05,
                    ease: 'power2.out'
                });
            });

            button.addEventListener('mouseleave', () => {
                gsap.to(button, {
                    duration: 0.3,
                    scale: 1,
                    ease: 'power2.out'
                });
            });
        });

        // Tech card hover effects
        const techCards = document.querySelectorAll('.tech-card');
        
        techCards.forEach(card => {
            const icon = card.querySelector('i');
            
            card.addEventListener('mouseenter', () => {
                gsap.to(card, {
                    duration: 0.3,
                    y: -10,
                    ease: 'power2.out'
                });
                
                if (icon) {
                    gsap.to(icon, {
                        duration: 0.3,
                        scale: 1.2,
                        rotation: 5,
                        ease: 'back.out(1.7)'
                    });
                }
            });

            card.addEventListener('mouseleave', () => {
                gsap.to(card, {
                    duration: 0.3,
                    y: 0,
                    ease: 'power2.out'
                });
                
                if (icon) {
                    gsap.to(icon, {
                        duration: 0.3,
                        scale: 1,
                        rotation: 0,
                        ease: 'power2.out'
                    });
                }
            });
        });

        // Project card hover effects
        const projectCards = document.querySelectorAll('.project-card, .extension-card');
        
        projectCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                gsap.to(card, {
                    duration: 0.3,
                    y: -5,
                    ease: 'power2.out'
                });
            });

            card.addEventListener('mouseleave', () => {
                gsap.to(card, {
                    duration: 0.3,
                    y: 0,
                    ease: 'power2.out'
                });
            });
        });

        // Social links hover effects
        const socialLinks = document.querySelectorAll('.social-link');
        
        socialLinks.forEach(link => {
            link.addEventListener('mouseenter', () => {
                gsap.to(link, {
                    duration: 0.2,
                    scale: 1.1,
                    rotation: 5,
                    ease: 'power2.out'
                });
            });

            link.addEventListener('mouseleave', () => {
                gsap.to(link, {
                    duration: 0.2,
                    scale: 1,
                    rotation: 0,
                    ease: 'power2.out'
                });
            });
        });
    }

    // Utility methods
    animateIn(element, options = {}) {
        const defaults = {
            duration: 0.8,
            y: 50,
            opacity: 0,
            ease: 'power3.out'
        };

        const config = { ...defaults, ...options };
        return gsap.from(element, config);
    }

    animateOut(element, options = {}) {
        const defaults = {
            duration: 0.5,
            y: -30,
            opacity: 0,
            ease: 'power2.in'
        };

        const config = { ...defaults, ...options };
        return gsap.to(element, config);
    }

    // Scroll to section with animation
    scrollToSection(sectionId, offset = 80) {
        const target = document.getElementById(sectionId);
        if (target) {
            gsap.to(window, {
                duration: 1.5,
                scrollTo: {
                    y: target.offsetTop - offset,
                    autoKill: false
                },
                ease: 'power3.inOut'
            });
        }
    }

    // Cleanup method
    destroy() {
        // Cleanup observers
        this.observers.forEach(observer => observer.disconnect());
        this.observers = [];

        // Cleanup typed instance
        if (this.typedInstance) {
            this.typedInstance.destroy();
        }

        // Kill all GSAP animations
        gsap.killTweensOf('*');
    }

    // Method to refresh animations (useful for dynamic content)
    refresh() {
        this.destroy();
        this.init();
    }
}

// Initialize animation manager
const animationManager = new AnimationManager();

// Export for use in other modules
window.animationManager = animationManager;
