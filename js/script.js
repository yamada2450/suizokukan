// =========================
// MENU
// =========================
const menuBtn = document.getElementById("menu-btn");
const nav = document.getElementById("nav");
menuBtn.addEventListener("click", function() {
   menuBtn.classList.toggle("active");
   nav.classList.toggle("active");
});

// メニューをクリックしたら閉じる
const navLinks = document.querySelectorAll(".nav-list a");
navLinks.forEach(function(link) {
   link.addEventListener("click", function() {
       menuBtn.classList.remove("active");
       nav.classList.remove("active");
   });
});

// =========================
// SCROLL ANIMATION
// =========================
const targets = document.querySelectorAll(".reveal");
function scrollAnimation() {
   targets.forEach(function(target) {
       const position = target.getBoundingClientRect().top;
       const windowHeight = window.innerHeight;
       if (position < windowHeight - 100) {
           target.classList.add("active");
       }
   });
}
window.addEventListener("scroll", scrollAnimation);
// 最初の表示時にも実行
scrollAnimation();

// =========================
// HEADER SCROLL
// =========================
const header = document.getElementById("header");
window.addEventListener("scroll", function() {
   if (window.scrollY > 100) {
       header.style.background = "rgba(4, 18, 27, 0.95)";
   } else {
       header.style.background = "rgba(4, 24, 36, 0.8)";
   }
});