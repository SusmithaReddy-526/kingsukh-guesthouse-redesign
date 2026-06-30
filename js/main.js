/**
 * King Sukh Guest House Redesign
 * Core JavaScript Logic
 * Author: Antigravity
 * 
 * Note: Written in highly compatible ES6 syntax without optional chaining (?.)
 * to prevent SyntaxErrors in older browser versions.
 */

const initApp = () => {
  // --- SAFE LOCAL STORAGE HELPER ---
  const safeGetLocalStorage = (key) => {
    try {
      return localStorage.getItem(key);
    } catch (e) {
      console.warn("Storage access denied: ", e);
      return null;
    }
  };

  const safeSetLocalStorage = (key, value) => {
    try {
      localStorage.setItem(key, value);
    } catch (e) {
      console.warn("Storage modification denied: ", e);
    }
  };

  // --- CORE STATE ---
  const state = {
    isDark: safeGetLocalStorage('theme') === 'dark',
    activeLightboxIndex: 0,
    galleryImages: []
  };

  // --- SELECT DOM ELEMENTS ---

  const themeToggle = document.getElementById('theme-toggle');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const header = document.querySelector('header');
  const scrollTopBtn = document.getElementById('scroll-top-btn');
  const stickyBookBtn = document.getElementById('sticky-book-btn');
  const bookingModal = document.getElementById('booking-modal');
  const lightboxModal = document.getElementById('lightbox-modal');
  
  // Custom Cursor Elements
  const cursor = document.querySelector('.custom-cursor');
  const cursorDot = document.querySelector('.custom-cursor-dot');

  // --- 1. PRELOADER REMOVED ---

  // --- 2. DARK/LIGHT MODE ---
  function initTheme() {
    if (state.isDark) {
      if (document.documentElement) document.documentElement.classList.add('dark');
      if (document.body) document.body.classList.add('dark');
    } else {
      if (document.documentElement) document.documentElement.classList.remove('dark');
      if (document.body) document.body.classList.remove('dark');
    }
    updateThemeToggleIcon();
  }

  function toggleTheme() {
    state.isDark = !state.isDark;
    safeSetLocalStorage('theme', state.isDark ? 'dark' : 'light');
    initTheme();
  }

  function updateThemeToggleIcon() {
    if (!themeToggle) return;
    const icon = themeToggle.querySelector('i');
    if (icon) {
      if (state.isDark) {
        icon.className = 'fas fa-sun text-yellow-400 transition-transform duration-300 rotate-45';
      } else {
        icon.className = 'fas fa-moon text-luxury-textdark transition-transform duration-300 hover:text-gold';
      }
    }
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
  }

  initTheme();

  // --- 3. CUSTOM CURSOR (DESKTOP) ---
  if (cursor && cursorDot) {
    document.addEventListener('mousemove', (e) => {
      cursor.style.left = `${e.clientX}px`;
      cursor.style.top = `${e.clientY}px`;
      
      cursorDot.style.left = `${e.clientX}px`;
      cursorDot.style.top = `${e.clientY}px`;
    });

    // Add hover states for interactive elements
    const hoverElements = document.querySelectorAll('a, button, select, input, textarea, [role="button"], .faq-trigger, .gallery-item');
    hoverElements.forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.classList.add('custom-cursor-hover');
      });
      el.addEventListener('mouseleave', () => {
        cursor.classList.remove('custom-cursor-hover');
      });
    });
  }

  // --- 4. STICKY NAVBAR & BACK-TO-TOP ---
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    
    // Navbar Shrink & Blur
    if (header) {
      if (scrollY > 50) {
        header.classList.add('py-3', 'shadow-md');
        header.classList.remove('py-5');
      } else {
        header.classList.add('py-5');
        header.classList.remove('py-3', 'shadow-md');
      }
    }

    // Scroll to Top Button Visibility
    if (scrollTopBtn) {
      if (scrollY > 400) {
        scrollTopBtn.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-4');
      } else {
        scrollTopBtn.classList.add('opacity-0', 'pointer-events-none', 'translate-y-4');
      }
    }

    // Sticky Book Now Button (Mobile Only)
    if (stickyBookBtn) {
      if (scrollY > 500) {
        stickyBookBtn.classList.remove('translate-y-24');
      } else {
        stickyBookBtn.classList.add('translate-y-24');
      }
    }
  });

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // --- 5. MOBILE HAMBURGER MENU ---
  if (mobileMenuBtn && mobileMenu) {
    const hamburgerIcon = mobileMenuBtn.querySelector('i');
    
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = !mobileMenu.classList.contains('hidden');
      if (isOpen) {
        // Close menu
        mobileMenu.classList.add('opacity-0', '-translate-y-4');
        setTimeout(() => {
          mobileMenu.classList.add('hidden');
        }, 300);
        if (hamburgerIcon) hamburgerIcon.className = 'fas fa-bars text-xl';
      } else {
        // Open menu
        mobileMenu.classList.remove('hidden');
        // Trigger reflow
        mobileMenu.offsetHeight;
        mobileMenu.classList.remove('opacity-0', '-translate-y-4');
        if (hamburgerIcon) hamburgerIcon.className = 'fas fa-xmark text-xl';
      }
    });

    // Close mobile menu when links are clicked
    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('opacity-0', '-translate-y-4');
        setTimeout(() => {
          mobileMenu.classList.add('hidden');
        }, 300);
        if (hamburgerIcon) hamburgerIcon.className = 'fas fa-bars text-xl';
      });
    });
  }

  // --- 6. SCROLL REVEAL (AOS-LIKE INTERSECTION OBSERVER) ---
  const revealElements = document.querySelectorAll('.reveal-fade-in, .reveal-zoom-in, .reveal-slide-left, .reveal-slide-right');
  
  if (typeof IntersectionObserver !== 'undefined') {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    // Fallback if IntersectionObserver is not supported
    revealElements.forEach(el => el.classList.add('active'));
  }

  // --- 7. STATISTICS COUNTERS ANIMATION ---
  const statsSection = document.getElementById('about-stats');
  const counters = document.querySelectorAll('.counter');
  let countersAnimated = false;

  if (statsSection && counters.length > 0 && typeof IntersectionObserver !== 'undefined') {
    const statsObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !countersAnimated) {
          animateCounters();
          countersAnimated = true;
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    statsObserver.observe(statsSection);
  } else if (counters.length > 0) {
    // Fallback if stats section or observer is not present
    animateCounters();
  }

  function animateCounters() {
    counters.forEach(counter => {
      const target = parseInt(counter.getAttribute('data-target'), 10);
      const suffix = counter.getAttribute('data-suffix') || '';
      let count = 0;
      const duration = 2000;
      const speed = Math.ceil(target / (duration / 16));

      const timer = setInterval(() => {
        count += speed;
        if (count >= target) {
          counter.textContent = target + suffix;
          clearInterval(timer);
        } else {
          counter.textContent = count + suffix;
        }
      }, 16);
    });
  }

  // --- 8. GALLERY FILTER & LIGHTBOX ---
  const filterTabs = document.querySelectorAll('.gallery-tab');
  const galleryItems = document.querySelectorAll('.gallery-item');

  function updateGalleryImagesArray() {
    state.galleryImages = [];
    galleryItems.forEach(item => {
      if (!item.classList.contains('hidden-item')) {
        const img = item.querySelector('img');
        const captionEl = item.querySelector('.gallery-overlay h4');
        const descEl = item.querySelector('.gallery-overlay p');
        
        const caption = captionEl ? captionEl.textContent : 'King Sukh Guest House';
        const description = descEl ? descEl.textContent : 'Scenic view';
        
        if (img) {
          state.galleryImages.push({
            src: img.getAttribute('src'),
            title: caption,
            desc: description
          });
        }
      }
    });
  }

  if (filterTabs.length > 0) {
    filterTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        filterTabs.forEach(t => t.classList.remove('bg-gold', 'text-white', 'dark:text-luxury-black'));
        filterTabs.forEach(t => t.classList.add('bg-white', 'text-luxury-textdark', 'dark:bg-luxury-card', 'dark:text-gold-light', 'border', 'border-gold/30'));
        
        tab.classList.remove('bg-white', 'text-luxury-textdark', 'dark:bg-luxury-card', 'dark:text-gold-light', 'border', 'border-gold/30');
        tab.classList.add('bg-gold', 'text-white', 'dark:text-luxury-black');

        const category = tab.getAttribute('data-filter');

        galleryItems.forEach(item => {
          const itemCategory = item.getAttribute('data-category');
          if (category === 'all' || itemCategory === category) {
            item.classList.remove('hidden-item');
          } else {
            item.classList.add('hidden-item');
          }
        });

        updateGalleryImagesArray();
      });
    });
  }

  updateGalleryImagesArray();

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const clickedImg = item.querySelector('img');
      if (!clickedImg || !lightboxModal) return;

      const clickedSrc = clickedImg.getAttribute('src');
      const index = state.galleryImages.findIndex(img => img.src === clickedSrc);
      if (index !== -1) {
        state.activeLightboxIndex = index;
        openLightbox();
      }
    });
  });

  function openLightbox() {
    if (!lightboxModal) return;
    updateLightboxContent();
    lightboxModal.classList.remove('hidden');
    setTimeout(() => {
      lightboxModal.classList.remove('opacity-0');
      const modalContent = lightboxModal.querySelector('.glass-modal');
      if (modalContent) modalContent.classList.remove('scale-95');
    }, 10);
    if (document.body) document.body.classList.add('overflow-hidden');
  }

  function closeLightbox() {
    if (!lightboxModal) return;
    lightboxModal.classList.add('opacity-0');
    const modalContent = lightboxModal.querySelector('.glass-modal');
    if (modalContent) modalContent.classList.add('scale-95');
    setTimeout(() => {
      lightboxModal.classList.add('hidden');
      if (document.body) document.body.classList.remove('overflow-hidden');
    }, 300);
  }

  function updateLightboxContent() {
    if (!lightboxModal) return;
    const currentImg = state.galleryImages[state.activeLightboxIndex];
    if (!currentImg) return;

    const lightboxImg = lightboxModal.querySelector('.lightbox-img');
    const lightboxTitle = lightboxModal.querySelector('.lightbox-title');
    const lightboxDesc = lightboxModal.querySelector('.lightbox-desc');
    const lightboxCount = lightboxModal.querySelector('.lightbox-count');

    if (lightboxImg) lightboxImg.setAttribute('src', currentImg.src);
    if (lightboxTitle) lightboxTitle.textContent = currentImg.title;
    if (lightboxDesc) lightboxDesc.textContent = currentImg.desc;
    if (lightboxCount) lightboxCount.textContent = `${state.activeLightboxIndex + 1} / ${state.galleryImages.length}`;
  }

  const lightboxClose = document.getElementById('lightbox-close');
  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }
  if (lightboxModal) {
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) {
        closeLightbox();
      }
    });
  }

  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');

  if (lightboxPrev) {
    lightboxPrev.addEventListener('click', (e) => {
      e.stopPropagation();
      state.activeLightboxIndex = (state.activeLightboxIndex - 1 + state.galleryImages.length) % state.galleryImages.length;
      updateLightboxContent();
    });
  }

  if (lightboxNext) {
    lightboxNext.addEventListener('click', (e) => {
      e.stopPropagation();
      state.activeLightboxIndex = (state.activeLightboxIndex + 1) % state.galleryImages.length;
      updateLightboxContent();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (lightboxModal && !lightboxModal.classList.contains('hidden')) {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') {
        state.activeLightboxIndex = (state.activeLightboxIndex + 1) % state.galleryImages.length;
        updateLightboxContent();
      }
      if (e.key === 'ArrowLeft') {
        state.activeLightboxIndex = (state.activeLightboxIndex - 1 + state.galleryImages.length) % state.galleryImages.length;
        updateLightboxContent();
      }
    }
  });

  // --- 9. FAQ ACCORDION ---
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const trigger = item.querySelector('.faq-trigger');
    const answer = item.querySelector('.faq-answer');
    const icon = item.querySelector('.faq-icon');

    if (trigger && answer && icon) {
      trigger.addEventListener('click', () => {
        const isOpen = !answer.classList.contains('hidden');

        faqItems.forEach(otherItem => {
          const otherAnswer = otherItem.querySelector('.faq-answer');
          const otherIcon = otherItem.querySelector('.faq-icon');
          if (otherAnswer && otherAnswer !== answer) {
            otherAnswer.classList.add('hidden');
            otherAnswer.style.maxHeight = null;
            if (otherIcon) otherIcon.style.transform = 'rotate(0deg)';
          }
        });

        if (isOpen) {
          answer.classList.add('hidden');
          answer.style.maxHeight = null;
          icon.style.transform = 'rotate(0deg)';
        } else {
          answer.classList.remove('hidden');
          answer.style.maxHeight = answer.scrollHeight + 'px';
          icon.style.transform = 'rotate(180deg)';
        }
      });
    }
  });

  // --- 10. BOOKING MODAL & INTERACTION ---
  const bookTriggers = document.querySelectorAll('.btn-book-trigger');
  const bookingClose = document.getElementById('booking-close');
  const bookingForm = document.getElementById('booking-form');
  const quickBookForm = document.getElementById('quick-book-form');

  bookTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const roomType = trigger.getAttribute('data-room') || '';
      const modalRoomSelect = document.getElementById('booking-room');
      
      if (modalRoomSelect && roomType) {
        modalRoomSelect.value = roomType;
      }
      openBookingModal();
    });
  });

  if (quickBookForm) {
    quickBookForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const checkinEl = document.getElementById('quick-checkin');
      const checkoutEl = document.getElementById('quick-checkout');
      const guestsEl = document.getElementById('quick-guests');
      
      const checkin = checkinEl ? checkinEl.value : '';
      const checkout = checkoutEl ? checkoutEl.value : '';
      const guests = guestsEl ? guestsEl.value : '';

      const modalCheckin = document.getElementById('booking-checkin');
      const modalCheckout = document.getElementById('booking-checkout');
      const modalGuests = document.getElementById('booking-guests');

      if (modalCheckin && checkin) modalCheckin.value = checkin;
      if (modalCheckout && checkout) modalCheckout.value = checkout;
      if (modalGuests && guests) modalGuests.value = guests;

      openBookingModal();
    });
  }

  function openBookingModal() {
    if (!bookingModal) return;
    bookingModal.classList.remove('hidden');
    setTimeout(() => {
      bookingModal.classList.remove('opacity-0');
      const modalContent = bookingModal.querySelector('.glass-modal');
      if (modalContent) modalContent.classList.remove('scale-95');
    }, 10);
    if (document.body) document.body.classList.add('overflow-hidden');
  }

  function closeBookingModal() {
    if (!bookingModal) return;
    bookingModal.classList.add('opacity-0');
    const modalContent = bookingModal.querySelector('.glass-modal');
    if (modalContent) modalContent.classList.add('scale-95');
    setTimeout(() => {
      bookingModal.classList.add('hidden');
      if (document.body) document.body.classList.remove('overflow-hidden');
    }, 300);
  }

  if (bookingClose) {
    bookingClose.addEventListener('click', closeBookingModal);
  }

  if (bookingModal) {
    bookingModal.addEventListener('click', (e) => {
      if (e.target === bookingModal) {
        closeBookingModal();
      }
    });
  }

  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const nameEl = document.getElementById('booking-name');
      const emailEl = document.getElementById('booking-email');
      const phoneEl = document.getElementById('booking-phone');
      const checkinEl = document.getElementById('booking-checkin');
      const checkoutEl = document.getElementById('booking-checkout');
      
      const name = nameEl ? nameEl.value : '';
      const email = emailEl ? emailEl.value : '';
      const phone = phoneEl ? phoneEl.value : '';
      const checkin = checkinEl ? checkinEl.value : '';
      const checkout = checkoutEl ? checkoutEl.value : '';

      if (!name || !email || !phone || !checkin || !checkout) {
        showNotification('Please fill in all required fields.', 'error');
        return;
      }

      showNotification('Reservation inquiry sent successfully! We will contact you shortly.', 'success');
      bookingForm.reset();
      
      setTimeout(() => {
        closeBookingModal();
      }, 2000);
    });
  }

  // --- 11. GENERAL CONTACT FORM SUBMISSION ---
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const nameEl = document.getElementById('contact-name');
      const emailEl = document.getElementById('contact-email');
      const messageEl = document.getElementById('contact-message');
      
      const name = nameEl ? nameEl.value : '';
      const email = emailEl ? emailEl.value : '';
      const message = messageEl ? messageEl.value : '';

      if (!name || !email || !message) {
        showNotification('Please fill in all form fields.', 'error');
        return;
      }

      showNotification('Thank you! Your message has been sent successfully.', 'success');
      contactForm.reset();
    });
  }

  // --- 12. DYNAMIC PREMIUM NOTIFICATIONS ---
  function showNotification(message, type = 'success') {
    const existing = document.querySelector('.luxury-notification');
    if (existing) existing.remove();

    const notif = document.createElement('div');
    notif.className = `luxury-notification fixed bottom-6 left-6 z-[99999] px-6 py-4 rounded-xl shadow-2xl transition-all duration-500 transform translate-y-24 max-w-sm flex items-center gap-3 border ${
      type === 'success' 
        ? 'bg-white/95 dark:bg-luxury-card/95 border-emerald-500/30 text-luxury-textdark dark:text-luxury-textlight' 
        : 'bg-white/95 dark:bg-luxury-card/95 border-rose-500/30 text-rose-500'
    }`;

    const iconClass = type === 'success' ? 'fas fa-circle-check text-emerald-500' : 'fas fa-triangle-exclamation text-rose-500';
    notif.innerHTML = `
      <i class="${iconClass} text-xl"></i>
      <div>
        <p class="font-medium text-sm leading-tight">${type === 'success' ? 'Request Received' : 'Alert'}</p>
        <p class="text-xs text-neutral-500 dark:text-neutral-400 mt-1">${message}</p>
      </div>
    `;

    if (document.body) document.body.appendChild(notif);

    setTimeout(() => {
      notif.classList.remove('translate-y-24');
    }, 10);

    setTimeout(() => {
      notif.classList.add('opacity-0', 'translate-y-4');
      setTimeout(() => {
        notif.remove();
      }, 500);
    }, 4500);
  }
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
