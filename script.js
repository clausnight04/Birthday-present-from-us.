// ===== Cursor glow =====
const glow = document.querySelector(".cursor-glow");

if(glow){
document.addEventListener("mousemove", e => {
  glow.style.left = e.clientX + "px";
  glow.style.top = e.clientY + "px";
});
}

// ===== Nav toggle =====
const toggle = document.getElementById("nav-toggle");
const menu = document.getElementById("nav-menu");
toggle.addEventListener("click", () => menu.classList.toggle("show"));
document.querySelectorAll(".nav__link").forEach(link => {
  link.addEventListener("click", () => menu.classList.remove("show"));
});

// ===== Typewriter =====
const typeEl = document.getElementById("typewriter");
const text = "Seng Soumey";
let index = 0;
function typeWriter() {
  typeEl.textContent = "";
  index = 0;
  function typing() {
    if (index < text.length) {
      typeEl.textContent += text.charAt(index);
      index++;
      setTimeout(typing, 100);
    }
  }
  typing();
}
window.addEventListener("load", typeWriter);

// ===== PAGE NAVIGATION =====

const navLinks = document.querySelectorAll(".nav__link");
const pages = document.querySelectorAll(".page");

navLinks.forEach(link=>{
  link.addEventListener("click", e=>{
    e.preventDefault();

    const target = link.getAttribute("href");

    const currentPage = document.querySelector(".page.active");
    const nextPage = document.querySelector(target);

    if(!nextPage) return;

    currentPage.classList.add("fade-out");

    setTimeout(()=>{

      currentPage.classList.remove("active","fade-out");
      nextPage.classList.add("active");

      navLinks.forEach(l=>l.classList.remove("active"));
      link.classList.add("active");

      window.scrollTo({top:0,behavior:"smooth"});

    },300);

  });
});

// ===== Active Nav Highlight =====
function setActiveNav(hash) {
  document.querySelectorAll(".nav__link").forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === hash) {
      link.classList.add("active");
    }
  });
}

// ===== Scroll reveal =====
const reveals = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("active");
  });
});
reveals.forEach(el => observer.observe(el));

// ===== Ripple buttons =====
document.querySelectorAll(".ripple-btn").forEach(btn => {
  btn.addEventListener("click", e => {
    const circle = document.createElement("span");
    const size = Math.max(btn.clientWidth, btn.clientHeight);
    circle.style.width = circle.style.height = size + "px";
    circle.style.left = e.offsetX - size / 2 + "px";
    circle.style.top = e.offsetY - size / 2 + "px";
    circle.classList.add("ripple");
    btn.appendChild(circle);
    setTimeout(() => circle.remove(), 600);
  });
});

// ===== Sounds =====
const clickSound = new Audio("click.mp3");
const hoverSound = new Audio("hover.mp3");
clickSound.volume = 0.5;
hoverSound.volume = 0.25;

document.querySelectorAll("a,button").forEach(el => {
  el.addEventListener("click", () => { clickSound.currentTime = 0; clickSound.play(); });
  el.addEventListener("mouseenter", () => { hoverSound.currentTime = 0; hoverSound.play(); });
});

// ===== Background music =====
const bgMusic = new Audio("Warrior of the Mind.mp3");
bgMusic.loop = true;
bgMusic.volume = 0.18;
let musicPlaying = false;
const musicBtn = document.getElementById("music-toggle");

if (localStorage.getItem("musicPlaying") === "true") {
  bgMusic.play();
  musicBtn.textContent = "⏸️";
  musicPlaying = true;
}

musicBtn?.addEventListener("click", () => {
  if (!musicPlaying) {
    bgMusic.play();
    musicBtn.textContent = "⏸️";
  } else {
    bgMusic.pause();
    musicBtn.textContent = "🎵";
  }
  musicPlaying = !musicPlaying;
  localStorage.setItem("musicPlaying", musicPlaying);
});

// ===== EDIT SYSTEM =====
function enableEditor(sectionId, storageKey) {
  const section = document.getElementById(sectionId);
  if (!section) return;
  const content = section.querySelector(".writing");
  if (!content) return;

  const saved = localStorage.getItem(storageKey);
  if (saved) content.innerHTML = saved;

  if (section.querySelector(".edit-btn")) return;

  const editBtn = document.createElement("button");
  editBtn.textContent = "✏️ Edit";
  editBtn.className = "edit-btn";
  section.insertBefore(editBtn, content);

  let editing = false;

  editBtn.addEventListener("click", () => {
    editing = !editing;
    if (editing) {
      content.contentEditable = "true";
      content.focus();
      editBtn.textContent = "💾 Save";
    } else {
      content.contentEditable = "false";
      localStorage.setItem(storageKey, content.innerHTML);
      editBtn.textContent = "✏️ Edit";
    }
  });
}
enableEditor("about", "aboutContent");
enableEditor("blog", "blogContent");

// ===== ORIGINAL HEARTS =====
const colors = [
  "rgba(255,100,180,0.8)",
  "rgba(255,50,50,0.8)",
  "rgba(255,182,193,0.8)",
  "rgba(255,105,180,0.8)",
  "rgba(138,43,226,0.8)"
];

document.addEventListener("mousemove", e => {
  const heart = document.createElement("div");
  heart.className = "particle";

  const size = Math.random() * 14 + 6;
  heart.style.width = size + "px";
  heart.style.height = size + "px";

  const color = colors[Math.floor(Math.random() * colors.length)];
  heart.style.setProperty("--heart-color", color);

  heart.style.left = e.clientX + "px";
  heart.style.top = e.clientY + "px";

  const rotate = Math.random() * 360;
  heart.style.transform = `translate(-50%, -50%) rotate(${rotate}deg)`;

  const duration = Math.random() * 1 + 1;
  heart.style.animation = `floatParticle ${duration}s ease-out forwards`;

  const drift = (Math.random() - 0.5) * 30;
  heart.style.setProperty("--drift-x", drift + "px");

  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), duration * 1000);
});

// ===== Scroll to top button =====
const scrollBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    scrollBtn.classList.add("show");
  } else {
    scrollBtn.classList.remove("show");
  }

  const scrollTop = window.scrollY;
  const docHeight = document.body.scrollHeight - window.innerHeight;
  const scrollPercent = (scrollTop / docHeight) * 100;
  document.getElementById("progress-bar").style.width = scrollPercent + "%";
});

scrollBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ===== Image modal =====
const profileImg = document.querySelector(".home__img img");
const modal = document.getElementById("imgModal");
const modalImg = document.getElementById("modalImg");

profileImg.addEventListener("click", () => {
  modal.classList.add("show");
  modalImg.src = profileImg.src;
});
modal.addEventListener("click", () => modal.classList.remove("show"));

// ===== Dynamic page title =====
function updateTitle() {
  const hash = window.location.hash || "#home";
  if (hash === "#home") document.title = "Home | Seng Soumey";
  if (hash === "#about") document.title = "About | Seng Soumey";
  if (hash === "#blog") document.title = "Blog | Seng Soumey";
  if (hash === "#gallery") document.title = "Gallery | Seng Soumey";
}
updateTitle();

// ===== HOME ESSAY EDIT =====
function enableHomeEditor() {
  const editBtn = document.getElementById("homeEditBtn");
  const essay = document.querySelector(".home__essay");
  const storageKey = "homeEssayContent";

  const saved = localStorage.getItem(storageKey);
  if (saved) essay.innerHTML = saved;

  let editing = false;
  editBtn.addEventListener("click", () => {
    editing = !editing;
    if (editing) {
      essay.contentEditable = "true";
      essay.focus();
      editBtn.textContent = "💾 Save Essay";
    } else {
      essay.contentEditable = "false";
      localStorage.setItem(storageKey, essay.innerHTML);
      editBtn.textContent = "✏️ Edit Essay";
    }
  });
}
enableHomeEditor();

/* ===== PERSISTENT GALLERY SYSTEM ===== */

const imageUpload = document.getElementById("imageUpload");
const galleryGrid = document.getElementById("galleryGrid");

let galleryData = JSON.parse(localStorage.getItem("galleryData")) || [];

/* ===== RENDER GALLERY ===== */
function renderGallery() {
  if (!galleryGrid) return;

  galleryGrid.innerHTML = "";

  galleryData.forEach((item, index) => {
    const div = document.createElement("div");
    div.className = "gallery-item";
    div.style.position = "relative";

    div.innerHTML = `
      <img src="${item.src}">
      <button class="like-btn ${item.liked ? "liked" : ""}" data-index="${index}">
        ❤️ ${item.likes}
      </button>
      <button class="delete-btn" data-index="${index}">✕</button>
    `;

    galleryGrid.appendChild(div);
  });

  attachGalleryEvents();
  localStorage.setItem("galleryData", JSON.stringify(galleryData));
}

/* ===== UPLOAD IMAGES ===== */
if (imageUpload) {
  imageUpload.addEventListener("change", function () {
    [...this.files].forEach(file => {
      const reader = new FileReader();
      reader.onload = e => {
        galleryData.push({
          src: e.target.result,
          likes: 0,
          liked: false
        });
        renderGallery();
      };
      reader.readAsDataURL(file);
    });
    // reset input so same image can be added again if needed
    this.value = "";
  });
}

/* ===== LIKE & DELETE EVENTS ===== */
function attachGalleryEvents() {
  document.querySelectorAll(".like-btn").forEach(btn => {
    btn.onclick = () => {
      const i = btn.dataset.index;
      galleryData[i].liked = !galleryData[i].liked;
      galleryData[i].likes += galleryData[i].liked ? 1 : -1;
      renderGallery();
    };
  });

  document.querySelectorAll(".delete-btn").forEach(btn => {
    btn.onclick = () => {
      const i = btn.dataset.index;
      galleryData.splice(i, 1);
      renderGallery();
    };
  });
}

/* ===== INITIAL RENDER ===== */
renderGallery();

/* ===== CINEMATIC GALLERY VIEWER ===== */

window.addEventListener("load", () => {

  const modal = document.getElementById("slideshowModal");
  const slideImage = document.getElementById("slideImage");
  const closeBtn = document.getElementById("closeSlide");
  const nextBtn = document.getElementById("nextSlide");
  const prevBtn = document.getElementById("prevSlide");

  let images = [];
  let currentIndex = 0;

  function openViewer(index){
    images = Array.from(document.querySelectorAll(".gallery-grid img"));
    currentIndex = index;

    slideImage.src = images[currentIndex].src;
    modal.style.display = "flex";

    slideImage.style.transform = "scale(0.8)";
    slideImage.style.opacity = "0";

    setTimeout(()=>{
      slideImage.style.transform = "scale(1)";
      slideImage.style.opacity = "1";
    },50);
  }

  document.body.addEventListener("click", function(e){

    if(e.target.tagName === "IMG" && e.target.closest(".gallery-grid")){

      images = Array.from(document.querySelectorAll(".gallery-grid img"));
      const index = images.indexOf(e.target);

      openViewer(index);
    }

  });

  function showNext(){
    currentIndex++;
    if(currentIndex >= images.length){
      currentIndex = 0;
    }
    slideImage.src = images[currentIndex].src;
  }

  function showPrev(){
    currentIndex--;
    if(currentIndex < 0){
      currentIndex = images.length - 1;
    }
    slideImage.src = images[currentIndex].src;
  }

  nextBtn.addEventListener("click", showNext);
  prevBtn.addEventListener("click", showPrev);

  closeBtn.addEventListener("click", ()=>{
    modal.style.display = "none";
  });

  modal.addEventListener("click",(e)=>{
    if(e.target === modal){
      modal.style.display = "none";
    }
  });

  document.addEventListener("keydown",(e)=>{

    if(modal.style.display === "flex"){

      if(e.key === "ArrowRight") showNext();
      if(e.key === "ArrowLeft") showPrev();
      if(e.key === "Escape") modal.style.display = "none";

    }

  });

});

// PARTICLES

const particlesContainer = document.getElementById("particles");

if (particlesContainer) {

  for (let i = 0; i < 40; i++) {

    const particle = document.createElement("span");
    particle.classList.add("particle");

    const size = Math.random() * 4 + 2;
    particle.style.width = size + "px";
    particle.style.height = size + "px";

    particle.style.left = Math.random() * 100 + "%";

    particle.style.animationDuration = Math.random() * 10 + 10 + "s";
    particle.style.animationDelay = Math.random() * 5 + "s";

    particlesContainer.appendChild(particle);
  }

}

// ===== GOLD FLOATING PARTICLES =====

function createGoldParticle(){

  const particle = document.createElement("div");
  particle.className = "gold-particle";

  particle.style.left = Math.random() * window.innerWidth + "px";

  const size = Math.random() * 4 + 2;
  particle.style.width = size + "px";
  particle.style.height = size + "px";

  particle.style.animationDuration = (Math.random() * 6 + 4) + "s";

  document.body.appendChild(particle);

  setTimeout(()=>particle.remove(),10000);

}

setInterval(createGoldParticle,300);

// ===== SHOOTING STARS =====

function createStar(){

  const star = document.createElement("div");
  star.className = "shooting-star";

  star.style.left = Math.random()*window.innerWidth + "px";
  star.style.top = Math.random()*window.innerHeight/2 + "px";

  document.body.appendChild(star);

  setTimeout(()=>star.remove(),2000);

}

setInterval(createStar,5000);

// ===== PARALLAX EFFECT =====

window.addEventListener("scroll",()=>{

  const scroll = window.scrollY;

  document.querySelectorAll(".parallax").forEach(el=>{

    const speed = el.dataset.speed || 0.3;
    el.style.transform = `translateY(${scroll * speed}px)`;

  });

});

// ===== MOUSE LIGHT EFFECT =====

const light = document.createElement("div");
light.className = "mouse-light";

document.body.appendChild(light);

document.addEventListener("mousemove",(e)=>{

  light.style.left = e.clientX + "px";
  light.style.top = e.clientY + "px";

});


