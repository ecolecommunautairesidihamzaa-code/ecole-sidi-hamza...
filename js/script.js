// Modern School Website JS

// Theme Toggle
const darkToggle = document.querySelector('.dark-toggle');
const body = document.body;
const currentTheme = localStorage.getItem('theme');
if (currentTheme === 'dark') { body.setAttribute('data-theme', 'dark'); }

darkToggle.addEventListener('click', () => {
  if (body.getAttribute('data-theme') === 'dark') {
    body.removeAttribute('data-theme'); localStorage.setItem('theme', 'light');
  } else {
    body.setAttribute('data-theme', 'dark'); localStorage.setItem('theme', 'dark');
  }
});

// Smooth Scroll & Active Nav
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    e.preventDefault(); document.querySelector(anchor.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
  });
});

window.addEventListener('scroll', () => {
  let current = '';
  document.querySelectorAll('section[id]').forEach(section => {
    const sectionTop = section.offsetTop;
    if (scrollY >= sectionTop - 200) { current = section.getAttribute('id'); }
  });
  document.querySelectorAll('nav a').forEach(a => {
    a.classList.remove('active');
    if (a.getAttribute('href') === `#${current}`) { a.classList.add('active'); }
  });
});

// Contact Form with EmailJS (TEMPLATE_ID still needed)
const contactForm = document.querySelector('.contact');
contactForm?.addEventListener('submit', (e) => {
  e.preventDefault();
emailjs.sendForm('service_8ztk73n', 'template_wkm2sfh', contactForm, 'HYQEsk9D9yTfbuUhw')
    .then(() => { 
      alert('تم إرسال الرسالة بنجاح!');
      contactForm.reset(); 
    }, (error) => { 
      alert('خطأ في الإرسال: ' + error.text); 
    });
});

// Photo Manager for Main Site
let photos = JSON.parse(localStorage.getItem('schoolPhotos')) || [];

function loadPhotosToSite() {
  const gallery = document.querySelector('#gallery .gallery');
  if (photos.length === 0) {
    gallery.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--text-light); padding: 2rem; font-size: 1.2rem;">لا توجد صور حالياً. استخدم لوحة الإدارة لإضافتها.</p>';
    return;
  }

  gallery.innerHTML = photos.slice(0, 12).map((photo, index) => `
    <img src="${photo.path}" alt="${photo.title || 'صورة مدرسية ' + (index+1)}" loading="lazy" data-title="${photo.title || 'صورة مدرسية'}">
  `).join('');

  // Gallery Lightbox
  document.querySelectorAll('#gallery .gallery img').forEach(img => {
    img.addEventListener('click', () => {
      const lightbox = document.createElement('div'); 
      lightbox.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.9);z-index:2000;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:2rem;';
      const imgCopy = img.cloneNode(); 
      imgCopy.style.maxWidth = '90%'; 
      imgCopy.style.maxHeight = '90%'; 
      imgCopy.style.borderRadius = '12px';
      const title = document.createElement('div');
      title.style.cssText = 'position:absolute;bottom:3rem;left:50%;transform:translateX(-50%);background:rgba(0,0,0,0.7);color:white;padding:1rem 2rem;border-radius:20px;font-family:Tajawal,sans-serif;text-align:center;max-width:80%;';
      title.textContent = img.dataset.title;
      lightbox.appendChild(imgCopy);
      lightbox.appendChild(title);
      document.body.appendChild(lightbox);
      lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) document.body.removeChild(lightbox);
      });
    });
  });
}

// Animate on Scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.transform = 'translateY(0)';
      entry.target.style.opacity = '1';
    }
  });
});

document.querySelectorAll('.card, .section').forEach(el => observer.observe(el));

