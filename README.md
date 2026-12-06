# Hi, I'm Venkata Dhanush Kakarlamudi

Backend & Systems Software Engineer focused on distributed architectures, APIs, and data-intensive applications; former Software Engineer Intern at StudyCubs and AK Capital Advisors, and a **Smart India Hackathon 2023 National Round Qualifier**.

---

## Official Links

- **Personal Hub:** https://allkvd.dev/
- **Portfolio:** https://portfolio.allkvd.dev/
- **Resume:** https://drive.google.com/file/d/1NCT6ZCa_HfxCdScqI-1Q2yA6y2c7O-qA/view
- **LinkedIn:** https://www.linkedin.com/in/venkata-dhanush-k/
- **X:** https://x.com/kvdhanush06
- **YouTube:** https://www.youtube.com/@kvdhanush0608
- **Medium:** https://medium.com/@kvdhanush06
- **Stack Overflow:** https://stackoverflow.com/users/30895562/venkata-dhanush-kakarlamudi

[![Medium](https://img.shields.io/badge/Medium-12100E?logo=medium&logoColor=white)](https://medium.com/@kvdhanush06) [![Stack Overflow](https://img.shields.io/badge/Stack_Overflow-F58025?logo=stackoverflow&logoColor=white)](https://stackoverflow.com/users/30895562/venkata-dhanush-kakarlamudi)

## Highlights

- **GATE 2026 CS Qualified** — Computer Science & Information Technology
- Former **Software Engineer Intern** at StudyCubs and AK Capital Advisors
- **Open Source Contributor** to [PrefectHQ/fastmcp](https://github.com/PrefectHQ/fastmcp)
- **Smart India Hackathon 2025** — National Round Qualifier
- **Smart India Hackathon 2023** — National Round Qualifier (Team Leader)

---

## Tech Stack

- **Languages:** Python • TypeScript • JavaScript • SQL • Java • C/C++
- **Frameworks & Libraries:** FastAPI • Express.js • Django • React • SQLAlchemy • Alembic • Pydantic
- **Databases & Messaging:** PostgreSQL • Redis • BullMQ • Supabase
- **Cloud & Infrastructure:** Amazon Web Services (AWS) • Oracle Cloud Infrastructure (OCI) • Docker • Nginx
- **Tools:** Git • GitHub • Postman

---

## Work Experience

### **Software Engineer Intern** — StudyCubs *(Dec 2025 – Jan 2026)*
- Reworked a daily health and performance scoring pipeline across **3 input groups**: wearable metrics, cognitive-test results, and fitness-profile data to apply updated scoring rules and handle missing inputs.
- Added a **JSONB-backed daily score model and migration**, then connected persisted scores to AI coaching tools and updated the related service, response schemas, and prompts.
- Updated **2 dashboard endpoints** for metrics and insights, refining their responses and scoring behavior for missing cognitive-test results and user fitness-profile inputs.

### **Software Engineer Intern** — AK Capital Advisors *(Jun 2025 – Aug 2025)*
- Implemented mobile and email OTP authentication flows covering **2 verification channels**, user registration, and JWT access-token issuance; also added user profile, preference, and referral-code workflows.
- Built credit-card and personal-loan application workflows, including **2 application domains**, bank and document mappings, document uploads, admin views, and related Alembic migration repairs.
- Added credit-card catalog loading and popularity ranking, profile-based recommendations, a centralized API error catalog, and Gmail API email delivery with error handling.

---

## Open Source Contributions

### **Prefect FastMCP** — Contributor
Framework for building Model Context Protocol (MCP) servers and clients in Python.

- **[PR #3736](https://github.com/PrefectHQ/fastmcp/pull/3736)** — Fixed repeated FastAPI `TestClient` runs by adding a reusable session-manager wrapper and tests for the non-reentrant Streamable HTTP lifecycle.
- **[PR #3750](https://github.com/PrefectHQ/fastmcp/pull/3750)** — Fixed OAuth proxy token exchange to preserve verified upstream identity claims in the resulting access token's session state.
- **[PR #3768](https://github.com/PrefectHQ/fastmcp/pull/3768)** — Corrected OpenAPI-to-JSON Schema conversion for nullable fields by including `null` in enum constraints, aligning generated tool input schemas with **OpenAPI 3.0 nullable behavior**.

---

## Featured Projects

### **CogniitSearch** — *Distributed Retrieval-Augmented Search Platform*
- Built a retrieval platform with separate BullMQ queues and workers for search, crawling, and answer generation, with retry handling across the research workflow.
- Implemented Redis caching with a **1-hour search TTL** and **24-hour context TTL**, alongside query rewriting, streamed answers, citation checks, and multi-turn research workflows.
- **Tech Stack:** TypeScript, Node.js, Express.js, Redis, BullMQ, PostgreSQL, Supabase, React, Docker, Nginx
- **[Live Demo](https://cogniitsearch.allkvd.dev/)** • **[Repository](https://github.com/kvdhanush06/CogniitSearch)**

### **EduToolsHub** — *Educational Productivity & Workflow Platform*
- Integrated **4 external service APIs** into the Django application, using **5-second request timeouts** and fallback results when providers fail.
- Built a server-rendered Django application with input validation and configured application logging.
- **Tech Stack:** Django, Python, SQLite, Requests, Bootstrap
- **[Live Demo](https://edutoolshub.onrender.com/)** • **[Repository](https://github.com/kvdhanush06/EduToolsHub)**

### **SociaSphere** — *Social Networking & Feed Platform*
- Built a Django social platform with authenticated profiles, feeds, posts, messaging, communities, notifications, and moderation.
- Implemented cursor-paginated feeds and discovery, with real-time messaging and notifications through Django Channels.
- **Tech Stack:** Django, Python, SQLite, HTML/CSS, Pillow
- **[Live Site](https://sociasphere.onrender.com/)** • **[Demo](https://youtu.be/pIHj1mT5XzU)** • **[Repository](https://github.com/kvdhanush06/SociaSphere)**

### **TermsGuard** — *AI-Powered Legal Document Analyzer*
- Built a consent-driven browser extension and local URL analyzer for reviewing Terms of Service and Privacy Policies, with local analysis and an optional hosted AI provider.
- Generates plain-language summaries, clause categories, evidence quotes, and comparisons across saved policy versions.
- **[Live Site](https://termsguard.allkvd.dev/)** • **[Repository](https://github.com/kvdhanush06/TermsGuard)**

### **AI Tools Directory** — *Searchable AI Tools Directory*
- Built a searchable static directory for discovering AI tools by category, audience, and use case, with comparison, alternatives, and practical guide pages.
- Added structured metadata, sitemap, robots.txt, and llms.txt to support search and machine-readable discovery.
- **[Live Site](https://aitoolsdirectory.allkvd.dev/)** • **[Repository](https://github.com/kvdhanush06/ai-tools-directory)**

### **Droply** — *Browser-Based Peer-to-Peer File Transfer*
- Built a browser-based transfer tool for files, folders, and text over WebRTC DataChannels; the signaling server coordinates connections without handling file payloads.
- Added receiver consent, optional password-protected transfers, transfer resume, and file integrity verification.
- **Tech Stack:** React, TypeScript, Node.js, WebSocket, WebRTC, Vite, Docker
- **[Live Site](https://droply.allkvd.dev/)** • **[Repository](https://github.com/kvdhanush06/Droply)**
