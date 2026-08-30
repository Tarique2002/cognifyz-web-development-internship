/**
 * Cognifyz Technologies - Web Development Internship
 * Level 3 - Task 1: Image Manipulation (Gallery & Slideshow)
 * script.js - Vanilla JavaScript Controller
 */

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. AUTOMATIC IMAGE SLIDESHOW CONTROLLER
       ========================================================================== */
    const slideshowContainer = document.getElementById('featuredSlideshow');
    const slides = document.querySelectorAll('.slideshow-item');
    const dots = document.querySelectorAll('.indicator-dot');
    const prevBtn = document.getElementById('slidePrevBtn');
    const nextBtn = document.getElementById('slideNextBtn');
    const progressBar = document.getElementById('slideProgressBar');

    let currentSlide = 0;
    const totalSlides = slides.length;
    const SLIDE_DURATION = 4500; // 4.5 seconds per slide
    let slideInterval = null;
    let progressInterval = null;
    let progressStartTime = 0;

    function showSlide(index) {
        // Wrap around bounds
        if (index >= totalSlides) currentSlide = 0;
        else if (index < 0) currentSlide = totalSlides - 1;
        else currentSlide = index;

        // Update slides visibility and active classes
        slides.forEach((slide, idx) => {
            if (idx === currentSlide) {
                slide.classList.add('is-active');
                slide.setAttribute('aria-hidden', 'false');
            } else {
                slide.classList.remove('is-active');
                slide.setAttribute('aria-hidden', 'true');
            }
        });

        // Update dot indicators
        dots.forEach((dot, idx) => {
            if (idx === currentSlide) {
                dot.classList.add('is-active');
                dot.setAttribute('aria-selected', 'true');
            } else {
                dot.classList.remove('is-active');
                dot.setAttribute('aria-selected', 'false');
            }
        });

        resetProgressBar();
    }

    function resetProgressBar() {
        if (!progressBar) return;
        progressBar.style.transition = 'none';
        progressBar.style.width = '0%';

        // Trigger reflow to restart transition
        void progressBar.offsetWidth;

        progressBar.style.transition = `width ${SLIDE_DURATION}ms linear`;
        progressBar.style.width = '100%';
    }

    function nextSlide() {
        showSlide(currentSlide + 1);
    }

    function prevSlide() {
        showSlide(currentSlide - 1);
    }

    function startSlideshow() {
        stopSlideshow();
        resetProgressBar();
        slideInterval = setInterval(nextSlide, SLIDE_DURATION);
    }

    function stopSlideshow() {
        if (slideInterval) {
            clearInterval(slideInterval);
            slideInterval = null;
        }
        if (progressBar) {
            progressBar.style.transition = 'none';
        }
    }

    if (slideshowContainer && totalSlides > 0) {
        // Initialize first slide
        showSlide(0);
        startSlideshow();

        // Previous and Next button listeners
        if (prevBtn) {
            prevBtn.addEventListener('click', (e) => {
                e.preventDefault();
                prevSlide();
                startSlideshow(); // Reset automatic interval after manual click
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', (e) => {
                e.preventDefault();
                nextSlide();
                startSlideshow(); // Reset automatic interval after manual click
            });
        }

        // Indicator dots click
        dots.forEach((dot) => {
            dot.addEventListener('click', () => {
                const targetIndex = parseInt(dot.getAttribute('data-slide-to'), 10);
                if (!isNaN(targetIndex)) {
                    showSlide(targetIndex);
                    startSlideshow();
                }
            });
        });

        // Pause slideshow on mouse enter, resume on mouse leave
        slideshowContainer.addEventListener('mouseenter', () => {
            stopSlideshow();
        });

        slideshowContainer.addEventListener('mouseleave', () => {
            startSlideshow();
        });

        // Pause on focus within (keyboard accessibility)
        slideshowContainer.addEventListener('focusin', () => {
            stopSlideshow();
        });

        slideshowContainer.addEventListener('focusout', () => {
            startSlideshow();
        });
    }

    /* ==========================================================================
       2. RESPONSIVE IMAGE GALLERY & INTERACTIVE LIGHTBOX
       ========================================================================== */
    const galleryItems = document.querySelectorAll('.gallery-card');
    const lightboxModal = document.getElementById('lightboxModal');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxTitle = document.getElementById('lightboxTitle');
    const lightboxCategory = document.getElementById('lightboxCategory');
    const lightboxDesc = document.getElementById('lightboxDesc');
    const lightboxCounter = document.getElementById('lightboxCounter');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');

    // Extract structured data from gallery cards
    const galleryData = Array.from(galleryItems).map((card, index) => {
        const img = card.querySelector('.thumbnail-img');
        const titleEl = card.querySelector('.caption-title');
        const tagEl = card.querySelector('.caption-tag');
        const desc = card.getAttribute('data-description') || 'High-fidelity responsive digital imagery.';

        return {
            index: index,
            src: card.getAttribute('data-full-img') || (img ? img.src : ''),
            alt: img ? img.alt : `Gallery Image ${index + 1}`,
            title: titleEl ? titleEl.textContent.trim() : `Image ${index + 1}`,
            category: tagEl ? tagEl.textContent.trim() : 'Digital Art',
            description: desc
        };
    });

    let activeLightboxIndex = 0;
    const totalGalleryItems = galleryData.length;

    function openLightbox(index) {
        if (!lightboxModal || index < 0 || index >= totalGalleryItems) return;

        activeLightboxIndex = index;
        updateLightboxContent(activeLightboxIndex);

        lightboxModal.classList.add('is-active');
        lightboxModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling

        // Focus close button for accessibility
        if (lightboxClose) {
            lightboxClose.focus();
        }
    }

    function updateLightboxContent(index) {
        const data = galleryData[index];
        if (!data) return;

        if (lightboxImg) {
            lightboxImg.src = data.src;
            lightboxImg.alt = data.alt;
        }

        if (lightboxTitle) lightboxTitle.textContent = data.title;
        if (lightboxCategory) lightboxCategory.textContent = data.category;
        if (lightboxDesc) lightboxDesc.textContent = data.description;
        if (lightboxCounter) lightboxCounter.textContent = `${index + 1} of ${totalGalleryItems}`;
    }

    function closeLightbox() {
        if (!lightboxModal) return;

        lightboxModal.classList.remove('is-active');
        lightboxModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = ''; // Restore scrolling

        // Return focus to the thumbnail card
        if (galleryItems[activeLightboxIndex]) {
            const trigger = galleryItems[activeLightboxIndex].querySelector('.thumbnail-btn');
            if (trigger) trigger.focus();
        }
    }

    function lightboxNextImage() {
        activeLightboxIndex = (activeLightboxIndex + 1) % totalGalleryItems;
        updateLightboxContent(activeLightboxIndex);
    }

    function lightboxPrevImage() {
        activeLightboxIndex = (activeLightboxIndex - 1 + totalGalleryItems) % totalGalleryItems;
        updateLightboxContent(activeLightboxIndex);
    }

    // Attach click listeners to all gallery thumbnails
    galleryItems.forEach((card, index) => {
        const trigger = card.querySelector('.thumbnail-btn') || card;
        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            openLightbox(index);
        });
    });

    // Lightbox control events
    if (lightboxClose) {
        lightboxClose.addEventListener('click', closeLightbox);
    }

    if (lightboxNext) {
        lightboxNext.addEventListener('click', (e) => {
            e.stopPropagation();
            lightboxNextImage();
        });
    }

    if (lightboxPrev) {
        lightboxPrev.addEventListener('click', (e) => {
            e.stopPropagation();
            lightboxPrevImage();
        });
    }

    // Close when clicking on the backdrop area outside dialog
    if (lightboxModal) {
        lightboxModal.addEventListener('click', (e) => {
            if (e.target === lightboxModal || e.target.classList.contains('lightbox-backdrop')) {
                closeLightbox();
            }
        });
    }

    /* ==========================================================================
       3. KEYBOARD ACCESSIBILITY (Escape, Arrow Left / Right)
       ========================================================================== */
    document.addEventListener('keydown', (e) => {
        if (!lightboxModal || !lightboxModal.classList.contains('is-active')) return;

        if (e.key === 'Escape') {
            closeLightbox();
        } else if (e.key === 'ArrowRight') {
            lightboxNextImage();
        } else if (e.key === 'ArrowLeft') {
            lightboxPrevImage();
        }
    });

    /* ==========================================================================
       4. HEADER ELEVATION ON SCROLL
       ========================================================================== */
    const siteHeader = document.querySelector('.site-header');
    if (siteHeader) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 20) {
                siteHeader.classList.add('is-scrolled');
            } else {
                siteHeader.classList.remove('is-scrolled');
            }
        }, { passive: true });
    }
});
