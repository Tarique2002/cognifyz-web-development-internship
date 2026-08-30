/**
 * Cognifyz Technologies - Web Development Internship
 * Level 2 - Task 2: Responsive Design & Mobile Navigation
 * script.js - Pure Vanilla JavaScript Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    const header = document.querySelector('.site-header');
    const contactForm = document.getElementById('contactForm');
    const formFeedback = document.getElementById('formFeedback');

    /* ==========================================================================
       1. Accessible Mobile Navigation Toggle
       ========================================================================== */
    function openMenu() {
        navToggle.classList.add('is-active');
        navMenu.classList.add('is-active');
        navToggle.setAttribute('aria-expanded', 'true');
        navMenu.setAttribute('aria-hidden', 'false');
    }

    function closeMenu() {
        navToggle.classList.remove('is-active');
        navMenu.classList.remove('is-active');
        navToggle.setAttribute('aria-expanded', 'false');
        navMenu.setAttribute('aria-hidden', 'true');
    }

    function toggleMenu() {
        const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
        if (isExpanded) {
            closeMenu();
        } else {
            openMenu();
        }
    }

    if (navToggle && navMenu) {
        // Toggle on hamburger click
        navToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleMenu();
        });

        // Close menu when clicking any nav link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (navMenu.classList.contains('is-active')) {
                    closeMenu();
                }
            });
        });

        // Close menu when clicking outside of the header / navMenu
        document.addEventListener('click', (e) => {
            if (navMenu.classList.contains('is-active')) {
                if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
                    closeMenu();
                }
            }
        });

        // Close menu on 'Escape' key press & return focus to toggle
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && navMenu.classList.contains('is-active')) {
                closeMenu();
                navToggle.focus();
            }
        });
    }

    /* ==========================================================================
       2. Sticky Header Elevation on Scroll
       ========================================================================== */
    function handleHeaderScroll() {
        if (window.scrollY > 20) {
            header.classList.add('is-scrolled');
        } else {
            header.classList.remove('is-scrolled');
        }
    }

    window.addEventListener('scroll', handleHeaderScroll, { passive: true });
    handleHeaderScroll();

    /* ==========================================================================
       3. Active Section Highlight (ScrollSpy)
       ========================================================================== */
    const sections = document.querySelectorAll('section[id]');

    function highlightActiveSection() {
        const scrollY = window.pageYOffset;

        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 120;
            const sectionId = current.getAttribute('id');

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', highlightActiveSection, { passive: true });

    /* ==========================================================================
       4. Contact Form Validation & Submission Feedback
       ========================================================================== */
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Simple client-side validation
            const nameInput = document.getElementById('name');
            const emailInput = document.getElementById('email');
            const messageInput = document.getElementById('message');

            if (!nameInput.value.trim() || !emailInput.value.trim() || !messageInput.value.trim()) {
                showFeedback('Please fill in all required fields.', 'error');
                return;
            }

            // Simulate form submission success
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerHTML;
            
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span>Sending Message...</span>';

            setTimeout(() => {
                showFeedback('Thank you! Your message has been sent successfully. We will get back to you shortly.', 'success');
                contactForm.reset();
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;
            }, 800);
        });
    }

    function showFeedback(message, type) {
        if (!formFeedback) return;
        formFeedback.textContent = message;
        formFeedback.className = `form-feedback ${type}`;
        formFeedback.setAttribute('role', 'alert');
        formFeedback.style.display = 'block';

        // Auto-dismiss after 6 seconds for success
        if (type === 'success') {
            setTimeout(() => {
                formFeedback.style.display = 'none';
            }, 6000);
        }
    }
});
