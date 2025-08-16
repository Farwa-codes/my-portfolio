// Page Load Animation
window.addEventListener("load", () => {
    document.body.style.opacity = "1";
    document.body.style.transition = "opacity 1s ease-in";
});

// Scroll Animation
const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
    sections.forEach(sec => {
        const rect = sec.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
            sec.style.opacity = "1";
            sec.style.transform = "translateY(0)";
            sec.style.transition = "all 0.8s ease";
        }
    });
});

// Button Click Animation (Example)
document.addEventListener("click", (e) => {
    if (e.target.tagName === "BUTTON") {
        e.target.style.transform = "scale(0.95)";
        setTimeout(() => {
            e.target.style.transform = "scale(1)";
        }, 150);
    }
});
