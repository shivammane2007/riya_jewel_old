/**
 * RIYA Jewellery - Form Handling
 */

document.addEventListener('DOMContentLoaded', () => {
    initContactForm();
    initNewsletterForm();
});

/**
 * Contact Form Handler
 */
function initContactForm() {
    const form = document.querySelector('.contact-form');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const submitBtn = form.querySelector('.contact-form__submit');
        const formContent = form.querySelector('.contact-form__fields');
        const successMessage = form.querySelector('.contact-form__success');

        // Disable button and show loading
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';

        // Simulate form submission (replace with actual API call)
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Show success message with animation
        if (formContent && successMessage) {
            if (typeof gsap !== 'undefined') {
                gsap.to(formContent, {
                    opacity: 0,
                    y: -20,
                    duration: 0.4,
                    onComplete: () => {
                        formContent.style.display = 'none';
                        successMessage.classList.add('active');
                        gsap.fromTo(
                            successMessage,
                            { opacity: 0, y: 20 },
                            { opacity: 1, y: 0, duration: 0.5 }
                        );
                    }
                });
            } else {
                formContent.style.display = 'none';
                successMessage.classList.add('active');
            }
        }

        // Reset form
        form.reset();
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send Message';
    });
}

/**
 * Newsletter/Notify Form Handler
 */
function initNewsletterForm() {
    const forms = document.querySelectorAll('.newsletter-form');

    forms.forEach(form => {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();

            const input = form.querySelector('input[type="email"]');
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;

            // Validate email
            if (!input.value || !isValidEmail(input.value)) {
                shakeElement(input);
                return;
            }

            // Show loading state
            submitBtn.disabled = true;
            submitBtn.textContent = 'Subscribing...';

            // Simulate submission
            await new Promise(resolve => setTimeout(resolve, 1200));

            // Success feedback
            submitBtn.textContent = 'Subscribed ✓';
            input.value = '';

            // Reset after delay
            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.textContent = originalText;
            }, 3000);
        });
    });
}

/**
 * Email Validation
 */
function isValidEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

/**
 * Shake Animation for Invalid Input
 */
function shakeElement(element) {
    if (typeof gsap !== 'undefined') {
        gsap.to(element, {
            x: [-10, 10, -10, 10, 0],
            duration: 0.4,
            ease: 'power2.out'
        });
    }

    element.style.borderColor = '#e74c3c';
    setTimeout(() => {
        element.style.borderColor = '';
    }, 2000);
}
