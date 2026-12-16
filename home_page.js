// Navigation

const navLinks = document.querySelectorAll(".nav-links a");
// OUR CULTURE & HERITAGE - SCROLL ANIMATION

document.addEventListener("DOMContentLoaded", () => {

    const cultureElements = document.querySelectorAll(
        ".culture-card, .culture-heading, .culture-hero, .culture-closing"
    );

    cultureElements.forEach(element => {
        element.style.opacity = "0";
        element.style.transform = "translateY(25px)";
        element.style.transition =
            "opacity 0.7s ease, transform 0.7s ease";
    });

    const cultureObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.style.opacity = "1";
                    entry.target.style.transform = "translateY(0)";

                    observer.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.12
        }
    );

    cultureElements.forEach(element => {
        cultureObserver.observe(element);
    });

});


/*==================================================
            SMOOTH SCROLL
==================================================*/

navLinks.forEach(link => {

    link.addEventListener("click", e => {

        const href = link.getAttribute("href");

        if (!href || !href.startsWith("#")) return;

        e.preventDefault();

        const section = document.querySelector(href);

        if (!section) return;

        section.scrollIntoView({

            behavior: "smooth",

            block: "start"

        });

    });

});


// AUTOMATIC FOOTER COPYRIGHT YEAR

const footerYear = document.getElementById("footer-year");

if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
}
