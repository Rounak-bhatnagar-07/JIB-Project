// small interactive behaviors: dropdown toggles + mobile menu + form demo
document.addEventListener('DOMContentLoaded', function(){
  const toggles = document.querySelectorAll('.drop-toggle');
  toggles.forEach(btn=>{
    btn.addEventListener('click', e=>{
      const parent = btn.parentElement;
      const dd = parent.querySelector('.dropdown');
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      // close other dropdowns
      document.querySelectorAll('.dropdown').forEach(d => {
        if(d !== dd) d.style.display = 'none';
      });
      btn.setAttribute('aria-expanded', String(!expanded));
      dd.style.display = expanded ? 'none' : 'block';
    });
  });

  // close dropdowns when click outside
  document.addEventListener('click', (e)=>{
    if(!e.target.closest('.has-dropdown')){
      document.querySelectorAll('.dropdown').forEach(d => d.style.display = 'none');
      document.querySelectorAll('.drop-toggle').forEach(b => b.setAttribute('aria-expanded','false'));
    }
  });

  // mobile menu toggle
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mainNav = document.getElementById('mainNav');
  mobileBtn?.addEventListener('click', ()=>{
    mainNav.classList.toggle('expanded');
    // if closing, also close dropdowns
    if(!mainNav.classList.contains('expanded')){
      document.querySelectorAll('.dropdown').forEach(d => d.style.display = 'none');
    }
  });

  // simple contact form demo
  const form = document.getElementById('contactForm');
  const sent = document.getElementById('sentMsg');
  form?.addEventListener('submit', function(e){
    e.preventDefault();
    // simulate sending
    sent.hidden = false;
    setTimeout(()=> {
      sent.textContent = 'Message queued (demo).';
      form.reset();
    }, 600);
  });

  // year in footer
  document.getElementById('year').textContent = new Date().getFullYear();
});
