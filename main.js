/**
 * Success Fairy Worldwide - Interactive Scripting
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Sticky Header Scroll Effect
  const header = document.getElementById('site-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // 2. Mobile Menu Toggle
  const mobileToggle = document.getElementById('mobile-toggle');
  const mainNav = document.getElementById('main-nav');
  if (mobileToggle && mainNav) {
    mobileToggle.addEventListener('click', () => {
      mainNav.classList.toggle('active');
    });

    // Close menu when clicking nav links
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('active');
      });
    });
  }

  // 3. Catalog Tab Switching
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabPanes = document.querySelectorAll('.tab-pane');

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-tab');

      // Update button states
      tabButtons.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      // Update tab pane visibility
      tabPanes.forEach(pane => {
        pane.classList.remove('active');
      });

      const activePane = document.getElementById(`pane-${targetTab}`);
      if (activePane) {
        activePane.classList.add('active');
      }
    });
  });

  // 4. Modal Dialog Handling
  const modal = document.getElementById('rfq-modal');
  const modalClose = document.getElementById('modal-close-btn');
  const modalProductSelect = document.getElementById('modal-product-select');
  const modalSuccessMsg = document.getElementById('modal-success-msg');
  const modalForm = document.getElementById('modal-rfq-form');

  function openModal(presetProduct = null) {
    if (presetProduct && modalProductSelect) {
      // Find matching option or set value
      let found = false;
      for (let i = 0; i < modalProductSelect.options.length; i++) {
        if (modalProductSelect.options[i].value.toLowerCase().includes(presetProduct.toLowerCase())) {
          modalProductSelect.selectedIndex = i;
          found = true;
          break;
        }
      }
      if (!found && presetProduct) {
        modalProductSelect.value = "Complete Export Catalog";
      }
    }
    if (modal) {
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeModal() {
    if (modal) {
      modal.classList.remove('active');
      document.body.style.overflow = '';
      if (modalSuccessMsg) {
        modalSuccessMsg.style.display = 'none';
        modalSuccessMsg.innerHTML = '';
      }
    }
  }

  // Trigger modal on buttons with .open-rfq-modal
  document.querySelectorAll('.open-rfq-modal').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const productItem = btn.getAttribute('data-item') || null;
      openModal(productItem);
    });
  });

  if (modalClose) {
    modalClose.addEventListener('click', closeModal);
  }

  // Close modal when clicking outside dialog
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeModal();
      }
    });
  }

  // Close modal with ESC key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('active')) {
      closeModal();
    }
  });

  // 5. Modal Form Submission
  if (modalForm) {
    modalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = document.getElementById('modal-submit-btn');
      const originalText = btn.innerHTML;
      btn.innerHTML = 'Sending Inquiry...';
      btn.disabled = true;

      setTimeout(() => {
        btn.innerHTML = originalText;
        btn.disabled = false;
        modalForm.reset();
        
        if (modalSuccessMsg) {
          modalSuccessMsg.style.display = 'block';
          modalSuccessMsg.innerHTML = '✓ Thank you! Your RFQ reference #SFW-' + Math.floor(100000 + Math.random() * 900000) + ' has been registered. Our export manager will contact you within 12 hours.';
        }

        setTimeout(() => {
          closeModal();
        }, 4000);
      }, 900);
    });
  }

  // 6. Contact Section RFQ Form Submission
  const contactForm = document.getElementById('export-rfq-form');
  const formFeedback = document.getElementById('form-feedback');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = document.getElementById('submit-rfq-btn');
      submitBtn.innerHTML = 'Transmitting to Export Desk...';
      submitBtn.disabled = true;

      setTimeout(() => {
        submitBtn.innerHTML = 'Send Export Inquiry →';
        submitBtn.disabled = false;
        contactForm.reset();

        if (formFeedback) {
          formFeedback.className = 'form-feedback success';
          formFeedback.innerHTML = '✓ Inquiry received! Reference #SFW-EXP-' + Math.floor(1000 + Math.random() * 9000) + '. We have dispatched your specifications to our Mundra/Nhava Sheva export desk.';
        }
      }, 1000);
    });
  }

  // 7. Active Nav Link on Scroll Spy
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    const scrollPos = window.scrollY + 140;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
});
