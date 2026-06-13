// LOADING & INITIALIZATION
window.addEventListener("load", () => {
  setTimeout(() => {
    const loader = document.getElementById("loading-screen");
    loader.style.opacity = "0";
    setTimeout(() => {
      loader.style.display = "none";
      activatePage("login-page");
    }, 500);
  }, 2000);
  
  startHeartsGenerator();
  initCountdown();
});

// PASSWORD CHECK
function checkPassword(){
  const pass = document.getElementById("password").value;
  const errorMsg = document.getElementById("error-message");
  
  if(pass === "230806"){
    errorMsg.innerText = "";
    nextPage("welcome-page");
  } else {
    errorMsg.innerText = "That's not the secret code 🤫 Try again!";
    const card = document.querySelector("#login-page .glass-card");
    card.style.animation = "shake 0.3s ease";
    setTimeout(() => card.style.animation = "", 300);
  }
}

// NAVIGATION WITH SMOOTH TRANSITIONS
function nextPage(id){
  const activePage = document.querySelector(".page.active");
  if(activePage) {
    activePage.style.opacity = "0";
    activePage.style.transform = "scale(0.95)";
    
    setTimeout(() => {
      activePage.classList.remove("active");
      activatePage(id);
    }, 300);
  } else {
    activatePage(id);
  }
}

function activatePage(id) {
  const targetPage = document.getElementById(id);
  targetPage.classList.add("active");
  
  setTimeout(() => {
    targetPage.style.opacity = "1";
    targetPage.style.transform = "scale(1)";
  }, 50);
  
  updateProgress(id);
}

// PROGRESS TRACKING
const pages = [
  "login-page",
  "welcome-page",
  "question1-page",
  "songs-page",
  "question2-page",
  "gifts-page",
  "question3-page",
  "letter-page",
  "video-page"
];

function updateProgress(activeId){
  const index = pages.indexOf(activeId);
  const percent = ((index) / (pages.length - 1)) * 100;
  document.getElementById("progress-bar").style.width = percent + "%";
}

// LETTER OPENER
function openLetter(){
  const letter = document.getElementById("letter-content");
  const openBtn = document.getElementById("open-letter-btn");
  const continueBtn = document.getElementById("letter-continue");
  
  letter.classList.add("open");
  openBtn.style.display = "none";
  
  setTimeout(() => {
    continueBtn.style.display = "inline-block";
  }, 800);
}

// ENDING & CONFETTI CELEBRATION
function showEnding(){
  document.getElementById("final-message").style.display = "block";
  document.getElementById("finish-btn").style.display = "none";
  
  let duration = 5 * 1000;
  let end = Date.now() + duration;

  (function frame() {
    confetti({
      particleCount: 3,
      angle: 60,
      spread: 55,
      origin: { x: 0 },
      colors: ['#ff9ebb', '#7ec8ff', '#ffffff']
    });
    confetti({
      particleCount: 3,
      angle: 120,
      spread: 55,
      origin: { x: 1 },
      colors: ['#ff9ebb', '#7ec8ff', '#ffffff']
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  }());
}

// DYNAMIC HEARTS GENERATOR
function startHeartsGenerator() {
  const container = document.querySelector(".hearts-container");
  const heartSymbols = ["❤️", "💖", "💝", "💕", "🌸"];
  
  setInterval(() => {
    if(document.hidden) return;
    
    let heart = document.createElement("div");
    heart.innerHTML = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
    heart.classList.add("heart");
    
    const size = Math.random() * 15 + 12;
    const left = Math.random() * 100;
    const duration = Math.random() * 3 + 4;
    const sway = (Math.random() * 40 - 20) + "vw";
    
    heart.style.fontSize = size + "px";
    heart.style.left = left + "vw";
    heart.style.animationDuration = duration + "s";
    heart.style.setProperty('--sway', sway);
    
    container.appendChild(heart);
    setTimeout(() => heart.remove(), duration * 1000);
  }, 400);
}

// AUTOMATIC BIRTHDAY COUNTDOWN
function initCountdown() {
  const counterEl = document.getElementById("birthday-counter");
  
  function updateCountdown() {
    const now = new Date();
    let currentYear = now.getFullYear();
    let birthdayTarget = new Date(`August 23, ${currentYear} 00:00:00`);
    
    if (now > birthdayTarget) {
      birthdayTarget = new Date(`August 23, ${currentYear + 1} 00:00:00`);
    }
    
    const diff = birthdayTarget - now;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    
    if(days === 0) {
      counterEl.innerHTML = "🎉 Today is the Big Day! Happy Birthday! 🎉";
    } else {
      counterEl.innerHTML = `${days} Days to go ✨`;
    }
  }
  
  updateCountdown();
  setInterval(updateCountdown, 60000);
}