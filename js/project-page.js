
/* ==========================================
   PORTFOLIO — DEDICATED PROJECT SHOWCASE
   ========================================== */

(function () {

    "use strict";

    const container =
        document.getElementById("project-page-content");

    if (!container) return;

    const projects =
        window.PORTFOLIO_PROJECTS || [];

    const params =
        new URLSearchParams(window.location.search);

    const projectId =
        params.get("id");

    const project =
        projects.find(item => item.id === (projectId === 'kashmir' ? 'soul' : projectId));


    if (!project) {

        container.innerHTML = `

            <section class="container project-loading">

                <h1>Project unavailable.</h1>

                <p>
                    The requested project could not be found.
                </p>

                <a
                    href="index.html#projects"
                    class="button button-primary">

                    RETURN TO PORTFOLIO

                </a>

            </section>

        `;

        return;

    }


    document.title =
        project.name + " | Hussain Muntaha";

    document.querySelector(
        'meta[name="description"]'
    )?.setAttribute(
        "content",
        project.description
    );


    function imagePath(filename) {

        return "assets/screenshots/" +
            project.id + "/" + filename;

    }


    function formatTitle(filename) {

        if (project.id === "aegis") {

            filename = filename
                .split("/")
                .pop()
                .replace(/^\d+_/, "");

        }



        return filename
            .replace(/\.[^.]+$/, "")
            .replace(/[-_]/g, " ")
            .replace(/\b\w/g, char => char.toUpperCase());

    }


    const architecture = {

    atlas: [
        "Research Interface",
        "Agent Workflows",
        "Information Retrieval",
        "Evidence Inspection"
    ],

    sentinel: [
        "Security Inputs",
        "Analysis Engines",
        "Machine Learning",
        "Analytical Reports"
    ],

    oracle: [
        "Dataset Ingestion",
        "Feature Engineering",
        "Machine Learning",
        "Forecasting and Explainability",
        "Model Registry"
    ],

    argus: [
        "Visual Inputs",
        "YOLO Detection",
        "Tracking and CLIP Analysis",
        "Spatial Intelligence",
        "Reports and Storage"
    ],

    vigilante: [
        "Simulation Environment",
        "Autonomous Agents",
        "Pathfinding and Replanning",
        "Monte Carlo and Q-Learning",
        "Analytical Dashboard"
    ],

    "mylaw-rag": [
        "Legal Document Processing",
        "Embeddings and FAISS Retrieval",
        "Cross-Encoder Reranking",
        "Offline Answer Generation",
        "Citation and Retrieval Evaluation"
    ],

    "mylaw-serve": [
        "FastAPI Request",
        "Embedding and Semantic Search",
        "PyTorch and ONNX Inference",
        "CPU and GPU Execution",
        "Performance Benchmarking"
    ]

};


architecture.cortex = [

    "Character-Level Tokenization",

    "Token and Positional Embeddings",

    "Causal Multi-Head Self-Attention",

    "Transformer Decoder Blocks",

    "Next-Character Prediction"

];




    architecture.aegis = [

        "R Data Engineering",

        "Matched Cohort Construction",

        "Chronological Preprocessing",

        "Comparative Machine Learning",

        "Feature Ablation & Explainability",

        "Uncertainty & Holdout Evaluation",

        "Inference Engine & Dashboard"

    ];

    architecture.soul = [
        "Multilingual Search Interface",
        "FastAPI Request Processing",
        "SQLite FTS5 Candidate Retrieval",
        "Qwen3 Embeddings and Semantic Reranking",
        "Arabic and English Source Correspondence",
        "Source Evidence and Grading Attribution"
    ];

    const workflow =
        architecture[project.id] || [];


    const otherProjects =
        projects.filter(item => item.id !== project.id);




    function renderGalleryImages(images) {

        return `

            <div class="showcase-gallery">

                ${images.map(filename => `

                    <figure>

                        <a
                            href="${imagePath(filename)}"
                            target="_blank"
                            rel="noopener noreferrer">

                            <img
                                src="${imagePath(filename)}"
                                alt="${project.name} - ${formatTitle(filename)}"
                                loading="lazy"
                                decoding="async">

                        </a>

                        <figcaption>
                            ${formatTitle(filename)}
                        </figcaption>

                    </figure>

                `).join("")}

            </div>

        `;

    }


    function renderProjectGallery() {

        if (!project.galleryGroups) {

            return renderGalleryImages(
                project.screenshots
            );

        }

        return project.galleryGroups

            .filter(group => group.images.length > 0)

            .map(group => `

                <div style="margin-bottom: 42px;">

                    <h3 style="margin-bottom: 10px;">
                        ${group.title}
                    </h3>

                    <p class="section-description"
                       style="margin-bottom: 20px;">

                        ${group.description}

                    </p>

                    ${renderGalleryImages(group.images)}

                </div>

            `).join("");

    }


    container.innerHTML = `

        <section class="showcase-hero container">

            <div class="showcase-introduction">

                <p class="section-index">
                    PROJECT / ${project.code}
                </p>

                <p class="showcase-category">
                    ${project.category}
                </p>

                <h1>${project.name}</h1>

                <div class="hero-divider"></div>

                <p class="showcase-description">

                    ${project.description}

                </p>

                <div class="skill-tags">

                    ${project.tags.map(tag => `
                        <span>${tag}</span>
                    `).join("")}

                </div>

                <div class="hero-actions">

                    <a
                        href="${project.repository}"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="button button-primary">

                        VIEW SOURCE CODE &#8599;

                    </a>

                    <a
                        href="#gallery"
                        class="button button-secondary">

                        ${project.mini ? "TECHNICAL GALLERY" : "APPLICATION GALLERY"}

                    </a>

                </div>

            </div>

            <div class="showcase-preview">

                <div class="preview-toolbar">

                    <span>${project.name}</span>

                    <span>${project.mini ? "TECHNICAL PREVIEW" : "APPLICATION PREVIEW"}</span>

                </div>

                <img
                    src="${imagePath(project.cover)}"
                    alt="${project.name} dashboard">

            </div>

        </section>


        <section class="container showcase-metrics">

            ${project.metrics.map(metric => `

                <article class="showcase-metric">

                    <strong>${metric.value}</strong>

                    <span>${metric.label}</span>

                </article>

            `).join("")}

        </section>


        <section class="container section">

            <div class="section-heading">

                <p class="section-index">
                    01 / OVERVIEW
                </p>

                <h2>About the System<span>.</span></h2>

                <div class="section-line"></div>

            </div>

            <p class="showcase-paragraph">

                ${project.overview}

            </p>

        </section>


        <section class="container section">

            <div class="section-heading">

                <p class="section-index">
                    02 / CAPABILITIES
                </p>

                <h2>Core Features<span>.</span></h2>

                <div class="section-line"></div>

            </div>

            <div class="feature-grid">

                ${project.features.map((feature, index) => `

                    <article class="feature-card">

                        <span>

                            ${String(index + 1).padStart(2, "0")}

                        </span>

                        <h3>${feature}</h3>

                    </article>

                `).join("")}

            </div>

        </section>


        <section class="container section">

            <div class="section-heading">

                <p class="section-index">
                    03 / SYSTEM WORKFLOW
                </p>

                <h2>Architecture Overview<span>.</span></h2>

                <p class="section-description">

                    A simplified conceptual view of
                    the major system components.

                </p>

                <div class="section-line"></div>

            </div>

            <div class="architecture-flow">

                ${workflow.map((stage, index) => `

                    <div class="architecture-node">

                        <span>

                            STAGE ${String(index + 1).padStart(2, "0")}

                        </span>

                        <strong>${stage}</strong>

                    </div>

                    ${index < workflow.length - 1
                        ? '<span class="architecture-arrow">&#8594;</span>'
                        : ""}

                `).join("")}

            </div>

        </section>


        <section id="gallery"
                 class="container section">

            <div class="section-heading">

                <p class="section-index">
                    04 / APPLICATION SHOWCASE
                </p>

                <h2>Inside the System<span>.</span></h2>

                <p class="section-description">

                    ${project.mini
    ? "Architecture diagrams and experimental results."
    : "Actual application screenshots."}
                    Select an image to view it in full size.

                </p>

                <div class="section-line"></div>

            </div>

            ${renderProjectGallery()}

        </section>


        <section class="container section">

            <div class="section-heading">

                <p class="section-index">
                    05 / TECHNICAL SCOPE
                </p>

                <h2>Research & Limitations<span>.</span></h2>

                <div class="section-line"></div>

            </div>

            <div class="limitations-panel">

                <p>${project.limitation}</p>

            </div>

        </section>


        <section class="container section">

            <div class="repository-panel">

                <p class="section-index">
                    SOURCE CODE & DOCUMENTATION
                </p>

                <h2>Explore the Repository.</h2>

                <p>

                    Access the implementation,
                    technical documentation and
                    available setup instructions
                    on GitHub.

                </p>

                <a
                    href="${project.repository}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="button button-primary">

                    OPEN GITHUB REPOSITORY &#8599;

                </a>

            </div>

        </section>


        <section class="container section">

            <div class="section-heading">

                <p class="section-index">
                    MORE ENGINEERING PROJECTS
                </p>

                <h2>Related Work<span>.</span></h2>

                <div class="section-line"></div>

            </div>

            <div class="related-projects">

                ${otherProjects.map(item => `

                    <a
                        href="project.html?id=${item.id}"
                        class="related-project">

                        <img

                            src="assets/screenshots/${item.id}/${item.cover}"

                            alt="${item.name} preview"

                            loading="lazy">

                        <div>

                            <span>${item.category}</span>

                            <h3>${item.name}</h3>

                            <span>EXPLORE PROJECT &#8594;</span>

                        </div>

                    </a>

                `).join("")}

            </div>

        </section>

    `;


    /* Remove broken gallery images gracefully */

    container.querySelectorAll("img")
        .forEach(image => {

            image.addEventListener("error", () => {

                const figure = image.closest("figure");

                if (figure) {

                    figure.hidden = true;

                } else {

                    image.hidden = true;

                }

            }, { once: true });

        });

})();
