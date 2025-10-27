// Set footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile nav toggle
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
if (toggle) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
}

// Smooth active link highlight on scroll
const sections = [...document.querySelectorAll('section[id]')];
const links = [...document.querySelectorAll('.nav-link')];

function setActiveLink() {
  const scrollPos = window.scrollY + 120; // header offset
  let currentId = sections[0].id;
  for (const sec of sections) {
    if (scrollPos >= sec.offsetTop) currentId = sec.id;
  }
  links.forEach(l => {
    l.classList.toggle('active', l.getAttribute('href') === `#${currentId}`);
  });
}
window.addEventListener('scroll', setActiveLink);
setActiveLink();

// Intersection Observer for reveal animations
const observer = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      observer.unobserve(entry.target);
    }
  }
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Contact form handler (demo)
function handleContact(e){
  e.preventDefault();
  const form = e.target;
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }
  showToast("✅ Message sent! (Demo — no backend)", 2800);
  form.reset();
}
window.handleContact = handleContact;

// CTA helper
function scrollToContact(){
  document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' });
}
window.scrollToContact = scrollToContact;

// Toast
const toast = document.getElementById('toast');
function showToast(msg, ms=2400){
  toast.textContent = msg;
  toast.className = 'showing';
  clearTimeout(showToast._t);
  showToast._t = setTimeout(()=> { toast.className=''; }, ms);
}

// Minimal styles for toast injected here to keep CSS tidy
const style = document.createElement('style');
style.textContent = `
  #toast{
    position: fixed; left: 50%; bottom: 28px; transform: translateX(-50%);
    background: #111827; color: #fff; padding: 10px 14px; border-radius: 12px;
    opacity: 0; pointer-events:none; transition: opacity .3s ease, transform .3s ease;
    box-shadow: 0 10px 30px rgba(0,0,0,.15); font-weight:600; z-index: 1000;
  }
  #toast.showing{ opacity: 1; transform: translateX(-50%) translateY(0); }
`;
document.head.appendChild(style);
