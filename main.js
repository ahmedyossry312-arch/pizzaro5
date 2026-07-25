
// تحديد العناصر
const mobileMenu = document.getElementById("mobile-menu");
const navLinks = document.querySelector(".nav-links");

// القائمة
mobileMenu.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// ================= Slider =================

const track = document.querySelector(".slider-track");
const cards = document.querySelectorAll(".dish-card");
const next = document.querySelector(".right");
const prev = document.querySelector(".left");

let currentSlide = 0;

function getCardsPerView() {
    if (window.innerWidth <= 768) return 1;
    if (window.innerWidth <= 992) return 2;
    return 3;
}

function updateSlider() {
    const cardWidth = cards[0].offsetWidth;
    track.style.transform = `translateX(-${currentSlide * cardWidth}px)`;
}

next.addEventListener("click", () => {
    const maxSlide = cards.length - getCardsPerView();

    if (currentSlide < maxSlide) {
        currentSlide++;
        updateSlider();
    }
});

prev.addEventListener("click", () => {
    if (currentSlide > 0) {
        currentSlide--;
        updateSlider();
    }
});

window.addEventListener("resize", updateSlider);

updateSlider();