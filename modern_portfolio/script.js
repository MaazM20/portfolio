// Small helper utilities
document.getElementById('year').textContent = new Date().getFullYear();

// Simple typing effect for the headline subtext
const phrases = ['Full Stack Developer', 'UI Enthusiast', 'JavaScript & CSS'];
let idx = 0;
let char = 0;
let typingEl = document.getElementById('type');

function type() {
  let cur = phrases[idx];
  if (char <= cur.length) {
    typingEl.textContent = cur.slice(0, char) + (char % 2 === 0 ? '▌' : '');
    char++;
    setTimeout(type, 100);
  } else {
    setTimeout(() => {
      erase();
    }, 900);
  }
}
function erase() {
  let cur = phrases[idx];
  if (char > 0) {
    typingEl.textContent = cur.slice(0, char) + '▌';
    char--;
    setTimeout(erase, 40);
  } else {
    idx = (idx + 1) % phrases.length;
    setTimeout(type, 300);
  }
}
type();

// Reveal on scroll
const revealEls = document.querySelectorAll('.reveal');
function revealOnScroll() {
  const bottom = window.innerHeight * 0.85;
  revealEls.forEach(el=>{
    const top = el.getBoundingClientRect().top;
    if (top < bottom) {
      el.style.opacity = 1;
      el.style.transform = 'translateY(0)';
      el.classList.add('visible');
    }
  });
}
window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// Mark page as loaded for CSS entrance animations
window.addEventListener('load', () => {
  document.body.classList.add('loaded');
});

// Resume download (animated button)
document.getElementById('downloadResume').addEventListener('click', (e)=>{
  e.preventDefault();
  // create a simple resume PDF-like blob (text) for demo
  const resumeText = [
    'Maaz M - Full Stack Developer',
    'Email: maazmd524@gmail.com',
    '',
    'Skills:',
    '- HTML, CSS, JavaScript (ES6+)',
    '- React, Node.js',
    '- REST APIs, SQL/NoSQL',
    '- Java',
    '',
    'Projects:',
    '- Project One',
    '- Project Two'
  ].join('\n');

  const blob = new Blob([resumeText], {type: 'text/plain'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'Md_Maaz_Resume.txt';
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);

  // subtle click animation
  const btn = e.currentTarget;
  btn.style.transform = 'scale(0.96)';
  setTimeout(()=>{ btn.style.transform = ''; }, 180);
});

// contact form default behavior (mailto fallback)
function submitContact(e){
  // Using mailto by opening a new window with prefilled values.
  const f = e.target;
  const name = encodeURIComponent(f.name.value || '');
  const email = encodeURIComponent(f.email.value || '');
  const message = encodeURIComponent(f.message.value || '');
  const subject = encodeURIComponent('Portfolio contact from ' + (name || email));
  const body = encodeURIComponent('Name: ' + name + '\n\n' + message);
  window.location.href = 'mailto:maazmd524@gmail.com?subject='+subject+'&body='+body;
  return false;
}
