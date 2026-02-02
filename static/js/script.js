document.addEventListener('DOMContentLoaded', function(){
  const bgVideo = document.getElementById('bg-video');
  const startBtn = document.getElementById('startVideo');
  const audio = document.getElementById('ambientAudio');
  const audioToggle = document.getElementById('audioToggle');

  if(startBtn){
    startBtn.addEventListener('click', ()=>{
      try{ bgVideo.play(); }catch(e){ console.warn(e); }
      try{ audio.play(); audioToggle.textContent='🔊'; }catch(e){ console.warn(e); }
    });
  }

  if(audioToggle){
    audioToggle.addEventListener('click', ()=>{
      if(audio.paused){ audio.play(); audioToggle.textContent='🔊'; audioToggle.setAttribute('aria-pressed','true'); }
      else { audio.pause(); audioToggle.textContent='🔈'; audioToggle.setAttribute('aria-pressed','false'); }
    });
  }



  const whyCards = document.querySelectorAll('[data-anim]');
  const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{ if(entry.isIntersecting) entry.target.classList.add('visible'); });
  }, {threshold: 0.25});
  whyCards.forEach(c => observer.observe(c));

  const form = document.getElementById('contactForm');
  const response = document.getElementById('formResponse');
  if(form){
    form.addEventListener('submit', async (e)=>{
      e.preventDefault();
      response.textContent = '';
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const message = document.getElementById('message').value.trim();
      const nameRe = /^[A-Za-z\s]{2,}$/;
      const emailRe = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
      const phoneRe = /^\+?[0-9\s\-]{7,15}$/;
      if(!nameRe.test(name)){ response.style.color='#ff6666'; response.textContent='Invalid name'; return; }
      if(!emailRe.test(email)){ response.style.color='#ff6666'; response.textContent='Invalid email'; return; }
      if(!phoneRe.test(phone)){ response.style.color='#ff6666'; response.textContent='Invalid phone'; return; }
      if(message.length < 6){ response.style.color='#ff6666'; response.textContent='Message too short'; return; }
      const data = new FormData(form);
      try{
        const res = await fetch('/send_email',{method:'POST',body:data});
        const json = await res.json();
        if(res.ok && json.success){ response.style.color='#bfffbf'; response.textContent = json.message; form.reset(); }
        else { response.style.color='#ff9999'; response.textContent = json.message || 'Failed to send'; }
      }catch(err){ response.style.color='#ff9999'; response.textContent = 'Network error'; console.error(err); }
    });
  }
});
/* ================================
   SMOOTH SCROLLING (Navbar links)
================================ */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    const target = document.querySelector(targetId);

    if (target) {
      e.preventDefault();
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});


/* ================================
   CONTACT FORM AJAX SUBMIT
================================ */
const contactForm = document.getElementById("contactForm");
const responseBox = document.getElementById("formResponse");

if (contactForm) {
  contactForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    responseBox.innerText = "Sending...";
    responseBox.style.color = "#9fefff";

    const formData = new FormData(contactForm);

    try {
      const res = await fetch("/send_email", {
        method: "POST",
        body: formData
      });

      const data = await res.json();

      if (data.success) {
        responseBox.innerText = data.message;
        responseBox.style.color = "#7CFF7C";
        contactForm.reset();
      } else {
        responseBox.innerText = data.message || "Something went wrong";
        responseBox.style.color = "#FF7C7C";
      }

    } catch (err) {
      responseBox.innerText = "Server error. Try again later.";
      responseBox.style.color = "#FF7C7C";
    }
  });
}
function toggleDescription(clickedCard) {
  const allCards = document.querySelectorAll('.skill-card');

  allCards.forEach(card => {
    const desc = card.querySelector('.desc');

    if (card === clickedCard) {
      card.classList.toggle('active');
      console.log("hi");
      desc.style.maxHeight = card.classList.contains('active')
        ? desc.scrollHeight + 'px'
        : '0px';
    } else {
      console.log("bye");
      card.classList.remove('active');
      desc.style.maxHeight = '0px';
    }
  });
}
/* =========================================
   FIX CONTACT → SCROLL TO WHATSAPP SECTION
========================================= */
document.querySelectorAll('a[href="#contact"]').forEach(link => {
  link.addEventListener("click", function (e) {
    e.preventDefault();

    const target = document.querySelector(".whatsapp-contact");
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });
    }
  });
});
/* =========================================
   MOBILE NAVBAR TOGGLE
========================================= */
/* =========================================
   MOBILE NAVBAR – TOGGLE & AUTO CLOSE
========================================= */
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

if (navToggle && navLinks) {

  // Toggle menu on hamburger click
  navToggle.addEventListener("click", (e) => {
    e.stopPropagation(); // prevent document click
    navLinks.classList.toggle("open");
  });

  // Close menu when clicking a nav link
  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
    });
  });

  // Close menu when clicking outside
  document.addEventListener("click", (e) => {
    if (
      navLinks.classList.contains("open") &&
      !navLinks.contains(e.target) &&
      !navToggle.contains(e.target)
    ) {
      navLinks.classList.remove("open");
    }
  });
}

/* =========================================
   NAV LOGO → SCROLL TO TOP
========================================= */
const brandLogo = document.querySelector(".brand");

if (brandLogo) {
  brandLogo.style.cursor = "pointer";

  brandLogo.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}
