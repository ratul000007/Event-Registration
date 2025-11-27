document.addEventListener("DOMContentLoaded", () => {

  /* ===============================
     Navbar Scroll Shadow
  =============================== */
  const header = document.querySelector(".site-header");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 20) header.classList.add("scrolled");
    else header.classList.remove("scrolled");
  });

  /* ===============================
     Mobile Nav Toggle
  =============================== */
  const navToggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".nav");
  navToggle.addEventListener("click", () => {
    const expanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", !expanded);
    nav.style.display = expanded ? "none" : "flex";
  });

  /* ===============================
     Countdown Timer
  =============================== */
  const countdownElements = {
    days: document.getElementById("days"),
    hours: document.getElementById("hours"),
    minutes: document.getElementById("minutes"),
    seconds: document.getElementById("seconds")
  };
  const eventDate = new Date("2025-12-01T09:00:00");
  function updateCountdown() {
    const now = new Date();
    const diff = eventDate - now;
    if(diff <= 0){
      countdownElements.days.textContent = "00";
      countdownElements.hours.textContent = "00";
      countdownElements.minutes.textContent = "00";
      countdownElements.seconds.textContent = "00";
      clearInterval(countdownInterval);
      return;
    }
    const d = Math.floor(diff / (1000*60*60*24));
    const h = Math.floor((diff / (1000*60*60)) % 24);
    const m = Math.floor((diff / (1000*60)) % 60);
    const s = Math.floor((diff / 1000) % 60);
    countdownElements.days.textContent = d.toString().padStart(2,"0");
    countdownElements.hours.textContent = h.toString().padStart(2,"0");
    countdownElements.minutes.textContent = m.toString().padStart(2,"0");
    countdownElements.seconds.textContent = s.toString().padStart(2,"0");
  }
  const countdownInterval = setInterval(updateCountdown,1000);
  updateCountdown();

  /* ===============================
     Speakers Carousel
  =============================== */
  const track = document.getElementById("speaker-track");
  const prevBtn = document.querySelector(".carousel-btn.prev");
  const nextBtn = document.querySelector(".carousel-btn.next");
  const scrollStep = 240;
  nextBtn.addEventListener("click", () => track.scrollBy({left: scrollStep, behavior:"smooth"}));
  prevBtn.addEventListener("click", () => track.scrollBy({left: -scrollStep, behavior:"smooth"}));
  
  // Auto-scroll every 5 seconds
  setInterval(() => {
    if(track.scrollLeft + track.offsetWidth >= track.scrollWidth){
      track.scrollTo({left:0, behavior:"smooth"});
    } else {
      track.scrollBy({left: scrollStep, behavior:"smooth"});
    }
  }, 5000);

  // Tilt effect on hover
  const speakerCards = document.querySelectorAll(".speaker-card");
  speakerCards.forEach(card => {
    card.addEventListener("mousemove", e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width/2;
      const centerY = rect.height/2;
      const rotateX = ((y - centerY)/centerY)*10;
      const rotateY = ((x - centerX)/centerX)*-10;
      card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });
    card.addEventListener("mouseleave", () => card.style.transform = "rotateX(0deg) rotateY(0deg)");
  });

  /* ===============================
     Speaker Lightbox
  =============================== */
  speakerCards.forEach(card => {
    card.addEventListener("click", () => {
      const overlay = document.createElement("div");
      overlay.style.position = "fixed";
      overlay.style.top = 0;
      overlay.style.left = 0;
      overlay.style.width = "100vw";
      overlay.style.height = "100vh";
      overlay.style.background = "rgba(0,0,0,0.8)";
      overlay.style.display = "flex";
      overlay.style.alignItems = "center";
      overlay.style.justifyContent = "center";
      overlay.style.zIndex = 10000;

      const img = document.createElement("img");
      img.src = card.querySelector("img").src;
      img.alt = card.querySelector("h3").textContent;
      img.style.maxWidth = "90%";
      img.style.maxHeight = "80%";
      img.style.borderRadius = "12px";
      img.style.boxShadow = "0 8px 30px rgba(0,0,0,0.3)";
      overlay.appendChild(img);

      overlay.addEventListener("click", () => overlay.remove());
      document.body.appendChild(overlay);
    });
  });

  /* ===============================
     FAQ Accordion
  =============================== */
  const faqButtons = document.querySelectorAll(".accordion .q");
  faqButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const expanded = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", !expanded);
      const answer = btn.nextElementSibling;
      answer.hidden = expanded;
    });
  });

  /* ===============================
     Scroll Reveal Animations
  =============================== */
  const animElements = document.querySelectorAll("[data-animate]");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, {threshold:0.2});
  animElements.forEach(el => observer.observe(el));

  /* ===============================
     Scroll Spy (Active Nav Link)
  =============================== */
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav a[href^='#']");
  window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 80;
      if(scrollY >= sectionTop) current = section.getAttribute("id");
    });
    navLinks.forEach(link => {
      link.classList.remove("active");
      if(link.getAttribute("href") === "#" + current) link.classList.add("active");
    });
  });

  /* ===============================
     Form Submission Feedback + Confetti
  =============================== */
  const form = document.getElementById("reg-form");
  const feedback = document.getElementById("form-feedback");

  function confettiEffect() {
    for (let i=0;i<80;i++){
      const particle = document.createElement("div");
      particle.style.position = "fixed";
      particle.style.width = "6px";
      particle.style.height = "6px";
      particle.style.background = ["#6c63ff","#ff6584","#33d1ff"][Math.floor(Math.random()*3)];
      particle.style.top = "50%";
      particle.style.left = "50%";
      particle.style.borderRadius = "50%";
      particle.style.pointerEvents = "none";
      particle.style.opacity = Math.random();
      particle.style.transform = `translate(${Math.random()*400-200}px, ${Math.random()*400-200}px)`;
      particle.style.transition = "all 1s ease-out";
      document.body.appendChild(particle);
      setTimeout(()=>particle.remove(),1000);
    }
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    fetch(form.action, {method:"POST", body:formData, headers:{'Accept':'application/json'}})
      .then(res => {
        if(res.ok){
          feedback.textContent = "✅ Registration successful!";
          feedback.style.background = "rgba(72,187,120,0.15)";
          feedback.style.color = "green";
          feedback.hidden = false;
          form.reset();
          confettiEffect();
          setTimeout(()=>feedback.hidden=true,4000);
        } else throw new Error("Network error");
      })
      .catch(()=>{
        feedback.textContent = "❌ Registration failed. Try again.";
        feedback.style.background = "rgba(255,99,99,0.15)";
        feedback.style.color = "red";
        feedback.hidden = false;
        setTimeout(()=>feedback.hidden=true,4000);
      });
  });

    /* ===============================
     Dark Mode Toggle
  =============================== */
  const themeToggle = document.getElementById('theme-toggle');
  const root = document.documentElement;

  // Load saved theme
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) root.setAttribute('data-theme', savedTheme);

  // Update button icon
  function updateIcon() {
    const currentTheme = root.getAttribute('data-theme') || 'light';
    themeToggle.textContent = currentTheme === 'dark' ? '☀️' : '🌙';
  }
  updateIcon();

  // Toggle theme on click
  themeToggle.addEventListener('click', () => {
    const currentTheme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', currentTheme);
    localStorage.setItem('theme', currentTheme);
    updateIcon();
  });

});
