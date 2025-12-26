/**
 * Ebenezer Private Tutorial Academy
 * Website JavaScript
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initNavigation();
    initSmoothScroll();
    initRegistrationForm();
    initScrollAnimations();
    initBackToTop();
});

/**
 * Mobile Navigation Toggle
 */
function initNavigation() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });

        // Close menu when clicking on a link
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            }
        });
    }
}

/**
 * Smooth Scroll for Anchor Links
 */
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const demoBannerHeight = document.querySelector('.demo-banner').offsetHeight;
                const offset = navbarHeight + demoBannerHeight + 20;

                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - offset;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * Registration Form Handler with WhatsApp Submission
 */
function initRegistrationForm() {
    const form = document.getElementById('registrationForm');

    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();

            // Validate form
            if (!validateForm()) {
                return;
            }

            // Get form data
            const formData = collectFormData();

            // Format WhatsApp message
            const message = formatWhatsAppMessage(formData);

            // WhatsApp phone number (Namibian format)
            const phoneNumber = '264812570834';

            // Create WhatsApp URL
            const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

            // Open WhatsApp
            window.open(whatsappUrl, '_blank');
        });
    }
}

/**
 * Validate Form Fields
 */
function validateForm() {
    const requiredFields = document.querySelectorAll('[required]');
    let isValid = true;

    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            isValid = false;
            field.classList.add('error');
            showFieldError(field, 'This field is required');
        } else {
            field.classList.remove('error');
            removeFieldError(field);
        }
    });

    // Check if at least one subject is selected
    const subjects = document.querySelectorAll('input[name="subjects"]:checked');
    if (subjects.length === 0) {
        isValid = false;
        alert('Please select at least one subject.');
    }

    // Check if session is selected
    const session = document.querySelector('input[name="session"]:checked');
    if (!session) {
        isValid = false;
        alert('Please select a session preference.');
    }

    return isValid;
}

/**
 * Show Field Error
 */
function showFieldError(field, message) {
    const existingError = field.parentElement.querySelector('.error-message');
    if (!existingError) {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.textContent = message;
        errorDiv.style.color = '#e53e3e';
        errorDiv.style.fontSize = '0.85rem';
        errorDiv.style.marginTop = '0.25rem';
        field.parentElement.appendChild(errorDiv);
    }
    field.style.borderColor = '#e53e3e';
}

/**
 * Remove Field Error
 */
function removeFieldError(field) {
    const errorDiv = field.parentElement.querySelector('.error-message');
    if (errorDiv) {
        errorDiv.remove();
    }
    field.style.borderColor = '';
}

/**
 * Collect Form Data
 */
function collectFormData() {
    const form = document.getElementById('registrationForm');

    // Personal details
    const fullName = form.querySelector('#fullName').value.trim();
    const idNumber = form.querySelector('#idNumber').value.trim();
    const dob = form.querySelector('#dob').value;
    const phone = form.querySelector('#phone').value.trim();
    const email = form.querySelector('#email').value.trim() || 'Not provided';

    // Educational background
    const previousSchool = form.querySelector('#previousSchool').value.trim();
    const grade = form.querySelector('#grade').value;

    // Session preference
    const session = form.querySelector('input[name="session"]:checked').value;

    // Subjects
    const subjectCheckboxes = form.querySelectorAll('input[name="subjects"]:checked');
    const subjects = Array.from(subjectCheckboxes).map(cb => cb.value);

    // Location
    const location = form.querySelector('#location').value;

    // Additional options
    const hostel = form.querySelector('#hostel').checked ? 'Yes' : 'No';
    const additionalInfo = form.querySelector('#additionalInfo').value.trim() || 'None';

    // Format date of birth
    const formattedDob = formatDate(dob);

    return {
        fullName,
        idNumber,
        dob: formattedDob,
        phone,
        email,
        previousSchool,
        grade,
        session,
        subjects,
        location,
        hostel,
        additionalInfo
    };
}

/**
 * Format Date for Display
 */
function formatDate(dateString) {
    if (!dateString) return 'Not provided';

    const date = new Date(dateString);
    const months = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];

    const day = date.getDate();
    const month = months[date.getMonth()];
    const year = date.getFullYear();

    return `${day} ${month} ${year}`;
}

/**
 * Format WhatsApp Message
 */
function formatWhatsAppMessage(data) {
    // Build subjects list
    let subjectsList = '';
    data.subjects.forEach((subject, index) => {
        subjectsList += `${index + 1}. ${subject}\n`;
    });

    // Calculate estimated monthly fee
    const monthlyFee = data.subjects.length * 300;

    const message = `*ONLINE REGISTRATION*
Ebenezer Private Tutorial Academy
==============================

*PERSONAL DETAILS*
Full Name: ${data.fullName}
ID Number: ${data.idNumber}
Date of Birth: ${data.dob}
Phone: ${data.phone}
Email: ${data.email}

*EDUCATIONAL BACKGROUND*
Previous School: ${data.previousSchool}
Grade Applying For: ${data.grade}

*SESSION PREFERENCE*
${data.session}

*PREFERRED LOCATION*
${data.location}

*SUBJECTS REGISTERED FOR*
${subjectsList}Total: ${data.subjects.length} subject(s)
Estimated Monthly Fee: N$ ${monthlyFee.toLocaleString()}

*HOSTEL ACCOMMODATION*
Required: ${data.hostel}

*ADDITIONAL INFORMATION*
${data.additionalInfo}

==============================
Registration Fee: N$ 290 (once-off)
Submitted via: Online Registration Form
Date: ${new Date().toLocaleDateString('en-ZA', { day: 'numeric', month: 'long', year: 'numeric' })}`;

    return message;
}

/**
 * Scroll Animations
 */
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe elements
    const animateElements = document.querySelectorAll(
        '.subject-card, .fee-card, .location-card, .contact-card, .gallery-item'
    );

    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Add animate-in class styles dynamically
const style = document.createElement('style');
style.textContent = `
    .animate-in {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;
document.head.appendChild(style);

/**
 * Back to Top Button
 */
function initBackToTop() {
    const backToTopBtn = document.getElementById('backToTop');

    if (backToTopBtn) {
        // Click handler - scroll to top
        backToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

/**
 * Add active state to navigation based on scroll position
 * Also handles back to top button visibility
 */
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');
    const backToTopBtn = document.getElementById('backToTop');

    let current = '';
    const offset = 150;

    sections.forEach(section => {
        const sectionTop = section.offsetTop - offset;
        const sectionHeight = section.offsetHeight;

        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });

    // Show/hide back to top button
    if (backToTopBtn) {
        if (window.scrollY > 500) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    }
});

/**
 * Subject selection counter
 */
document.addEventListener('DOMContentLoaded', function() {
    const subjectCheckboxes = document.querySelectorAll('input[name="subjects"]');

    subjectCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            const checkedCount = document.querySelectorAll('input[name="subjects"]:checked').length;
            const monthlyFee = checkedCount * 300;

            // Update hint text with live count
            const hint = document.querySelector('.form-hint');
            if (hint && checkedCount > 0) {
                hint.innerHTML = `Select the subjects you wish to register for (N$ 300 per subject monthly)<br><strong>Selected: ${checkedCount} subject(s) = N$ ${monthlyFee.toLocaleString()}/month</strong>`;
            } else if (hint) {
                hint.innerHTML = 'Select the subjects you wish to register for (N$ 300 per subject monthly)';
            }
        });
    });
});
