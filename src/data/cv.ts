// Content that belongs to the CV page only. Everything the CV shares with the
// rest of the site (experience, education, skills, projects, certificates,
// languages) is read from its existing source instead of being repeated here.

export const cv = {
  statement:
    "Computer Science Engineering graduate specialising in Artificial Intelligence and Machine Learning, with two years of applied project work carried out alongside the degree. Work spans computer vision, retrieval-augmented generation, agentic LLM systems, time-series forecasting and geospatial analytics, and in every case runs through to a deployed, publicly reachable artefact rather than a notebook. Seeking a first full-time Junior AI/ML Engineer position in the United Arab Emirates or India.",

  /** Extra detail the CV carries beyond the one-line education entry. */
  educationNotes: [
    "Specialisation coursework in machine learning, deep learning, natural language processing, computer vision and data engineering.",
    "Final-year capstone: SkinSense, a real-time skin health monitoring system, delivered by a three-member team over five months.",
  ],

  /** Skills the CV lists that are not single named tools, so not in the stack grid. */
  methods: [
    "Convolutional neural networks",
    "LSTMs and attention models",
    "Transfer learning",
    "Gradient-boosted trees",
    "Random forests",
    "Model evaluation and hyperparameter tuning",
    "Retrieval-Augmented Generation",
    "Sentence-transformer embeddings",
    "Vector databases (FAISS, Pinecone)",
    "Prompt engineering and hallucination guardrails",
    "On-device inference (Transformers.js, WebGPU)",
    "JWT and bcrypt authentication, role-based access control",
    "OCR pipelines",
    "Arabic-script named-entity recognition",
    "RTSP/ONVIF video integration",
    "A* pathfinding over OpenStreetMap data",
  ],

  details: [
    { label: "Nationality", value: "Indian" },
    { label: "Residency", value: "Dependent / family visa, United Arab Emirates, valid to March 2027 — no employer sponsorship required" },
    { label: "Availability", value: "One week's notice" },
    { label: "Locations considered", value: "United Arab Emirates and India" },
  ],
} as const;
