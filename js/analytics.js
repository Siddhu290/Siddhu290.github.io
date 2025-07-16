// Analytics Module
class AnalyticsManager {
    constructor() {
        this.isGALoaded = false;
        this.init();
    }

    init() {
        // Check if Google Analytics is loaded
        this.checkGAStatus();
        
        // Setup custom event tracking
        this.setupCustomTracking();
    }

    checkGAStatus() {
        if (typeof gtag !== 'undefined') {
            this.isGALoaded = true;
            console.log('Google Analytics loaded successfully');
        } else {
            console.log('Google Analytics not loaded - using fallback tracking');
        }
    }

    // Track page views
    trackPageView(pageName) {
        if (this.isGALoaded) {
            gtag('event', 'page_view', {
                page_title: pageName,
                page_location: window.location.href
            });
        }
        console.log(`Page view tracked: ${pageName}`);
    }

    // Track button clicks
    trackButtonClick(buttonName, section = null) {
        if (this.isGALoaded) {
            gtag('event', 'click', {
                event_category: 'Button',
                event_label: buttonName,
                custom_parameter: section
            });
        }
        console.log(`Button click tracked: ${buttonName} in ${section}`);
    }

    // Track project views
    trackProjectView(projectName, source = 'unknown') {
        if (this.isGALoaded) {
            gtag('event', 'view_item', {
                item_category: 'Project',
                item_name: projectName,
                content_type: 'project',
                custom_parameter: source
            });
        }
        console.log(`Project view tracked: ${projectName} from ${source}`);
    }

    // Track navigation clicks
    trackNavigation(linkText, destination) {
        if (this.isGALoaded) {
            gtag('event', 'click', {
                event_category: 'Navigation',
                event_label: linkText,
                value: destination
            });
        }
        console.log(`Navigation tracked: ${linkText} -> ${destination}`);
    }

    // Track contact form interactions
    trackContactForm(action, field = null) {
        if (this.isGALoaded) {
            gtag('event', action, {
                event_category: 'Contact Form',
                event_label: field || 'form_interaction'
            });
        }
        console.log(`Contact form tracked: ${action} - ${field}`);
    }

    // Track resume downloads
    trackResumeDownload() {
        if (this.isGALoaded) {
            gtag('event', 'file_download', {
                file_name: 'Siddharth_Resume.pdf',
                file_extension: 'pdf',
                link_text: 'Resume Download'
            });
        }
        console.log('Resume download tracked');
    }

    // Track scroll depth
    trackScrollDepth(percentage) {
        if (this.isGALoaded && percentage % 25 === 0) { // Track at 25%, 50%, 75%, 100%
            gtag('event', 'scroll', {
                event_category: 'Engagement',
                event_label: `${percentage}% scrolled`,
                value: percentage
            });
        }
    }

    setupCustomTracking() {
        // Track scroll depth
        let maxScroll = 0;
        window.addEventListener('scroll', () => {
            const scrollPercent = Math.round((window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100);
            if (scrollPercent > maxScroll) {
                maxScroll = scrollPercent;
                this.trackScrollDepth(scrollPercent);
            }
        });

        // Track external links
        document.addEventListener('click', (e) => {
            const link = e.target.closest('a');
            if (link && link.href && link.hostname !== window.location.hostname) {
                this.trackButtonClick('External Link', link.href);
            }
        });

        // Track CTA button clicks
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('cta-button') || e.target.closest('.cta-button')) {
                const button = e.target.classList.contains('cta-button') ? e.target : e.target.closest('.cta-button');
                const buttonText = button.textContent.trim();
                this.trackButtonClick(buttonText, 'CTA');
            }
        });
    }
}

// Initialize analytics when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    const analyticsManager = new AnalyticsManager();
    window.analyticsManager = analyticsManager;
    
    // Track initial page view
    analyticsManager.trackPageView(document.title);
});

// Export for use in other modules
window.AnalyticsManager = AnalyticsManager;
