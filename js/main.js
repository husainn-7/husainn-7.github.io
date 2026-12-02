
/* ==========================================
   PORTFOLIO — MAIN INTERFACE CONTROLLER
   ========================================== */

(function () {

    "use strict";

    /* MOBILE NAVIGATION */

    const menuToggle =
        document.getElementById("menu-toggle");

    const navigation =
        document.getElementById("navigation");

    function closeMenu() {

        navigation?.classList.remove("open");

        menuToggle?.setAttribute(
            "aria-expanded", "false"
        );

    }

    menuToggle?.addEventListener("click", () => {

        const isOpen =
            navigation.classList.toggle("open");

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

    });

    const navigationLinks =
        document.querySelectorAll(".navigation a");

    navigationLinks.forEach(link => {

        link.addEventListener("click", closeMenu);

    });

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            closeMenu();

        }

    });

    document.addEventListener("click", event => {

        if (
            navigation &&
            menuToggle &&
            !navigation.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {

            closeMenu();

        }

    });

    window.addEventListener("resize", () => {

        if (window.innerWidth > 760) {

            closeMenu();

        }

    });


    /* KUALA LUMPUR CLOCK */

    const clock =
        document.getElementById("system-clock");

    const formatter = new Intl.DateTimeFormat("en-GB", {

        timeZone: "Asia/Kuala_Lumpur",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hourCycle: "h23"

    });

    function updateClock() {

        if (!clock) return;

        clock.textContent =
            formatter.format(new Date()) + " MYT";

    }

    updateClock();

    if (clock) {

        setInterval(updateClock, 1000);

    }


    /* SCROLL PROGRESS */

    const progress =
        document.getElementById("scroll-progress");

    function updateProgress() {

        const height =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const percentage = height > 0
            ? window.scrollY / height * 100
            : 0;

        if (progress) {

            progress.style.width =
                Math.max(0, Math.min(100, percentage)) + "%";

        }

    }


    /* ACTIVE NAVIGATION */

    const sections = [...navigationLinks]
        .map(link => {

            return document.querySelector(
                link.getAttribute("href")
            );

        })
        .filter(Boolean);

    function updateNavigation() {

        let current = "home";

        for (const section of sections) {

            if (
                section.getBoundingClientRect().top <=
                window.innerHeight * 0.35
            ) {

                current = section.id;

            }

        }

        const atBottom =
            window.scrollY + window.innerHeight >=
            document.documentElement.scrollHeight - 20;

        if (atBottom && window.scrollY > 0) {

            current = "contact";

        }

        navigationLinks.forEach(link => {

            const active =
                link.getAttribute("href") ===
                "#" + current;

            link.classList.toggle("active", active);

            if (active) {

                link.setAttribute(
                    "aria-current", "location"
                );

            } else {

                link.removeAttribute("aria-current");

            }

        });

    }

    let scheduled = false;

    function handleScroll() {

        if (scheduled) return;

        scheduled = true;

        requestAnimationFrame(() => {

            updateProgress();
            updateNavigation();

            scheduled = false;

        });

    }

    window.addEventListener(
        "scroll",
        handleScroll,
        { passive: true }
    );

    window.addEventListener(
        "resize",
        handleScroll
    );

    updateProgress();
    updateNavigation();


    /* SECTION REVEAL ANIMATIONS */

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (
        !reducedMotion &&
        "IntersectionObserver" in window
    ) {

        const observer = new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add(
                            "visible"
                        );

                        observer.unobserve(
                            entry.target
                        );

                    }

                });

            },

            {
                threshold: 0.08
            }

        );

        document.querySelectorAll(".reveal")
            .forEach(element => {

                element.classList.add(
                    "reveal-pending"
                );

                observer.observe(element);

            });

    }


    /* CINEMATIC HERO EMBLEM */

    const heroBackground =
        document.querySelector(".hero-background");

    const originalEmblem =
        document.querySelector(".brand-emblem");

    if (heroBackground && originalEmblem) {

        const emblem =
            originalEmblem.cloneNode(true);

        emblem.setAttribute(
            "class",
            "hero-emblem"
        );

        emblem.setAttribute(
            "aria-hidden",
            "true"
        );

        emblem.setAttribute(
            "focusable",
            "false"
        );

        heroBackground.appendChild(emblem);

    }


    /* PROFESSIONAL BROWSER FAVICON */

    if (originalEmblem) {

        const favicon =
            document.createElement("link");

        favicon.rel = "icon";
        favicon.type = "image/svg+xml";

        const path =
            originalEmblem.querySelector("path")
                ?.getAttribute("d");

        if (path) {

            const svg = `
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 320 160">

                    <rect
                        width="320"
                        height="160"
                        rx="12"
                        fill="#080808"/>

                    <path
                        d="${path}"
                        transform="translate(0 15)"
                        fill="#bcbcbc"/>

                </svg>
            `;

            favicon.href =
                "data:image/svg+xml," +
                encodeURIComponent(svg);

            document.head.appendChild(favicon);

        }

    }

})();
