// ========================================
//  MOBILE HAMBURGER MENU
// ========================================
const hamburger = document.getElementById('hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});

// Close menu when a link is clicked (mobile)
document.querySelectorAll('.nav-menu ul li a').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active');
  });
});

// ========================================
//  ACTIVE LINK HIGHLIGHT ON SCROLL
// ========================================
const sections = document.querySelectorAll('.section');
const navLinks = document.querySelectorAll('.nav-menu ul li a');

window.addEventListener('scroll', () => {
  let current = 'home';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 150;
    if (window.scrollY >= sectionTop) {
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

// ========================================
//  CONTACT FORM SUBMIT (Demo)
// ========================================
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  alert('✅ Thank you! Your message has been sent. We will get back to you soon.');
  this.reset();
});

// ========================================
//  CONSOLE GREETING
// ========================================
console.log('🚀 ZB Web Solutions — We Code Your Success');
console.log('📞 WhatsApp: +92 309 7634430');
console.log('📧 Email: zahidbilal7634@gmail.com');