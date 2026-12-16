
/* ==========================================
   DISCOVER NIGERIA
   ABOUT PAGE — JAVASCRIPT
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    // ======================================
    // 1. IMAGE LOADING EFFECT
    // ======================================

    const images = document.querySelectorAll("img");

    images.forEach((image) => {

        image.loading = image.closest(".hero") ? "eager" : "lazy";

        image.addEventListener("load", () => {
            image.classList.add("image-loaded");
        });

        image.addEventListener("error", () => {
            image.classList.add("image-error");
            console.warn("An image could not be loaded:", image.src);
        });

        if (image.complete && image.naturalWidth > 0) {
            image.classList.add("image-loaded");
        }

    });


    // ======================================
    // 2. SCROLL REVEAL ANIMATION
    // ======================================

    const revealElements = document.querySelectorAll(`
        .section-heading,
        .introduction-grid,
        .fact-strip,
        .geography-content,
        .state-card,
        .culture-description,
        .tribe-information,
        .tribe-image,
        .food-card,
        .tourism-item,
        .festival-gallery article,
        .business-list article,
        .opportunity-gallery article,
        .popular-foods,
        .other-states,
        .landmark-list,
        .entrepreneurship-note
    `);

    revealElements.forEach((element) => {
        element.classList.add("reveal");
    });

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px"
        }
    );

    revealElements.forEach((element) => {
        revealObserver.observe(element);
    });


    // ======================================
    // 3. SMOOTH SECTION NAVIGATION
    // ======================================

    const internalLinks = document.querySelectorAll(
        'a[href^="#"]'
    );

    internalLinks.forEach((link) => {

        link.addEventListener("click", (event) => {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });


    // ======================================
    // 4. IMAGE GALLERY INTERACTION
    // ======================================

    const galleryImages = document.querySelectorAll(`
        .states-gallery img,
        .food-gallery img,
        .tourism-gallery img,
        .festival-gallery img,
        .opportunity-gallery img
    `);

    galleryImages.forEach((image) => {

        image.style.cursor = "zoom-in";

        image.addEventListener("click", () => {

            if (!image.src || image.naturalWidth === 0) return;

            openImageViewer(image);

        });

    });


    // ======================================
    // 5. IMAGE VIEWER
    // ======================================

    function openImageViewer(image) {

        const viewer = document.createElement("div");

        viewer.className = "image-viewer";

        viewer.setAttribute("role", "dialog");
        viewer.setAttribute("aria-modal", "true");
        viewer.setAttribute("aria-label", "Image preview");

        viewer.innerHTML = `
            <button
                class="viewer-close"
                type="button"
                aria-label="Close image preview"
            >&times;</button>

            <img
                src="${image.src}"
                alt="${escapeHTML(image.alt || "Nigerian culture and heritage")}"
            >

            <p class="viewer-caption">
                ${escapeHTML(image.alt || "Discover Nigeria")}
            </p>
        `;

        document.body.appendChild(viewer);
        document.body.style.overflow = "hidden";

        const closeButton = viewer.querySelector(".viewer-close");

        closeButton.focus();

        function closeViewer() {

            viewer.remove();
            document.body.style.overflow = "";

            image.focus?.();

            document.removeEventListener("keydown", handleKeyboard);

        }

        function handleKeyboard(event) {

            if (event.key === "Escape") {
                closeViewer();
            }

        }

        closeButton.addEventListener("click", closeViewer);

        viewer.addEventListener("click", (event) => {

            if (event.target === viewer) {
                closeViewer();
            }

        });

        document.addEventListener("keydown", handleKeyboard);

    }


    // ======================================
    // 6. HTML TEXT PROTECTION
    // ======================================

    function escapeHTML(value) {

        return String(value).replace(/[&<>"']/g, (character) => {

            const entities = {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            };

            return entities[character];

        });

    }


    // ======================================
    // 7. HEADER SCROLL EFFECT
    // ======================================

    const header = document.querySelector(".header");

    if (header) {

        window.addEventListener("scroll", () => {

            header.classList.toggle(
                "header-scrolled",
                window.scrollY > 50
            );

        }, { passive: true });

    }


    // ======================================
    // 8. FOOTER YEAR
    // ======================================

    const footerYear = document.querySelector(".footer-year");

    if (footerYear) {
        footerYear.textContent = new Date().getFullYear();
    }


    // ======================================
    // 9. ACCESSIBILITY
    // ======================================

    document.addEventListener("keydown", (event) => {

        if (event.key === "Tab") {
            document.body.classList.add("keyboard-navigation");
        }

    });

    document.addEventListener("mousedown", () => {
        document.body.classList.remove("keyboard-navigation");
    });


    console.log("Discover Nigeria About Page Loaded Successfully 🇳🇬");

});