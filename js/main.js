// main.js — interactions and polished animations
document.addEventListener('DOMContentLoaded', function(){
  // Device card parallax effect
  const card = document.querySelector('.device-card');
  const heroVisual = document.getElementById('hero-visual');
  heroVisual.addEventListener('mousemove', (e) => {
    const rect = heroVisual.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    const rotY = x * 12;
    const rotX = -y * 10;
    card.style.transform = `rotateY(${rotY}deg) rotateX(${rotX}deg) translateZ(0)`;
  });
  heroVisual.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });

  // Smooth scroll for navigation
  document.querySelectorAll('.main-nav a, .hero-cta a').forEach(a => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const id = a.getAttribute('href').slice(1);
      const el = document.getElementById(id);
      if(el) el.scrollIntoView({behavior:'smooth', block:'start'});
    });
  });

  // Mobile menu toggle
  const menuBtn = document.getElementById('menu-btn');
  const nav = document.querySelector('.main-nav');
  menuBtn.addEventListener('click', () => {
    if(getComputedStyle(nav).display === 'none'){
      nav.style.display = 'flex';
      nav.style.position = 'absolute';
      nav.style.top = '72px';
      nav.style.right = '24px';
      nav.style.background = 'rgba(6,6,10,0.9)';
      nav.style.flexDirection = 'column';
      nav.style.padding = '12px';
      nav.style.borderRadius = '12px';
    } else {
      nav.style.display = 'none';
    }
  });

  // Simple contact form handler (no backend) — show confirmation
  window.handleForm = function(e){
    e.preventDefault();
    const note = document.getElementById('form-note');
    note.textContent = 'Mensagem enviada! Em breve nossa equipe entrará em contato.';
    e.target.reset();
    setTimeout(()=> note.textContent = '', 5000);
  };

  // Tiny entrance animation
  requestAnimationFrame(()=> {
    document.body.style.opacity = '1';
  });
});
