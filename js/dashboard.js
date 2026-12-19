/* Hash-based portfolio views keep old links and browser history working. */
(function () {
    "use strict";
    const main = document.getElementById("dashboard-main");
    if (!main) return;
    const views = new Map(
        Array.from(main.querySelectorAll(":scope > section[id]"))
            .map(section => [section.id, section])
    );
    const navigation = document.getElementById("navigation");
    const menu = document.getElementById("menu-toggle");
    const navLinks = Array.from(navigation.querySelectorAll("a"));
    const projectRoutes = new Set(["projects", "mini-systems", "extra-work", "archive"]);
    const baseTitle = document.title;
    const titles = {
        all: "Full portfolio", home: "Overview", projects: "Projects", "mini-systems": "Mini systems",
        "extra-work": "Earlier work", archive: "Web applications", research: "Research",
        arsenal: "Skills", identity: "About", timeline: "Experience", contact: "Contact"
    };
    function closeMenu() {
        navigation.classList.remove("open");
        menu.setAttribute("aria-expanded", "false");
    }
    function currentView() {
        const hash = location.hash.slice(1);
        return hash === "all" || views.has(hash) ? hash : "home";
    }
    function showView(focusHeading = false) {
        const key = currentView();
        for (const [id, section] of views) section.hidden = key !== "all" && id !== key;
        for (const link of navLinks) {
            const active = link.hash === "#" + (projectRoutes.has(key) ? "projects" : key);
            link.classList.toggle("active", active);
            if (active) link.setAttribute("aria-current", "page");
            else link.removeAttribute("aria-current");
        }
        document.title = key === "home" ? baseTitle : titles[key] + " | Hussain Muntaha";
        closeMenu();
        if (focusHeading) {
            const heading = views.get(key === "all" ? "home" : key).querySelector("h1, h2");
            if (heading) {
                heading.setAttribute("tabindex", "-1");
                heading.focus({preventScroll: true});
            }
        }
        window.scrollTo({top: 0, behavior: "instant"});
    }
    document.body.classList.add("dashboard-ready");
    showView();
    window.addEventListener("hashchange", () => showView(true));
    menu.addEventListener("click", () => {
        const isOpen = navigation.classList.toggle("open");
        menu.setAttribute("aria-expanded", String(isOpen));
    });
    for (const link of navLinks) link.addEventListener("click", closeMenu);
    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && navigation.classList.contains("open")) {
            closeMenu();
            menu.focus();
        }
    });
    document.addEventListener("click", event => {
        if (!navigation.contains(event.target) && !menu.contains(event.target)) closeMenu();
    });
    window.matchMedia("(min-width: 761px)").addEventListener("change", closeMenu);

    const clock = document.getElementById("system-clock");
    if (clock) {
        const formatter = new Intl.DateTimeFormat("en-GB", {
            timeZone: "Asia/Kuala_Lumpur", hour: "2-digit",
            minute: "2-digit", second: "2-digit", hourCycle: "h23"
        });
        const updateClock = () => { clock.textContent = formatter.format(new Date()) + " MYT"; };
        updateClock();
        setInterval(updateClock, 1000);
    }
    const emblem = document.querySelector(".brand-emblem");
    if (emblem) {
        const clone = emblem.cloneNode(true);
        clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
        clone.style.color = "#c5a36a";
        const icon = document.createElement("link");
        icon.rel = "icon";
        icon.type = "image/svg+xml";
        icon.href = "data:image/svg+xml," + encodeURIComponent(clone.outerHTML);
        document.head.appendChild(icon);
    }
})();
