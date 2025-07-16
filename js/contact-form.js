// Contact Form Handler
class ContactFormHandler {
    constructor() {
        this.form = document.getElementById('contact-form');
        this.submitBtn = document.getElementById('submit-btn');
        this.successMsg = document.getElementById('success-message');
        this.errorMsg = document.getElementById('error-message');
        this.init();
    }

    init() {
        if (this.form) {
            this.bindEvents();
        }
    }

    bindEvents() {
        this.form.addEventListener('submit', (e) => {
            this.handleSubmit(e);
        });

        // Real-time validation
        const inputs = this.form.querySelectorAll('input, textarea, select');
        inputs.forEach(input => {
            input.addEventListener('blur', () => {
                this.validateField(input);
            });
            
            input.addEventListener('input', () => {
                this.clearFieldError(input);
            });
        });
    }

    async handleSubmit(e) {
        e.preventDefault();
        
        // Validate form
        if (!this.validateForm()) {
            return;
        }

        // Show loading state
        this.setLoadingState(true);
        
        // Track form submission
        if (window.analyticsManager) {
            window.analyticsManager.trackContactForm('form_submit');
        }

        try {
            const formData = new FormData(this.form);
            
            // You can replace this with your actual form endpoint
            // For now, we'll simulate a successful submission
            const response = await this.submitForm(formData);
            
            if (response.ok) {
                this.showSuccess();
                this.form.reset();
                
                // Track successful submission
                if (window.analyticsManager) {
                    window.analyticsManager.trackContactForm('form_success');
                }
            } else {
                throw new Error('Form submission failed');
            }
        } catch (error) {
            console.error('Form submission error:', error);
            this.showError();
            
            // Track form error
            if (window.analyticsManager) {
                window.analyticsManager.trackContactForm('form_error');
            }
        } finally {
            this.setLoadingState(false);
        }
    }

    async submitForm(formData) {
        // Replace with your actual form endpoint (Formspree, Netlify Forms, etc.)
        // For demonstration, we'll simulate an API call
        
        // If using Formspree, update the action in the HTML form element
        // and this function can just return the fetch result
        
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({ ok: true }); // Simulate successful submission
            }, 2000);
        });
        
        // Uncomment below for actual Formspree submission:
        /*
        return fetch(this.form.action, {
            method: 'POST',
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        });
        */
    }

    validateForm() {
        let isValid = true;
        const requiredFields = this.form.querySelectorAll('[required]');
        
        requiredFields.forEach(field => {
            if (!this.validateField(field)) {
                isValid = false;
            }
        });

        return isValid;
    }

    validateField(field) {
        const value = field.value.trim();
        let isValid = true;
        let errorMessage = '';

        // Remove existing error styling
        this.clearFieldError(field);

        // Required field validation
        if (field.hasAttribute('required') && !value) {
            errorMessage = 'This field is required';
            isValid = false;
        }
        
        // Email validation
        else if (field.type === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                errorMessage = 'Please enter a valid email address';
                isValid = false;
            }
        }
        
        // Name validation (no numbers)
        else if ((field.name === 'firstName' || field.name === 'lastName') && value) {
            const nameRegex = /^[a-zA-Z\s]+$/;
            if (!nameRegex.test(value)) {
                errorMessage = 'Name should only contain letters and spaces';
                isValid = false;
            }
        }
        
        // Message length validation
        else if (field.name === 'message' && value && value.length < 10) {
            errorMessage = 'Message should be at least 10 characters long';
            isValid = false;
        }

        if (!isValid) {
            this.showFieldError(field, errorMessage);
        }

        return isValid;
    }

    showFieldError(field, message) {
        field.classList.add('border-red-500', 'focus:ring-red-500');
        field.classList.remove('border-gray-300', 'dark:border-gray-600');
        
        // Create or update error message
        let errorElement = field.parentNode.querySelector('.field-error');
        if (!errorElement) {
            errorElement = document.createElement('div');
            errorElement.className = 'field-error text-red-500 text-sm mt-1';
            field.parentNode.appendChild(errorElement);
        }
        errorElement.textContent = message;
    }

    clearFieldError(field) {
        field.classList.remove('border-red-500', 'focus:ring-red-500');
        field.classList.add('border-gray-300', 'dark:border-gray-600');
        
        const errorElement = field.parentNode.querySelector('.field-error');
        if (errorElement) {
            errorElement.remove();
        }
    }

    setLoadingState(loading) {
        const btnText = document.getElementById('btn-text');
        const btnLoading = document.getElementById('btn-loading');
        
        if (loading) {
            this.submitBtn.disabled = true;
            btnText.classList.add('hidden');
            btnLoading.classList.remove('hidden');
        } else {
            this.submitBtn.disabled = false;
            btnText.classList.remove('hidden');
            btnLoading.classList.add('hidden');
        }
    }

    showSuccess() {
        this.hideMessages();
        this.successMsg.classList.remove('hidden');
        this.successMsg.scrollIntoView({ behavior: 'smooth' });
        
        // Auto-hide after 5 seconds
        setTimeout(() => {
            this.successMsg.classList.add('hidden');
        }, 5000);
    }

    showError() {
        this.hideMessages();
        this.errorMsg.classList.remove('hidden');
        this.errorMsg.scrollIntoView({ behavior: 'smooth' });
        
        // Auto-hide after 5 seconds
        setTimeout(() => {
            this.errorMsg.classList.add('hidden');
        }, 5000);
    }

    hideMessages() {
        this.successMsg.classList.add('hidden');
        this.errorMsg.classList.add('hidden');
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    const contactFormHandler = new ContactFormHandler();
    window.contactFormHandler = contactFormHandler;
});
