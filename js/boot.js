
/* ==========================================
   PORTFOLIO — CINEMATIC INTRODUCTION
   ========================================== */

(function () {

    "use strict";

    const screen = document.getElementById("boot-screen");

    function activateWebsite() {

        document.body.classList.remove("boot-active");
        document.body.classList.add("site-ready");

    }

    if (!screen) {

        activateWebsite();
        return;

    }

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    let alreadyShown = false;

    try {

        alreadyShown =
            sessionStorage.getItem("portfolio_intro") === "true";

    } catch {}

    if (alreadyShown || reducedMotion) {

        screen.hidden = true;
        activateWebsite();
        return;

    }

    const content = screen.querySelector(".boot-content");

    const emblem = content.querySelector(".boot-emblem");

    const savedEmblem = emblem.cloneNode(true);

    content.replaceChildren(savedEmblem);

    const name = document.createElement("h1");
    name.className = "intro-name";
    name.textContent = "HUSSAIN MUNTAHA";

    const subtitle = document.createElement("p");
    subtitle.className = "intro-subtitle";
    subtitle.textContent = "INTELLIGENCE & ENGINEERING";

    const progress = document.createElement("div");
    progress.className = "intro-progress";

    const line = document.createElement("div");
    progress.appendChild(line);

    content.append(name, subtitle, progress);

    screen.hidden = false;

    document.body.classList.add("boot-active");

    let finished = false;

    function finishIntro() {

        if (finished) return;

        finished = true;

        screen.classList.add("boot-complete");

        activateWebsite();

        try {

            sessionStorage.setItem(
                "portfolio_intro",
                "true"
            );

        } catch {}

        setTimeout(() => {

            screen.hidden = true;

        }, 400);

    }

    setTimeout(finishIntro, 1200);

    screen.addEventListener("click", finishIntro);

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            finishIntro();

        }

    });

})();
