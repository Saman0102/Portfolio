export const PROJECTS = [
  {
    id: "audio-denoising",
    title: "Audio Denoising (CNN UNet)",
    summary:
      "Noise2Noise audio denoising pipeline trained with a Multi-Resolution STFT loss, served via FastAPI on Hugging Face Spaces with a React/Vite spectrogram UI on Vercel.",
    tags: ["PyTorch", "FastAPI", "React", "Deep Learning", "DSP"],
    repoUrl: "https://github.com/Saman0102/AudioDenoising",
  },
  {
    id: "medication-agent",
    title: "Medication Agent",
    summary:
      "Full-stack prescription scanner combining OpenCV preprocessing and VLM/OCR (TrOCR, LightOnOCR) with NLEM/DrugBank verification, DDI safety checks, and scheduled Web Push/email reminders.",
    tags: ["Python", "FastAPI", "PostgreSQL", "React", "PyTorch", "Docker"],
    repoUrl: null, // Replace once published
  },
  {
    id: "rag-booking-backend",
    title: "Conversational RAG & Booking Backend",
    summary:
      "Custom async RAG backend (no framework chains) with semantic/fixed chunking, Qdrant retrieval, Redis multi-turn memory, and structured LLM slot extraction persisted to PostgreSQL.",
    tags: ["FastAPI", "Qdrant", "PostgreSQL", "Redis", "Alembic", "OpenAI"],
    repoUrl: "https://github.com/Saman0102/PM_task",
  },
  {
    id: "text-to-sql",
    title: "Text-to-SQL Assistant",
    summary:
      "LLM pipeline that decomposes natural-language questions, generates and validates schema-grounded SQL queries against a relational database, and reports accuracy via evaluation scripts.",
    tags: ["Python", "LLMs", "SQL", "Streamlit", "Evaluation"],
    repoUrl: "https://github.com/Saman0102/TextToSqlAgent", // Replace once published
  },
];