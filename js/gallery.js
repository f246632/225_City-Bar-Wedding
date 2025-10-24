/**
 * City-Bar Wedding - Gallery JavaScript
 * Handles image gallery modal and lightbox functionality
 */

// ===================================
// Gallery Variables
// ===================================

let currentImageIndex = 0;
const galleryImages = [
    {
        src: 'images/downloaded/image1.jpg',
        alt: 'City-Bar Wedding - Gemütliche Atmosphäre',
        caption: 'Willkommen in unserer Bar'
    },
    {
        src: 'images/downloaded/image2.jpg',
        alt: 'City-Bar Wedding - Innenansicht',
        caption: 'Gemütliches Ambiente'
    },
    {
        src: 'images/downloaded/image3.jpg',
        alt: 'City-Bar Wedding - Bar Bereich',
        caption: 'Unsere Auswahl an Getränken'
    },
    {
        src: 'images/downloaded/image4.jpg',
        alt: 'City-Bar Wedding - Atmosphäre',
        caption: 'Perfekt zum Entspannen'
    }
];

// ===================================
// Gallery Initialization
// ===================================

document.addEventListener('DOMContentLoaded', function() {
    initGallery();
});

function initGallery() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    const modal = document.getElementById('galleryModal');
    const modalImg = document.getElementById('modalImage');
    const modalCaption = document.getElementById('modalCaption');
    const closeBtn = document.querySelector('.modal-close');
    const prevBtn = document.querySelector('.modal-prev');
    const nextBtn = document.querySelector('.modal-next');

    // Open modal when gallery item is clicked
    galleryItems.forEach((item, index) => {
        item.addEventListener('click', function() {
            openModal(index);
        });

        // Keyboard accessibility
        item.setAttribute('tabindex', '0');
        item.setAttribute('role', 'button');
        item.setAttribute('aria-label', `Bild ${index + 1} ansehen`);

        item.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openModal(index);
            }
        });
    });

    // Close modal
    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }

    // Click outside image to close
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Previous button
    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            changeImage(-1);
        });
    }

    // Next button
    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            changeImage(1);
        });
    }

    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (modal.style.display === 'block') {
            if (e.key === 'Escape') {
                closeModal();
            } else if (e.key === 'ArrowLeft') {
                changeImage(-1);
            } else if (e.key === 'ArrowRight') {
                changeImage(1);
            }
        }
    });

    // Touch/Swipe support
    initTouchSupport(modal);
}

// ===================================
// Modal Functions
// ===================================

function openModal(index) {
    const modal = document.getElementById('galleryModal');
    currentImageIndex = index;

    // Show modal
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden'; // Prevent background scrolling

    // Update image
    updateModalImage();

    // Add fade-in animation
    modal.style.opacity = '0';
    setTimeout(() => {
        modal.style.opacity = '1';
    }, 10);

    // Accessibility: announce to screen readers
    announceToScreenReader(`Bild ${currentImageIndex + 1} von ${galleryImages.length}`);
}

function closeModal() {
    const modal = document.getElementById('galleryModal');

    // Fade out animation
    modal.style.opacity = '0';

    setTimeout(() => {
        modal.style.display = 'none';
        document.body.style.overflow = ''; // Restore scrolling
    }, 300);
}

function changeImage(direction) {
    currentImageIndex += direction;

    // Loop around
    if (currentImageIndex >= galleryImages.length) {
        currentImageIndex = 0;
    } else if (currentImageIndex < 0) {
        currentImageIndex = galleryImages.length - 1;
    }

    updateModalImage();

    // Accessibility: announce to screen readers
    announceToScreenReader(`Bild ${currentImageIndex + 1} von ${galleryImages.length}`);
}

function updateModalImage() {
    const modalImg = document.getElementById('modalImage');
    const modalCaption = document.getElementById('modalCaption');
    const currentImage = galleryImages[currentImageIndex];

    // Fade out current image
    modalImg.style.opacity = '0';

    setTimeout(() => {
        // Update image
        modalImg.src = currentImage.src;
        modalImg.alt = currentImage.alt;
        modalCaption.textContent = currentImage.caption;

        // Fade in new image
        setTimeout(() => {
            modalImg.style.opacity = '1';
        }, 50);
    }, 200);
}

// ===================================
// Touch/Swipe Support
// ===================================

function initTouchSupport(modal) {
    let touchStartX = 0;
    let touchEndX = 0;

    modal.addEventListener('touchstart', function(e) {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    modal.addEventListener('touchend', function(e) {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });

    function handleSwipe() {
        const swipeThreshold = 50;

        if (touchEndX < touchStartX - swipeThreshold) {
            // Swiped left - next image
            changeImage(1);
        }

        if (touchEndX > touchStartX + swipeThreshold) {
            // Swiped right - previous image
            changeImage(-1);
        }
    }
}

// ===================================
// Preload Images
// ===================================

function preloadImages() {
    galleryImages.forEach(image => {
        const img = new Image();
        img.src = image.src;
    });
}

// Preload images after page load for better performance
window.addEventListener('load', preloadImages);

// ===================================
// Accessibility Functions
// ===================================

function announceToScreenReader(message) {
    // Create or update aria-live region
    let liveRegion = document.getElementById('gallery-announcer');

    if (!liveRegion) {
        liveRegion = document.createElement('div');
        liveRegion.id = 'gallery-announcer';
        liveRegion.setAttribute('role', 'status');
        liveRegion.setAttribute('aria-live', 'polite');
        liveRegion.setAttribute('aria-atomic', 'true');
        liveRegion.style.position = 'absolute';
        liveRegion.style.left = '-10000px';
        liveRegion.style.width = '1px';
        liveRegion.style.height = '1px';
        liveRegion.style.overflow = 'hidden';
        document.body.appendChild(liveRegion);
    }

    liveRegion.textContent = message;
}

// ===================================
// Image Loading & Error Handling
// ===================================

document.getElementById('modalImage')?.addEventListener('load', function() {
    this.style.transition = 'opacity 0.3s ease';
});

document.getElementById('modalImage')?.addEventListener('error', function() {
    this.alt = 'Bild konnte nicht geladen werden';
    console.error('Error loading image:', this.src);

    // Show error message
    const modalCaption = document.getElementById('modalCaption');
    if (modalCaption) {
        modalCaption.textContent = 'Bild konnte nicht geladen werden';
        modalCaption.style.color = '#ff6b6b';
    }
});

// ===================================
// Performance Optimization
// ===================================

// Lazy load modal images
function lazyLoadModalImages() {
    const modalImg = document.getElementById('modalImage');
    if (modalImg && 'loading' in HTMLImageElement.prototype) {
        modalImg.loading = 'lazy';
    }
}

document.addEventListener('DOMContentLoaded', lazyLoadModalImages);

// ===================================
// Export Functions (for potential module use)
// ===================================

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        openModal,
        closeModal,
        changeImage
    };
}

// Make functions globally available
window.galleryFunctions = {
    openModal,
    closeModal,
    changeImage
};

// ===================================
// Debug Mode (only in development)
// ===================================

if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    console.log('Gallery initialized with', galleryImages.length, 'images');
    console.log('Gallery functions available:', Object.keys(window.galleryFunctions));
}
