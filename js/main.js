// Main Application Entry Point
class PortfolioApp {
    constructor() {
        this.isInitialized = false;
        this.modules = {};
        this.init();
    }

    async init() {
        if (this.isInitialized) return;

        try {
            // Wait for DOM to be ready
            if (document.readyState === 'loading') {
                await new Promise(resolve => {
                    document.addEventListener('DOMContentLoaded', resolve);
                });
            }

            // Initialize core modules
            this.initializeModules();
            
            // Setup global event handlers
            this.setupGlobalEvents();
            
            // Setup performance monitoring
            this.setupPerformanceMonitoring();
            
            // Setup accessibility features
            this.setupAccessibility();
            
            // Setup form handlers
            this.setupFormHandlers();
            
            // Setup scroll effects
            this.setupScrollEffects();
            
            // Mark as initialized
            this.isInitialized = true;
            
            console.log('Portfolio app initialized successfully');
            
            // Dispatch custom event
            this.dispatchEvent('appInitialized');
            
        } catch (error) {
            console.error('Failed to initialize portfolio app:', error);
        }
    }

    initializeModules() {
        // Store references to global modules
        this.modules = {
            theme: window.themeManager,
            navigation: window.navigationManager,
            animations: window.animationManager,
            threeScene: window.threeSceneManager,
            githubProjects: window.githubProjectsManager
        };
    }

    setupGlobalEvents() {
        // Handle window resize
        let resizeTimeout;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(() => {
                this.handleResize();
            }, 250);
        });

        // Handle visibility change (for performance optimization)
        document.addEventListener('visibilitychange', () => {
            this.handleVisibilityChange();
        });

        // Handle scroll events (throttled)
        let scrollTimeout;
        window.addEventListener('scroll', () => {
            if (!scrollTimeout) {
                scrollTimeout = setTimeout(() => {
                    this.handleScroll();
                    scrollTimeout = null;
                }, 16); // ~60fps
            }
        });

        // Handle keyboard navigation
        document.addEventListener('keydown', (e) => {
            this.handleKeyboardNavigation(e);
        });

        // Handle external link clicks
        document.addEventListener('click', (e) => {
            this.handleExternalLinks(e);
        });
    }

    setupPerformanceMonitoring() {
        // Monitor Core Web Vitals
        if ('performance' in window && 'PerformanceObserver' in window) {
            try {
                // Largest Contentful Paint
                const lcpObserver = new PerformanceObserver((list) => {
                    const entries = list.getEntries();
                    const lastEntry = entries[entries.length - 1];
                    console.log('LCP:', lastEntry.startTime);
                });
                lcpObserver.observe({ type: 'largest-contentful-paint', buffered: true });

                // First Input Delay
                const fidObserver = new PerformanceObserver((list) => {
                    const entries = list.getEntries();
                    entries.forEach(entry => {
                        console.log('FID:', entry.processingStart - entry.startTime);
                    });
                });
                fidObserver.observe({ type: 'first-input', buffered: true });

                // Cumulative Layout Shift
                const clsObserver = new PerformanceObserver((list) => {
                    let clsValue = 0;
                    list.getEntries().forEach(entry => {
                        if (!entry.hadRecentInput) {
                            clsValue += entry.value;
                        }
                    });
                    console.log('CLS:', clsValue);
                });
                clsObserver.observe({ type: 'layout-shift', buffered: true });
            } catch (error) {
                console.warn('Performance monitoring setup failed:', error);
            }
        }
    }

    setupAccessibility() {
        // Add skip to content link
        const skipLink = document.createElement('a');
        skipLink.href = '#main-content';
        skipLink.textContent = 'Skip to main content';
        skipLink.className = 'sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-neon-blue text-white px-4 py-2 rounded z-50';
        document.body.insertBefore(skipLink, document.body.firstChild);

        // Add main content landmark
        const mainContent = document.querySelector('main') || document.querySelector('section');
        if (mainContent) {
            mainContent.id = 'main-content';
            mainContent.setAttribute('role', 'main');
        }

        // Enhance focus visibility
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Tab') {
                document.body.classList.add('keyboard-navigation');
            }
        });

        document.addEventListener('mousedown', () => {
            document.body.classList.remove('keyboard-navigation');
        });

        // Add ARIA labels to interactive elements
        this.enhanceAriaLabels();
    }

    enhanceAriaLabels() {
        // Add aria-labels to buttons without text
        document.querySelectorAll('button:not([aria-label])').forEach(button => {
            const icon = button.querySelector('i');
            if (icon && !button.textContent.trim()) {
                if (icon.classList.contains('fa-moon') || icon.classList.contains('fa-sun')) {
                    button.setAttribute('aria-label', 'Toggle dark mode');
                } else if (icon.classList.contains('fa-bars') || icon.classList.contains('fa-times')) {
                    button.setAttribute('aria-label', 'Toggle mobile menu');
                }
            }
        });

        // Add aria-labels to social links
        document.querySelectorAll('.social-link').forEach(link => {
            const icon = link.querySelector('i');
            if (icon) {
                if (icon.classList.contains('fa-github')) {
                    link.setAttribute('aria-label', 'GitHub profile');
                } else if (icon.classList.contains('fa-linkedin')) {
                    link.setAttribute('aria-label', 'LinkedIn profile');
                } else if (icon.classList.contains('fa-file-pdf')) {
                    link.setAttribute('aria-label', 'Download resume');
                }
            }
        });
    }

    setupFormHandlers() {
        // Contact form handler
        const contactForm = document.querySelector('#contact form');
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => {
                this.handleContactForm(e);
            });
        }

        // Edge extension install buttons
        document.querySelectorAll('.edge-install-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                this.handleEdgeInstall(e);
            });
        });
    }

    setupScrollEffects() {
        // Parallax effect for hero section
        const hero = document.getElementById('home');
        if (hero) {
            window.addEventListener('scroll', () => {
                const scrolled = window.pageYOffset;
                const parallax = hero.querySelector('#three-container');
                if (parallax) {
                    parallax.style.transform = `translateY(${scrolled * 0.5}px)`;
                }
            });
        }

        // Update navigation on scroll
        let lastScrollTop = 0;
        const nav = document.querySelector('nav');
        
        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset;
            
            // Hide/show navigation on scroll
            if (scrollTop > lastScrollTop && scrollTop > 100) {
                nav.style.transform = 'translateY(-100%)';
            } else {
                nav.style.transform = 'translateY(0)';
            }
            
            // Add background to navigation
            if (scrollTop > 50) {
                nav.classList.add('bg-white/95', 'dark:bg-dark-bg/95');
            } else {
                nav.classList.remove('bg-white/95', 'dark:bg-dark-bg/95');
            }
            
            lastScrollTop = scrollTop;
        });
    }

    handleResize() {
        // Update Three.js scene
        if (this.modules.threeScene && this.modules.threeScene.handleResize) {
            this.modules.threeScene.handleResize();
        }

        // Update animations if needed
        if (this.modules.animations && this.modules.animations.refresh) {
            this.modules.animations.refresh();
        }

        this.dispatchEvent('resize');
    }

    handleVisibilityChange() {
        if (document.hidden) {
            // Page is hidden - pause animations for performance
            if (this.modules.threeScene && this.modules.threeScene.stopAnimation) {
                this.modules.threeScene.stopAnimation();
            }
        } else {
            // Page is visible - resume animations
            if (this.modules.threeScene && this.modules.threeScene.startAnimation) {
                this.modules.threeScene.startAnimation();
            }
        }

        this.dispatchEvent('visibilityChange', { hidden: document.hidden });
    }

    handleScroll() {
        const scrollTop = window.pageYOffset;
        this.dispatchEvent('scroll', { scrollTop });
    }

    handleKeyboardNavigation(e) {
        // Handle escape key
        if (e.key === 'Escape') {
            // Close mobile menu if open
            if (this.modules.navigation && this.modules.navigation.mobileMenuOpen) {
                this.modules.navigation.closeMobileMenu();
            }
        }

        // Handle arrow keys for section navigation
        if (e.ctrlKey || e.metaKey) {
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                this.navigateToNextSection();
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                this.navigateToPreviousSection();
            }
        }
    }

    handleExternalLinks(e) {
        const link = e.target.closest('a[href^="http"]');
        if (link && !link.hasAttribute('target')) {
            link.setAttribute('target', '_blank');
            link.setAttribute('rel', 'noopener noreferrer');
        }
    }

    handleContactForm(e) {
        e.preventDefault();
        
        const form = e.target;
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        
        // Show loading state
        const submitButton = form.querySelector('button[type="submit"]');
        const originalText = submitButton.innerHTML;
        submitButton.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Sending...';
        submitButton.disabled = true;
        
        // Simulate form submission (replace with actual implementation)
        setTimeout(() => {
            // Reset form
            form.reset();
            
            // Show success message
            this.showNotification('Message sent successfully!', 'success');
            
            // Reset button
            submitButton.innerHTML = originalText;
            submitButton.disabled = false;
            
            console.log('Contact form data:', data);
        }, 2000);
    }

    handleEdgeInstall(e) {
        e.preventDefault();
        
        const button = e.target.closest('.edge-install-btn');
        const extensionName = button.closest('.extension-card').querySelector('h3').textContent;
        
        // Simulate extension installation
        this.showNotification(`Installing ${extensionName} for Microsoft Edge...`, 'info');
        
        // In a real implementation, this would redirect to the Edge Add-ons store
        setTimeout(() => {
            this.showNotification(`${extensionName} installation initiated!`, 'success');
        }, 1500);
    }

    navigateToNextSection() {
        const sections = Array.from(document.querySelectorAll('section[id]'));
        const currentSection = this.modules.navigation?.getCurrentSection();
        const currentIndex = sections.findIndex(section => section.id === currentSection);
        
        if (currentIndex < sections.length - 1) {
            const nextSection = sections[currentIndex + 1];
            this.modules.navigation?.navigateToSection(nextSection.id);
        }
    }

    navigateToPreviousSection() {
        const sections = Array.from(document.querySelectorAll('section[id]'));
        const currentSection = this.modules.navigation?.getCurrentSection();
        const currentIndex = sections.findIndex(section => section.id === currentSection);
        
        if (currentIndex > 0) {
            const previousSection = sections[currentIndex - 1];
            this.modules.navigation?.navigateToSection(previousSection.id);
        }
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg transition-all duration-300 transform translate-x-full`;
        
        // Set type-specific styles
        const typeStyles = {
            success: 'bg-green-500 text-white',
            error: 'bg-red-500 text-white',
            warning: 'bg-yellow-500 text-black',
            info: 'bg-blue-500 text-white'
        };
        
        notification.className += ` ${typeStyles[type] || typeStyles.info}`;
        notification.innerHTML = `
            <div class="flex items-center space-x-2">
                <i class="fas fa-${type === 'success' ? 'check' : type === 'error' ? 'times' : type === 'warning' ? 'exclamation' : 'info'}-circle"></i>
                <span>${message}</span>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.classList.remove('translate-x-full');
        }, 100);
        
        // Auto-remove after 3 seconds
        setTimeout(() => {
            notification.classList.add('translate-x-full');
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }

    dispatchEvent(eventName, detail = {}) {
        window.dispatchEvent(new CustomEvent(`portfolio:${eventName}`, { detail }));
    }

    // Public API methods
    updateGitHubUsername(username) {
        if (this.modules.githubProjects) {
            this.modules.githubProjects.updateUsername(username);
        }
    }

    toggleTheme() {
        if (this.modules.theme) {
            this.modules.theme.toggleTheme();
        }
    }

    navigateToSection(sectionId) {
        if (this.modules.navigation) {
            this.modules.navigation.navigateToSection(sectionId);
        }
    }

    // Cleanup method
    destroy() {
        // Cleanup all modules
        Object.values(this.modules).forEach(module => {
            if (module && typeof module.destroy === 'function') {
                module.destroy();
            }
        });
        
        this.isInitialized = false;
        console.log('Portfolio app destroyed');
    }
}

// Initialize the application
const portfolioApp = new PortfolioApp();

// Export for global access
window.portfolioApp = portfolioApp;

// Expose some methods globally for convenience
window.updateGitHubUsername = (username) => portfolioApp.updateGitHubUsername(username);
window.toggleTheme = () => portfolioApp.toggleTheme();
window.navigateToSection = (sectionId) => portfolioApp.navigateToSection(sectionId);

// Add error handling for unhandled promises
window.addEventListener('unhandledrejection', (event) => {
    console.error('Unhandled promise rejection:', event.reason);
    portfolioApp.showNotification('An unexpected error occurred', 'error');
});

// Add error handling for JavaScript errors
window.addEventListener('error', (event) => {
    console.error('JavaScript error:', event.error);
    if (event.error.message.includes('Three')) {
        console.warn('Three.js error detected, falling back to CSS animations');
    }
});

console.log('Portfolio app loaded successfully');
