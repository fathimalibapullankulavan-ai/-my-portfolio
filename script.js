// Reveal elements when scrolling

const style = document.createElement("style");

style.textContent = `
    .reveal {
        opacity: 0;
        transform: translateY(35px);
        transition: all 0.8s ease;
    }

    .reveal.active {
        opacity: 1;
        transform: translateY(0);
    }
`;

document.head.appendChild(style);


// Select sections and cards

const elements = document.querySelectorAll(
    ".section, .interest-card, .education-card, .about-content"
);

// Add reveal effect

elements.forEach(element => {
    element.classList.add("reveal");
});


// Detect scrolling

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("active");
        }

    });

}, {
    threshold: 0.15
});


// Observe all elements

elements.forEach(element => {
    observer.observe(element);
});


// Update footer year automatically

const footer = document.querySelector("footer p");

if (footer) {
    footer.innerHTML =
        `© ${new Date().getFullYear()} Fathima Liba | All Rights Reserved.`;
}
