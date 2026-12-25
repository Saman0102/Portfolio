export const PROJECTS = [
  {
    id: "audio-denoising",
    title: "Audio Denoising (CNN UNet)",
    summary:
      "Noise2Noise audio denoising pipeline trained with a Multi-Resolution STFT loss, served via FastAPI on Hugging Face Spaces with a React/Vite spectrogram UI on Vercel.",
    tags: ["PyTorch", "FastAPI", "React", "Deep Learning", "DSP"],
    repoUrl: "https://github.com/Saman0102/AudioDenoising",
    details: {
      problem:
        "Background noise makes recordings harder to understand, and clean reference audio for training isn't always available.",
      built:
        "A spectrogram U-Net in PyTorch trained Noise2Noise with a multi-resolution STFT loss, a FastAPI inference service and a React app for uploading audio.",
      challenge:
        "Training without relying on clean targets, using pairs of noisy recordings instead.",
    },
    demoUrl: "https://audiodenoising-8m9s.vercel.app/",
    image: null, // e.g. "/projects/denoising.png", with the file in public/projects/
  },
  {
    id: "medication-agent",
    title: "Medication Agent",
    summary:
      "Full-stack prescription scanner combining OpenCV preprocessing and VLM/OCR (TrOCR, LightOnOCR) with NLEM/DrugBank verification, DDI safety checks, and scheduled Web Push/email reminders.",
    tags: ["Python", "FastAPI", "PostgreSQL", "React", "PyTorch", "Docker"],
    repoUrl: null, // Replace once published
    details: {
      problem:
        "Prescriptions and medicine labels can be hard to read, and patients can miss doses or dangerous drug interactions.",
      built:
        "A web app that reads medication photos with OCR, checks names against NLEM and DrugBank, screens for interactions and sends reminders.",
      challenge:
        "OCR can misread drug names, so results are checked against a drug lexicon and verified with an LLM.",
    },
    demoUrl: null,
    image: null, // e.g. "/projects/denoising.png", with the file in public/projects/
  },
  {
    id: "rag-booking-backend",
    title: "Conversational RAG & Booking Backend",
    summary:
      "Custom async RAG backend (no framework chains) with semantic/fixed chunking, Qdrant retrieval, Redis multi-turn memory, and structured LLM slot extraction persisted to PostgreSQL.",
    tags: ["FastAPI", "Qdrant", "PostgreSQL", "Redis", "Alembic", "OpenAI"],
    repoUrl: "https://github.com/Saman0102/rag-booking-agent",
    details: {
      problem:
        "Users need answers from their own documents and a way to book an interview in the same chat.",
      built:
        "An async FastAPI backend with document ingestion, two chunking strategies, Qdrant retrieval, Redis memory and bookings saved to PostgreSQL.",
      challenge:
        "Follow-up questions depend on earlier messages, so they're condensed into a standalone query before retrieval.",
    },
    demoUrl: null,
    image: null, // e.g. "/projects/denoising.png", with the file in public/projects/
  },
  {
    id: "text-to-sql",
    title: "Text-to-SQL Assistant",
    summary:
      "LLM pipeline that decomposes natural-language questions, generates and validates schema-grounded SQL queries against a relational database, and reports accuracy via evaluation scripts.",
    tags: ["Python", "LLMs", "SQL", "Streamlit", "Evaluation"],
    repoUrl: "https://github.com/Saman0102/TextToSqlAgent",
    details: {
      problem:
        "People who don't know SQL can't easily get answers from a database.",
      built:
        "An agent that turns questions into SQL, validates it, runs it on PostgreSQL and summarises the result, with a Streamlit interface.",
      challenge:
        "Generated SQL can be unsafe or fail, so only SELECT queries are allowed and failed queries are retried up to three times.",
    },
    demoUrl: null,
    image: null, // e.g. "/projects/denoising.png", with the file in public/projects/
  },
];
