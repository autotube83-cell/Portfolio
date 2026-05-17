/* =============================================
   JEREMY IAN SALINAS — PORTFOLIO JAVASCRIPT
   script.js
   =============================================
   This file powers the interactive features:
   1. Typing animation (hero name)
   2. Sticky navbar style on scroll
   3. Mobile hamburger menu toggle
   4. Smooth scroll for nav links
   5. Scroll reveal animations
   6. Skill bar animations (progress bars)
   7. Contact form feedback
   ============================================= */


/* =============================================
   WAIT FOR THE PAGE TO FULLY LOAD
   All our code runs after the DOM is ready.
   ============================================= */
document.addEventListener('DOMContentLoaded', function () {

  // ---------- 1. TYPING ANIMATION ----------
  // This creates the effect of typing the name
  // letter by letter in the hero section.

  const nameElement = document.getElementById('typedName');  // where to put the text

  // ✏️ Change this to your full name!
  const fullName = 'Jeremy Ian Salinas';

  let charIndex = 0;       // which character we're on
  let isDeleting = false;  // are we typing or erasing?
  let pauseTimer = null;   // used to pause before erasing

  function typeEffect() {

    if (!isDeleting) {
      // --- TYPING: add one character at a time ---
      nameElement.textContent = fullName.slice(0, charIndex + 1);
      charIndex++;

      if (charIndex === fullName.length) {
        // Finished typing — pause 2.5 seconds before erasing
        // (You can remove the erasure by commenting out the
        // setTimeout block below if you want it to just stay typed)
        clearTimeout(pauseTimer);
        pauseTimer = setTimeout(function () {
          isDeleting = true;
          typeEffect();
        }, 2500);
        return; // stop here until the timeout fires
      }

    } else {
      // --- ERASING: remove one character at a time ---
      nameElement.textContent = fullName.slice(0, charIndex - 1);
      charIndex--;

      if (charIndex === 0) {
        // Finished erasing — start typing again
        isDeleting = false;
      }
    }

    // Speed: typing is 90ms per char, erasing is 50ms (faster)
    const speed = isDeleting ? 50 : 90;
    setTimeout(typeEffect, speed);
  }

  typeEffect(); // kick it off!


  // ---------- 2. STICKY NAVBAR STYLE ON SCROLL ----------
  // Adds a darker background + shadow when you scroll down.

  const navbar = document.getElementById('navbar');

  function handleNavScroll() {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');    // adds dark bg (see CSS)
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavScroll);
  handleNavScroll(); // run once on load in case page is already scrolled


  // ---------- 3. MOBILE HAMBURGER MENU ----------
  // Toggles the nav links open/closed on mobile.

  const navToggle = document.getElementById('navToggle');
  const navLinks  = document.getElementById('navLinks');

  navToggle.addEventListener('click', function () {
    // Toggle the 'open' class which shows/hides the links
    navLinks.classList.toggle('open');

    // Animate the three bars into an X shape
    const bars = navToggle.querySelectorAll('span');
    navLinks.classList.contains('open')
      ? animateHamburgerOpen(bars)
      : animateHamburgerClose(bars);
  });

  function animateHamburgerOpen(bars) {
    bars[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    bars[1].style.opacity   = '0';
    bars[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  }

  function animateHamburgerClose(bars) {
    bars[0].style.transform = '';
    bars[1].style.opacity   = '1';
    bars[2].style.transform = '';
  }

  // Close the mobile menu when a nav link is clicked
  const allNavLinks = document.querySelectorAll('.nav-link');
  allNavLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      navLinks.classList.remove('open');
      animateHamburgerClose(navToggle.querySelectorAll('span'));
    });
  });


  // ---------- 4. SMOOTH SCROLL FOR NAV LINKS ----------
  // Makes clicking a nav link gently scroll instead of jumping.
  // (This is mostly handled by CSS scroll-behavior: smooth,
  //  but we add an offset here to account for the fixed navbar height.)

  allNavLinks.forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault(); // stop the default jump

      const targetId = link.getAttribute('href'); // e.g. "#about"
      const target   = document.querySelector(targetId);

      if (target) {
        const navbarHeight = navbar.offsetHeight; // height of fixed navbar
        const targetTop    = target.getBoundingClientRect().top + window.scrollY;

        window.scrollTo({
          top:      targetTop - navbarHeight - 10, // 10px extra breathing room
          behavior: 'smooth'
        });
      }
    });
  });


  // ---------- 5. SCROLL REVEAL ANIMATIONS ----------
  // Elements with class .reveal fade in when they enter
  // the viewport as you scroll down.

  const revealElements = document.querySelectorAll('.reveal');

  // IntersectionObserver watches when elements come into view
  const revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible'); // triggers CSS transition
          revealObserver.unobserve(entry.target); // stop watching after revealed
        }
      });
    },
    {
      threshold: 0.12,    // trigger when 12% of the element is visible
      rootMargin: '0px 0px -40px 0px' // start slightly before it fully enters
    }
  );

  revealElements.forEach(function (el) {
    revealObserver.observe(el);
  });


  // ---------- 6. SKILL BAR ANIMATIONS ----------
  // Animates the progress bars in the Skills section
  // when they scroll into view.

  const skillBars = document.querySelectorAll('.skill-bar');

  const skillObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const bar   = entry.target;
          const level = bar.getAttribute('data-level'); // e.g. "80" means 80%

          // Animate width from 0 to the target percentage
          setTimeout(function () {
            bar.style.width = level + '%';
          }, 200); // slight delay for visual effect

          skillObserver.unobserve(bar); // animate only once
        }
      });
    },
    { threshold: 0.3 }
  );

  skillBars.forEach(function (bar) {
    skillObserver.observe(bar);
  });


  // ---------- 7. CONTACT FORM FEEDBACK ----------
  // Shows a success message when the form is submitted.
  // ⚠️ This is a FRONTEND-ONLY demo — no email is actually sent.
  //    To send real emails, connect a backend or use a service
  //    like Formspree (formspree.io) by changing the form action.

  const contactForm    = document.getElementById('contactForm');
  const formFeedback   = document.getElementById('formFeedback');

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault(); // prevent page refresh

      // Get field values
      const name    = document.getElementById('name').value.trim();
      const email   = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();

      // Basic validation
      if (!name || !email) {
        showFeedback('⚠️ Please fill in your name and email.', 'error');
        return;
      }

      // --- TO ACTUALLY SEND EMAILS ---
      // 1. Go to https://formspree.io and create a free account
      // 2. Create a form and copy your endpoint URL
      // 3. Replace the form action: contactForm.action = 'YOUR_FORMSPREE_URL'
      // 4. Then call contactForm.submit() below

      // For now, just show a success message:
      showFeedback('✅ Thank you, ' + name + '! I\'ll get back to you soon 😊', 'success');
      contactForm.reset(); // clear the form
    });
  }

  // Helper to show feedback message
  function showFeedback(message, type) {
    formFeedback.textContent  = message;
    formFeedback.className    = 'form-feedback ' + type; // adds success or error class

    // Auto-clear after 5 seconds
    setTimeout(function () {
      formFeedback.textContent = '';
      formFeedback.className   = 'form-feedback';
    }, 5000);
  }


  // ---------- BONUS: ACTIVE NAV LINK HIGHLIGHT ----------
  // Highlights the correct nav link based on which section
  // is currently visible on screen.

  const sections = document.querySelectorAll('section[id]');

  const sectionObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');

          // Remove active class from all nav links
          allNavLinks.forEach(function (link) {
            link.classList.remove('active');
          });

          // Add active class to matching link
          const activeLink = document.querySelector('.nav-link[href="#' + id + '"]');
          if (activeLink) {
            activeLink.classList.add('active');
          }
        }
      });
    },
    {
      threshold: 0.4 // highlight link when 40% of section is visible
    }
  );

  sections.forEach(function (section) {
    sectionObserver.observe(section);
  });


}); // end DOMContentLoaded
