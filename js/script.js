/* 
   Deeksha Mishra - Personal Portfolio JavaScript Logic
   Created: June 2026
   Stack: Vanilla ES6+ JS, Intersection Observer API
*/

document.addEventListener('DOMContentLoaded', () => {
  // --- DOM Elements ---
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');
  const scrollToTopBtn = document.getElementById('scrollToTop');
  const mainNav = document.getElementById('mainNav');
  const contactForm = document.getElementById('contactForm');

  // ==========================================
  // 1. Dark Mode / Theme Toggle Logic
  // ==========================================
  const getTheme = () => document.documentElement.getAttribute('data-theme') || 'light';
  
  const updateThemeUI = (theme) => {
    if (theme === 'dark') {
      themeIcon.className = 'bi bi-sun-fill';
      themeToggle.setAttribute('aria-label', 'Toggle light mode');
    } else {
      themeIcon.className = 'bi bi-moon-fill';
      themeToggle.setAttribute('aria-label', 'Toggle dark mode');
    }
  };

  // Sync toggle state on page load
  updateThemeUI(getTheme());

  themeToggle.addEventListener('click', () => {
    const currentTheme = getTheme();
    const targetTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    // Animate icon rotation
    themeIcon.style.transform = 'rotate(360deg)';
    
    setTimeout(() => {
      document.documentElement.setAttribute('data-theme', targetTheme);
      localStorage.setItem('theme', targetTheme);
      updateThemeUI(targetTheme);
      themeIcon.style.transform = '';
    }, 250);
  });

  // ==========================================
  // 2. Navbar Scroll Behavior
  // ==========================================
  const handleScrollNavbar = () => {
    if (window.scrollY > 50) {
      mainNav.classList.add('scrolled');
    } else {
      mainNav.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScrollNavbar);
  handleScrollNavbar(); // Initial run in case page is refreshed scrolled down

  // Close responsive navbar collapse on link click (mobile friendliness)
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link:not(.dropdown-toggle)');
  const navbarCollapse = document.getElementById('navbarNav');
  if (navbarCollapse) {
    const bsCollapse = new bootstrap.Collapse(navbarCollapse, { toggle: false });
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (window.innerWidth < 992) {
          bsCollapse.hide();
        }
      });
    });
  }

  // ==========================================
  // 3. Scroll to Top Logic
  // ==========================================
  const handleScrollToTopButton = () => {
    if (window.scrollY > 300) {
      scrollToTopBtn.classList.add('show');
    } else {
      scrollToTopBtn.classList.remove('show');
    }
  };

  window.addEventListener('scroll', handleScrollToTopButton);
  handleScrollToTopButton();

  scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  // ==========================================
  // 4. Scroll Reveal Animations (Intersection Observer)
  // ==========================================
  const revealElements = document.querySelectorAll('.reveal');
  
  const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Once animated, we can unobserve if we want a one-way entrance
        observer.unobserve(entry.target);
      }
    });
  };

  const revealObserver = new IntersectionObserver(revealCallback, {
    root: null, // Viewport
    threshold: 0.15, // Trigger when 15% of the element is visible
    rootMargin: '0px 0px -50px 0px' // Offset triggers slightly for better visual entry
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // ==========================================
  // 5. Contact Form Validation and Submission
  // ==========================================
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const nameInput = document.getElementById('contactName');
      const emailInput = document.getElementById('contactEmail');
      const messageInput = document.getElementById('contactMessage');
      
      const nameError = document.getElementById('nameError');
      const emailError = document.getElementById('emailError');
      const messageError = document.getElementById('messageError');
      
      let isValid = true;
      
      // Reset validation states
      [nameInput, emailInput, messageInput].forEach(input => {
        input.classList.remove('is-invalid', 'is-valid');
      });
      [nameError, emailError, messageError].forEach(err => {
        err.style.display = 'none';
      });

      // Name Validation
      if (!nameInput.value.trim()) {
        nameInput.classList.add('is-invalid');
        nameError.style.display = 'block';
        isValid = false;
      } else {
        nameInput.classList.add('is-valid');
      }

      // Email Validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailInput.value.trim() || !emailRegex.test(emailInput.value.trim())) {
        emailInput.classList.add('is-invalid');
        emailError.style.display = 'block';
        isValid = false;
      } else {
        emailInput.classList.add('is-valid');
      }

      // Message Validation
      if (!messageInput.value.trim()) {
        messageInput.classList.add('is-invalid');
        messageError.style.display = 'block';
        isValid = false;
      } else {
        messageInput.classList.add('is-valid');
      }

      // If all fields are valid, simulate form submission and show success message
      if (isValid) {
        // Find the container col
        const formContainer = contactForm.parentElement;
        
        // Premium animation transition
        formContainer.style.opacity = '0';
        formContainer.style.transform = 'translateY(10px)';
        formContainer.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
        
        setTimeout(() => {
          formContainer.innerHTML = `
            <div class="contact-form text-center py-5 d-flex flex-column align-items-center justify-content-center h-100">
              <div class="skill-icon-wrapper mb-4" style="width: 80px; height: 80px; font-size: 2.5rem; background: var(--primary-gradient); color: #ffffff;">
                <i class="bi bi-check-lg animate-bounce"></i>
              </div>
              <h3 class="mb-3 text-gradient">Message Sent!</h3>
              <p class="text-secondary mb-4 px-3">
                Thank you for reaching out, <strong>${nameInput.value.trim()}</strong>. Your message has been sent successfully. I will get back to you at <strong>${emailInput.value.trim()}</strong> shortly.
              </p>
              <button class="btn-custom btn-gradient" onclick="location.reload()">
                <i class="bi bi-arrow-counterclockwise"></i>
                <span>Send Another Message</span>
              </button>
            </div>
          `;
          formContainer.style.opacity = '1';
          formContainer.style.transform = 'translateY(0)';
        }, 400);
      }
    });
  }
});
