const hiddenElements = document.querySelectorAll(`
.chapter,
.match-card,
.moment-content,
.player-content,
.arrival-content,
.hero-card,
.quote-content,
.final-content
`);

hiddenElements.forEach(el => {
    el.classList.add("hidden");
});

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

}, {
    threshold: 0.15
});

hiddenElements.forEach(el => {
    observer.observe(el);
});

const button = document.getElementById("backToTop");

button.style.opacity = "0";
button.style.pointerEvents = "none";

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        button.style.opacity = "1";
        button.style.pointerEvents = "auto";

    } else {

        button.style.opacity = "0";
        button.style.pointerEvents = "none";

    }

});

button.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});