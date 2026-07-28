// ==========================
// Portfolio Animation
// ==========================

const sections = document.querySelectorAll("section");

function showSections() {
    sections.forEach((section) => {
        const sectionTop = section.getBoundingClientRect().top;
        const screenHeight = window.innerHeight;

        if (sectionTop < screenHeight - 100) {
            section.style.opacity = "1";
            section.style.transform = "translateY(0)";
        }
    });
}

// Initial Style
sections.forEach((section) => {
    section.style.opacity = "0";
    section.style.transform = "translateY(50px)";
    section.style.transition = "all 0.8s ease";
});

// Show Hero Immediately
document.querySelector(".hero").style.opacity = "1";
document.querySelector(".hero").style.transform = "translateY(0)";

// Scroll Animation
window.addEventListener("scroll", showSections);

// Run Once on Page Load
showSections();