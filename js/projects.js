
/* ==========================================
   PORTFOLIO — ENGINEERING PROJECT ARCHIVE
   Version 2.0
   ========================================== */

(function () {

    "use strict";

    const projects = [

        /* ================= ATLAS AI ================= */

        {
            id: "atlas",
            code: "001",
            name: "ATLAS AI",
            category: "Research Intelligence",
            filters: ["ai"],

            description:
                "An AI research platform combining agent-based workflows, information retrieval and evidence-oriented analysis.",

            overview:
                "Atlas explores how intelligent agents can organize research workflows, retrieve relevant information and present supporting evidence through an integrated application interface.",

            cover: "dashboard.png",

            tags: [
                "Python",
                "AI Agents",
                "Retrieval",
                "Research"
            ],

            highlight: "Agent-based research workflows",

            features: [
                "Integrated research dashboard",
                "Agent-based research workflows",
                "Information retrieval interface",
                "Evidence inspection",
                "Research result visualization"
            ],

            metrics: [
                {
                    value: "05",
                    label: "Documented interface previews"
                }
            ],

            screenshots: [
                "dashboard.png",
                "agents.png",
                "research.png",
                "retrieval.png",
                "evidence.png"
            ],

            limitation:
                "Research outputs and retrieved evidence require independent verification.",

            repository:
                "https://github.com/husainn-7/atlas-ai"
        },


        /* ================= SENTINEL AI ================= */

        {
            id: "sentinel",
            code: "002",
            name: "SENTINEL AI",
            category: "Cybersecurity Intelligence",
            filters: ["ai", "security"],

            description:
                "A cybersecurity intelligence platform combining phishing analysis, security log inspection, machine learning anomaly detection and local AI assistance.",

            overview:
                "Sentinel combines deterministic cybersecurity analysis with machine learning and local language-model assistance to identify potentially suspicious activity and provide structured analytical findings.",

            cover: "overview.png",

            tags: [
                "Python",
                "Machine Learning",
                "Cybersecurity",
                "Ollama"
            ],

            highlight: "Hybrid threat analysis",

            features: [
                "Phishing message and URL analysis",
                "Security log inspection",
                "Authentication anomaly analysis",
                "Brute-force pattern detection",
                "Machine learning anomaly detection",
                "Local AI analytical assistance",
                "Historical analysis interface"
            ],

            metrics: [
                {
                    value: "ML",
                    label: "Anomaly detection"
                },
                {
                    value: "Local",
                    label: "AI assistance"
                }
            ],

            screenshots: [
                "overview.png",
                "phishing-analysis.png",
                "security-logs.png",
                "ml-anomalies.png",
                "ai-assistant.png",
                "history.png",
                "settings.png"
            ],

            limitation:
                "Security findings represent analytical indicators and require human verification. The system is not a substitute for a validated enterprise security platform.",

            repository:
                "https://github.com/husainn-7/sentinel-ai"
        },


        /* ================= ORACLE AI ================= */

        {
            id: "oracle",
            code: "003",
            name: "ORACLE AI",
            category: "Predictive Intelligence",
            filters: ["ai"],

            description:
                "A machine learning and forecasting platform integrating predictive modelling, anomaly intelligence, explainability and persistent experiment management.",

            overview:
                "Oracle is an end-to-end predictive intelligence platform with nine integrated analytical workspaces. It supports chronological time-series evaluation, recursive forecasting, anomaly detection, model interpretation and persistent model management.",

            cover: "command-centre.png",

            tags: [
                "Python",
                "FastAPI",
                "React",
                "TypeScript",
                "Scikit-learn",
                "SQLite"
            ],

            highlight: "0.9902 held-out one-step R²",

            features: [
                "Nine integrated analytical workspaces",
                "Time-series feature engineering",
                "Recursive forecasting up to 168 hours",
                "Chronological model evaluation",
                "Prediction interval calibration",
                "Isolation Forest and statistical anomaly detection",
                "Global and individual prediction explainability",
                "Persistent model registry",
                "Real-world electricity demand evaluation"
            ],

            metrics: [
                {
                    value: "0.9902",
                    label: "Held-out one-step R²"
                },
                {
                    value: "60.51%",
                    label: "One-step MAE reduction vs persistence"
                },
                {
                    value: "0.9312",
                    label: "Recursive 24-hour R²"
                },
                {
                    value: "458",
                    label: "Automated tests passed"
                },
                {
                    value: "8,760",
                    label: "Raw hourly electricity observations"
                },
                {
                    value: "41.86%",
                    label: "24-hour MAE reduction vs weekly baseline"
                }
            ],

            screenshots: [
                "command-centre.png",
                "model-laboratory-results.png",
                "forecasting-studio.png",
                "anomaly-detection-scores.png",
                "prediction-attribution.png",
                "data-intelligence.png",
                "model-registry.png",
                "explainability.png",
                "feature-importance.png",
                "model-laboratory.png",
                "model-registry-details.png",
                "anomaly-intelligence.png",
                "diagnostics.png",
                "diagnostics-services.png",
                "configuration.png",
                "configuration-scope.png"
            ],

            limitation:
                "Real-world evaluation covers German electricity demand for 2019. Empirical prediction interval coverage was 81.84%, below the nominal 95% target. Results do not establish generalization across countries or datasets.",

            repository:
                "https://github.com/husainn-7/oracle-ai"
        },


        /* ================= ARGUS AI ================= */

        {
            id: "argus",
            code: "004",
            name: "ARGUS AI",
            category: "Computer Vision Intelligence",
            filters: ["ai", "vision"],

            description:
                "A modular visual intelligence platform integrating object detection, multi-object tracking, spatial analytics, semantic classification and local AI reasoning.",

            overview:
                "Argus combines YOLO-based detection, open-vocabulary recognition, ByteTrack tracking and CLIP-based secondary classification within seven integrated graphical workspaces.",

            cover: "dashboard.png",

            tags: [
                "Python",
                "YOLO",
                "PyTorch",
                "OpenCV",
                "CLIP",
                "ByteTrack"
            ],

            highlight: "458 predefined detection labels",

            features: [
                "Standard detection across 80 COCO categories",
                "Open-vocabulary object detection",
                "18 configurable vocabulary profiles",
                "Live webcam and recorded video analysis",
                "Multi-object tracking and trajectories",
                "Spatial heatmaps",
                "Zone monitoring and dwell-time estimation",
                "CLIP-based secondary classification",
                "Evidence-based analytical reporting",
                "Persistent SQLite session history"
            ],

            metrics: [
                {
                    value: "458",
                    label: "Predefined detection labels"
                },
                {
                    value: "18",
                    label: "Vocabulary profiles"
                },
                {
                    value: "07",
                    label: "Intelligence workspaces"
                },
                {
                    value: "30",
                    label: "Automated tests passed"
                }
            ],

            screenshots: [
                "dashboard.png",
                "dashboard-modules.png",
                "deep-analysis.png",
                "object-tracking.png",
                "session-history.png"
            ],

            limitation:
                "Supported vocabulary labels do not guarantee accurate recognition. Tracking IDs are temporary identifiers, model classifications may be incorrect and AI-generated recommendations require human review.",

            repository:
                "https://github.com/husainn-7/argus-ai"
        },


        /* ================= VIGILANTE AI ================= */

        {
            id: "vigilante",
            code: "005",
            name: "VIGILANTE AI",
            category: "Autonomous Simulation",
            filters: ["ai", "simulation"],

            description:
                "An autonomous multi-agent simulation platform integrating classical pathfinding, dynamic environmental adaptation, Monte Carlo experiments and reinforcement learning.",

            overview:
                "Vigilante investigates autonomous navigation, multi-agent coordination and probabilistic mission outcomes through a unified desktop simulation interface combining classical AI, statistical analysis and tabular reinforcement learning.",

            cover: "command_center.png",

            tags: [
                "Python",
                "NumPy",
                "A*",
                "Q-Learning",
                "Monte Carlo",
                "Pygame"
            ],

            highlight: "800 comparative simulation trials",

            features: [
                "A* and Dijkstra pathfinding",
                "Autonomous agent navigation",
                "Multi-agent coordination",
                "Occupancy-aware route replanning",
                "Dynamic environmental events",
                "Monte Carlo comparative experiments",
                "Wilson confidence intervals",
                "Tabular Q-learning",
                "Trained policy visualization",
                "Deterministic analytics and local LLM interpretation"
            ],

            metrics: [
                {
                    value: "800",
                    label: "Comparative simulation trials"
                },
                {
                    value: "11,500",
                    label: "Simulated agent instances"
                },
                {
                    value: "91%",
                    label: "Combined experimental mission success"
                },
                {
                    value: "3,000",
                    label: "RL training episodes"
                },
                {
                    value: "100%",
                    label: "Fixed-map learned path efficiency"
                },
                {
                    value: "20",
                    label: "Automated tests passed"
                }
            ],

            screenshots: [
                "command_center.png",
                "single_agent.png",
                "multi_agent.png",
                "adaptive_simulation.png",
                "predictive_analytics.png",
                "reinforcement_learning.png"
            ],

            limitation:
                "Experimental results describe selected simulated environments. Reactive planning cannot guarantee deadlock-free navigation, and the learned policy has not demonstrated generalization to unseen maps.",

            repository:
                "https://github.com/husainn-7/vigilante-ai"
        }

    ];


    /* ==========================================
       SHARED PROJECT DATABASE

       Allows project-page.js to access all
       five projects and their specifications.
       ========================================== */

    projects.push(...[
    {
        "id": "mylaw-rag",
        "code": "M01",
        "name": "MYLAW-RAG",
        "category": "Legal Intelligence & RAG",
        "filters": [
            "ai"
        ],
        "mini": true,
        "description": "Legal information retrieval and question answering research using Malaysian legislation.",
        "overview": "A focused RAG research system evaluating semantic retrieval, reranking and citation-aware answer generation. The public Streamlit demo provides retrieval; generation is evaluated offline.",
        "cover": "architecture.svg",
        "tags": [
            "Python",
            "FAISS",
            "MiniLM",
            "RAG",
            "Streamlit",
            "Pytest"
        ],
        "highlight": "478 indexed legal sections",
        "features": [
            "Legal document processing and indexing",
            "Semantic retrieval with FAISS",
            "Cross-encoder reranking",
            "Retrieval configuration evaluation",
            "Offline answer generation and citation validation"
        ],
        "metrics": [
            {
                "value": "478",
                "label": "Indexed legal sections"
            },
            {
                "value": "85",
                "label": "Evaluation questions"
            },
            {
                "value": "85%",
                "label": "Top-3 hit rate on answerable questions"
            },
            {
                "value": "46",
                "label": "Documented automated tests"
            }
        ],
        "screenshots": [
            "architecture.svg"
        ],
        "limitation": "Research prototype, not legal advice. Evaluation is limited to the selected legislation and questions. Public demo supports retrieval only.",
        "repository": "https://github.com/husainn-7/mylaw-rag",
        "demo": "https://malaysian-law-rag.streamlit.app"
    },
    {
        "id": "mylaw-serve",
        "code": "M02",
        "name": "MYLAW-SERVE",
        "category": "ML Inference Engineering",
        "filters": [
            "ai"
        ],
        "mini": true,
        "description": "Model-serving and benchmarking experiments comparing CPU, GPU and ONNX inference configurations.",
        "overview": "A FastAPI-based serving and benchmarking system investigating latency, memory consumption and retrieval quality across inference backends.",
        "cover": "architecture.svg",
        "tags": [
            "Python",
            "FastAPI",
            "PyTorch",
            "ONNX Runtime",
            "INT8",
            "CUDA",
            "Pytest"
        ],
        "highlight": "176 ms median T4 GPU query latency",
        "features": [
            "Semantic search API",
            "Embedding and reranking endpoints",
            "Health endpoint",
            "PyTorch and ONNX benchmarking",
            "INT8 quantization experiments",
            "CPU and GPU latency evaluation"
        ],
        "metrics": [
            {
                "value": "176 ms",
                "label": "Median T4 GPU query latency"
            },
            {
                "value": "79",
                "label": "Retrieval evaluation questions"
            },
            {
                "value": "43",
                "label": "Documented automated tests"
            }
        ],
        "screenshots": [
            "architecture.svg"
        ],
        "limitation": "CPU and GPU results were measured in different Colab hardware and sessions. ONNX and INT8 did not establish a clear end-to-end CPU speedup. Results are configuration-specific.",
        "repository": "https://github.com/husainn-7/mylaw-serve"
    }
]);

projects.push({

    id: "cortex",
    code: "M03",
    name: "CORTEX",
    mini: true,

    category: "Transformer Language Modelling",
    filters: ["ai"],

    description:
        "A miniature decoder-only transformer trained from scratch, implementing custom causal self-attention, autoregressive text generation and quantitative language model evaluation.",

    overview:
        "CORTEX investigates the fundamental architecture behind generative language models. The 116,289-parameter model was trained from randomly initialized weights on the Tiny Shakespeare corpus using CPU-only computation, without pretrained models or external AI APIs.",

    cover: "learning_curves.png",

    tags: [
        "Python",
        "PyTorch",
        "Transformers",
        "Deep Learning",
        "NLP",
        "Self-Attention"
    ],

    highlight: "116,289 trainable parameters",

    features: [
        "Reversible character-level tokenization",
        "Custom scaled dot-product self-attention",
        "Causal attention masking",
        "Four attention heads",
        "Two transformer decoder blocks",
        "Learned positional embeddings",
        "GELU feed-forward networks",
        "Residual connections and layer normalization",
        "AdamW optimization and gradient clipping",
        "Autoregressive text generation",
        "Temperature-controlled sampling",
        "Validation-based checkpoint selection",
        "Quantitative model evaluation",
        "Automated architecture and causality testing"
    ],

    metrics: [

        {
            value: "116,289",
            label: "Trainable parameters"
        },

        {
            value: "5,000",
            label: "Optimization steps"
        },

        {
            value: "42%",
            label: "Validation next-character accuracy"
        },

        {
            value: "7.0688",
            label: "Evaluated validation perplexity"
        },

        {
            value: "53.29%",
            label: "Training-time validation loss reduction"
        },

        {
            value: "89.38%",
            label: "Training-time perplexity reduction"
        },

        {
            value: "173.55",
            label: "Characters/s at temperature 0.8"
        },

        {
            value: "25/25",
            label: "Automated tests passed"
        },

        {
            value: "12m 29s",
            label: "CPU training duration"
        }

    ],

    screenshots: [
        "learning_curves.png",
        "perplexity.png"
    ],

    limitation:
        "CORTEX is an experimental character-level language model trained on a single literary corpus. Generated text is not consistently grammatically coherent. Evaluation uses sampled positions from the existing validation partition, not an independent external test dataset. Throughput measurements are hardware-dependent single-run observations.",

    repository:
        "https://github.com/husainn-7/cortex"

});




    /* ================= AEGIS ================= */

    projects.push({
    "id": "aegis",
    "code": "M04",
    "name": "AEGIS",
    "mini": true,
    "category": "Cybersecurity Financial Impact Intelligence",
    "filters": [
        "ai",
        "security"
    ],
    "description": "An explainable machine learning research system integrating large-scale statistical analytics, cybersecurity financial loss estimation, feature ablation and empirical uncertainty analysis.",
    "overview": "AEGIS investigates whether cybersecurity financial losses can be estimated from incident metadata alone or require post-incident information. Built upon an R-based data engineering pipeline containing 592,258 cleaned records, the system evaluates seven regression algorithms across 361,837 matched observations. Experiments use chronological training from 2020–2023, validation in 2024 and independent temporal holdout evaluation in 2025. Metadata-only models failed to outperform the historical mean baseline, while a two-feature linear regression model achieved a holdout R² of 0.872172 using reported ransom and downtime. Results are presented through an interactive seven-module intelligence dashboard.",
    "cover": "dashboard-command-centre.png",
    "tags": [
        "Python",
        "R",
        "Machine Learning",
        "Scikit-learn",
        "XGBoost",
        "Streamlit",
        "Plotly",
        "Pytest"
    ],
    "highlight": "0.8722 holdout R² · 49 automated tests",
    "features": [
        "Large-scale R data engineering and statistical analysis",
        "Matched early and post-incident experimental cohorts",
        "Chronological training, validation and holdout separation",
        "Seven regression algorithms and fourteen benchmark pipelines",
        "Training-only preprocessing and feature exclusion",
        "Five comparative feature ablation configurations",
        "Permutation feature importance and residual analysis",
        "Source-specific regression relationship analysis",
        "Interpretable two-feature financial loss estimation",
        "Empirical 90% and 95% uncertainty intervals",
        "Final evaluation on 51,869 reserved observations",
        "Seven-module interactive intelligence dashboard",
        "Analytical chart and estimation report exports",
        "49 automated core system tests"
    ],
    "metrics": [
        {
            "value": "592,258",
            "label": "Cleaned integrated records"
        },
        {
            "value": "361,837",
            "label": "Matched ML observations"
        },
        {
            "value": "0.872172",
            "label": "Final holdout R²"
        },
        {
            "value": "64.25%",
            "label": "Holdout RMSE reduction"
        },
        {
            "value": "55.97%",
            "label": "Holdout MAE reduction"
        },
        {
            "value": "95.1397%",
            "label": "Observed 95% interval coverage"
        },
        {
            "value": "51,869",
            "label": "Reserved test observations"
        },
        {
            "value": "23",
            "label": "Analytical visualisations"
        },
        {
            "value": "49/49",
            "label": "Automated tests passed"
        }
    ],
    "screenshots": [
        "dashboard-command-centre.png",
        "r_analytics/09_analytical_dashboard.png",
        "ml_analytics/01_post_incident_benchmark.png"
    ],
    "galleryGroups": [
        {
            "title": "Application Interface",
            "description": "Actual AEGIS development screenshots, including the final branded Command Centre and earlier module previews.",
            "images": [
                "dashboard-command-centre.png",
                "dashboard-statistical-intelligence.png",
                "dashboard-model-benchmark.png",
                "dashboard-explainability.png",
                "dashboard-estimator.png",
                "dashboard-holdout.png",
                "dashboard-research.png"
            ]
        },
        {
            "title": "Statistical Intelligence",
            "description": "Fourteen R visualisations covering data quality, historical distributions, operational downtime and reported financial relationships.",
            "images": [
                "r_analytics/01_historical_incidents.png",
                "r_analytics/02_country_distribution.png",
                "r_analytics/03_webserver_distribution.png",
                "r_analytics/04_missing_value_heatmap.png",
                "r_analytics/05_downtime_distribution.png",
                "r_analytics/06_data_quality.png",
                "r_analytics/07_server_downtime.png",
                "r_analytics/08_cleaning_performance.png",
                "r_analytics/09_analytical_dashboard.png",
                "r_analytics/10_financial_loss_distribution.png",
                "r_analytics/11_correlation_heatmap.png",
                "r_analytics/12_ransom_comparison.png",
                "r_analytics/13_downtime_vs_loss.png",
                "r_analytics/14_ransom_vs_loss.png"
            ]
        },
        {
            "title": "Machine Learning Intelligence",
            "description": "Nine analytical visualisations covering model benchmarking, efficiency, feature ablation, residual analysis and explainability.",
            "images": [
                "ml_analytics/01_early_benchmark.png",
                "ml_analytics/01_post_incident_benchmark.png",
                "ml_analytics/02_training_efficiency.png",
                "ml_analytics/03_feature_ablation.png",
                "ml_analytics/04_actual_vs_predicted.png",
                "ml_analytics/05_residual_distribution.png",
                "ml_analytics/06_residual_error_structure.png",
                "ml_analytics/07_feature_importance.png",
                "ml_analytics/08_source_performance.png"
            ]
        }
    ],
    "limitation": "AEGIS is an experimental research system. Original dataset provenance, financial currency and loss scale remain unconfirmed. Ransom and downtime represent post-incident information rather than early predictive signals. Learned coefficients do not establish causal relationships. Temporal holdout performance does not establish external real-world validity. Empirical uncertainty coverage is not guaranteed for future observations. Original datasets and trained model artifacts are excluded from public distribution.",
    "repository": "https://github.com/husainn-7/aegis"
});

    projects.push({
    "id": "soul",
    "code": "006",
    "name": "SOUL",
    "category": "Global Islamic Knowledge Hub",
    "filters": [
        "ai"
    ],
    "description": "An AI-assisted multilingual Islamic knowledge research platform combining semantic retrieval, source preservation and transparent scholarly attribution.",
    "overview": "SOUL is a local-first research platform designed to make Prophetic narrations accessible across 15 target languages with varying coverage. It integrates six major Hadith collections, multilingual retrieval, local embedding-based reranking and comprehensive source provenance. The project is committed to remaining free forever, without advertisements or subscriptions.",
    "cover": "soul_home.webp",
    "tags": [
        "Python",
        "FastAPI",
        "NLP",
        "SQLite FTS5",
        "Ollama",
        "Qwen3 Embedding"
    ],
    "highlight": "342,016 imported source records",
    "features": [
        "Six major Hadith collections",
        "Retrieval across 15 target languages with varying coverage",
        "Original Arabic source preservation",
        "Compatible English companion translations",
        "AI-assisted semantic reranking",
        "1024-dimensional local embeddings",
        "Scholarly grading attribution and source provenance",
        "Automated textual reconciliation and integrity auditing",
        "Responsive multilingual interface",
        "Free forever under a non-commercial software licence"
    ],
    "metrics": [
        {
            "value": "342,016",
            "label": "Imported source records"
        },
        {
            "value": "531,870",
            "label": "Attributed grading entries"
        },
        {
            "value": "33,956",
            "label": "Reference candidates"
        },
        {
            "value": "15",
            "label": "Target languages"
        },
        {
            "value": "110",
            "label": "Passing automated tests"
        },
        {
            "value": "0",
            "label": "Detected database fidelity errors"
        }
    ],
    "screenshots": [
        "soul_home.webp",
        "search_results.webp",
        "arabic_and_english.webp",
        "urdu_translation.webp",
        "malay_translation.webp",
        "grading_and_source_provenance.webp"
    ],
    "limitation": "Version v0.3.0-alpha is a research prototype. Independent scholarly verification and complete translation coverage have not been established. AI assists retrieval rather than generating religious content. Public religious corpus deployment remains blocked. The software release excludes religious datasets.",
    "repository": "https://github.com/husainn-7/soul",
    "mini": false
});

    window.PORTFOLIO_PROJECTS = projects;


    /* ================= DOM ELEMENTS ================= */

    const grid =
        document.getElementById("project-grid");

    const dialog =
        document.getElementById("project-dialog");

    const dialogContent =
        document.getElementById("dialog-content");

    const closeButton =
        document.getElementById("close-dialog");

    const filters =
        document.querySelectorAll(".filter-button");

    let lastFocusedElement = null;

    /*
       Dedicated project pages only require
       the shared project database.
    */

    if (!grid || !dialog || !dialogContent) {
        return;
    }


    /* ================= UTILITIES ================= */

    function imagePath(project, filename) {

        return "assets/screenshots/" +
            project.id + "/" + filename;

    }


    function projectPage(project) {

        return "project.html?id=" +
            encodeURIComponent(project.id);

    }


    function screenshotTitle(filename) {

        return filename
            .replace(/\.[^.]+$/, "")
            .replace(/[-_]/g, " ")
            .replace(/\b\w/g, char => char.toUpperCase());

    }


    /* ================= PROJECT CARDS ================= */

    function createCard(project) {

        const card =
            document.createElement("article");

        card.className = "project-card";

        card.dataset.category =
            project.filters.join(" ");


        card.innerHTML = `

            <div class="project-visual">

                <span class="project-code">
                    PROJECT / ${project.code}
                </span>

                <img
                    src="${imagePath(project, project.cover)}"
                    alt="${project.name} application dashboard"
                    loading="lazy"
                    decoding="async">

            </div>


            <div class="project-content">

                <p class="project-category">

                    ${project.category}

                </p>

                <h3>${project.name}</h3>

                <p class="project-description">

                    ${project.description}

                </p>


                <div class="project-tags">

                    ${project.tags.map(tag => `

                        <span>${tag}</span>

                    `).join("")}

                </div>


                <div class="project-metric">

                    ${project.highlight}

                </div>


                <div class="project-actions">

                    <button
                        class="dossier-button"
                        type="button"
                        aria-label="View details of ${project.name}">

                        VIEW PROJECT &#8594;

                    </button>


                    <a
                        class="github-link"
                        href="${project.repository}"
                        target="_blank"
                        rel="noopener noreferrer">

                        GITHUB &#8599;

                    </a>

                </div>

            </div>

        `;


        /* Open popup using View Project */

        card.querySelector(".dossier-button")
            .addEventListener("click", () => {

                openProject(project);

            });


        /* Make the entire card clickable */

        card.addEventListener("click", event => {

            if (event.target.closest("a, button")) {

                return;

            }

            openProject(project);

        });


        /* Missing image fallback */

        const image = card.querySelector("img");

        image.addEventListener("error", () => {

            const fallback =
                document.createElement("span");

            fallback.className =
                "project-fallback";

            fallback.textContent =
                project.name.split(" ")[0];

            image.replaceWith(fallback);

        }, { once: true });


        return card;

    }


    /* ================= FILTERING ================= */

    function renderProjects(filter = "all") {

        const selected = projects.filter(project =>
            !project.mini && (filter === "all" || project.filters.includes(filter))
        );

        grid.replaceChildren(

            ...selected.map(createCard)

        );

    }


    /* ================= PROJECT LINKS ================= */

    function renderProjectLinks(project) {

        return `

            <div class="hero-actions popup-actions">

                <a
                    href="${projectPage(project)}"
                    class="button button-primary">

                    EXPLORE FULL PROJECT &#8594;

                </a>


                <a
                    href="${project.repository}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="button button-secondary">

                    VIEW GITHUB REPOSITORY &#8599;

                </a>

            </div>

        `;

    }


    /* ================= PROJECT POPUP ================= */

    function openProject(project) {

        if (dialog.open) {
            return;
        }

        lastFocusedElement =
            document.activeElement;


        dialogContent.innerHTML = `

            <div class="dossier-heading">

                <span class="system-label">

                    PROJECT / ${project.code}

                </span>

                <h2 id="dialog-title">

                    ${project.name}

                </h2>

                <p>

                    ${project.category}

                </p>

            </div>


            <img
                class="dossier-cover"
                src="${imagePath(project, project.cover)}"
                alt="${project.name} application overview">


            <!-- PROJECT OVERVIEW -->

            <div class="dossier-section">

                <h3>About the System</h3>

                <p class="dossier-description">

                    ${project.overview}

                </p>

            </div>


            <!-- PRIMARY PROJECT LINKS -->

            ${renderProjectLinks(project)}


            <!-- TECHNICAL HIGHLIGHTS -->

            <div class="dossier-section">

                <h3>Technical Highlights</h3>

                <div class="dossier-metrics">

                    ${project.metrics.map(metric => `

                        <div class="dossier-metric">

                            <strong>

                                ${metric.value}

                            </strong>

                            <span>

                                ${metric.label}

                            </span>

                        </div>

                    `).join("")}

                </div>

            </div>


            <!-- CORE CAPABILITIES -->

            <div class="dossier-section">

                <h3>Core Capabilities</h3>

                <ul>

                    ${project.features.map(feature => `

                        <li>${feature}</li>

                    `).join("")}

                </ul>

            </div>


            <!-- TECHNOLOGY STACK -->

            <div class="dossier-section">

                <h3>Technology Stack</h3>

                <div class="skill-tags">

                    ${project.tags.map(tag => `

                        <span>${tag}</span>

                    `).join("")}

                </div>

            </div>


            <!-- SCREENSHOT GALLERY -->

            <div class="dossier-section">

                <h3>Application Gallery</h3>

                <p class="dossier-description">

                    Select an image to view it in full size.

                </p>

                <br>

                <div class="dossier-screenshots">

                    ${project.screenshots.map(filename => `

                        <figure>

                            <a
                                href="${imagePath(project, filename)}"
                                target="_blank"
                                rel="noopener noreferrer">

                                <img
                                    src="${imagePath(project, filename)}"
                                    alt="${project.name} - ${screenshotTitle(filename)}"
                                    loading="lazy"
                                    decoding="async">

                            </a>

                            <figcaption>

                                ${screenshotTitle(filename)}

                            </figcaption>

                        </figure>

                    `).join("")}

                </div>

            </div>


            <!-- RESEARCH LIMITATIONS -->

            <div class="dossier-section">

                <h3>Experimental Scope & Limitations</h3>

                <p class="dossier-description">

                    ${project.limitation}

                </p>

            </div>


            <!-- FINAL PROJECT LINKS -->

            ${renderProjectLinks(project)}

        `;


        /* Hide unavailable images gracefully */

        dialogContent.querySelectorAll("img")
            .forEach(image => {

                image.addEventListener("error", () => {

                    const figure =
                        image.closest("figure");

                    if (figure) {

                        figure.hidden = true;

                    } else {

                        image.hidden = true;

                    }

                }, { once: true });

            });


        dialog.showModal();

        dialog.scrollTop = 0;

        document.body.classList.add(
            "dialog-active"
        );

        closeButton?.focus({
            preventScroll: true
        });

    }


    /* ================= CATEGORY FILTERS ================= */

    filters.forEach(button => {

        button.addEventListener("click", () => {

            filters.forEach(item => {

                item.classList.remove("active");

                item.setAttribute(
                    "aria-pressed",
                    "false"
                );

            });


            button.classList.add("active");

            button.setAttribute(
                "aria-pressed",
                "true"
            );


            renderProjects(

                button.dataset.filter

            );

        });

    });


    /* ================= CLOSE POPUP ================= */

    closeButton?.addEventListener("click", () => {

        dialog.close();

    });


    dialog.addEventListener("close", () => {

        document.body.classList.remove(
            "dialog-active"
        );

        if (
            lastFocusedElement &&
            lastFocusedElement.isConnected
        ) {

            lastFocusedElement.focus({
                preventScroll: true
            });

        }

    });


    /* Close when clicking outside the popup */

    dialog.addEventListener("click", event => {

        if (event.target !== dialog) {

            return;

        }

        const rect =
            dialog.getBoundingClientRect();

        const outside =

            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom;

        if (outside) {

            dialog.close();

        }

    });


    /* ================= INITIALIZATION ================= */

    renderProjects();
    const miniGrid = document.getElementById("mini-project-grid");
    if (miniGrid) miniGrid.replaceChildren(...projects.filter(p => p.mini).map(createCard));

})();
