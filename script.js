document.addEventListener('DOMContentLoaded', function() {
  // Form Submission (static: just shows a message)
  const form = document.getElementById('contactForm');
  const statusDiv = document.getElementById('form-status');
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    statusDiv.textContent = "Thank you! Your message has been sent.";
    form.reset();
  });

  // Navbar highlight on scroll
  const navLinks = document.querySelectorAll('.nav-links a');
  const sections = ['home', 'skills', 'about', 'projects', 'contact'].map(id => document.getElementById(id));

  window.addEventListener('scroll', function() {
    let current = '';
    for (let section of sections) {
      if (window.scrollY >= section.offsetTop - 120) {
        current = section.id;
      }
    }
    navLinks.forEach(l => l.classList.remove('active'));
    const active = Array.from(navLinks).find(l => l.getAttribute('href') === '#' + current);
    if (active) active.classList.add('active');
  });
});