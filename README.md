# Venkata Dhanush Kakarlamudi

Backend & Systems Software Engineer focused on distributed architectures, APIs, and data-intensive applications. Former Software Engineer Intern at StudyCubs and AK Capital Advisors; open-source contributor to Prefect FastMCP.

## Official Links

- Personal Hub: [allkvd.dev](https://allkvd.dev/)
- Personal Portfolio: [portfolio.allkvd.dev](https://portfolio.allkvd.dev/)
- Resume: [View Resume](https://drive.google.com/file/d/1NCT6ZCa_HfxCdScqI-1Q2yA6y2c7O-qA/view)
- LinkedIn: [venkata-dhanush-k](https://www.linkedin.com/in/venkata-dhanush-k/)
- X: [@kvdhanush06](https://x.com/kvdhanush06)
- YouTube: [@kvdhanush0608](https://www.youtube.com/@kvdhanush0608)
- Medium: [@kvdhanush06](https://medium.com/@kvdhanush06)
- Stack Overflow: [Venkata Dhanush Kakarlamudi](https://stackoverflow.com/users/30895562/venkata-dhanush-kakarlamudi)
- GitHub: [kvdhanush06](https://github.com/kvdhanush06)

## Highlights

- Former Software Engineer Intern at [StudyCubs](https://www.linkedin.com/company/study-cubs/) and [AK Capital Advisors](https://www.linkedin.com/company/ak-capital-advisors/).
- Open Source Contributor to [Prefect FastMCP](https://github.com/PrefectHQ/fastmcp).

## Technical Skills

- **Languages:** Python, JavaScript, TypeScript, SQL, Java, C/C++
- **Frameworks & Libraries:** FastAPI, Express.js, Django, React, SQLAlchemy, Alembic, Pydantic
- **Runtime & Protocols:** Node.js, OAuth2/JWT, WebSocket, WebRTC
- **Databases & Messaging:** PostgreSQL, Redis, BullMQ, Supabase
- **Cloud & Infrastructure:** Amazon Web Services (AWS), Oracle Cloud Infrastructure (OCI), Docker, Nginx
- **Tools:** Git, GitHub, Postman, Vite

## Work Experience

### Software Engineer Intern — StudyCubs

**December 2025 – January 2026 · Remote — Pune, Maharashtra, India**

- Reworked a daily health and performance scoring pipeline across **3 input groups**: wearable metrics, cognitive-test results, and fitness-profile data to apply updated scoring rules and handle missing inputs.
- Added a **JSONB-backed daily score model and migration**, then connected persisted scores to AI coaching tools and updated the related service, response schemas, and prompts.
- Updated **2 dashboard endpoints** for metrics and insights, refining their responses and scoring behavior for missing cognitive-test results and user fitness-profile inputs.

**Tech Stack:** Python, FastAPI, PostgreSQL, SQLAlchemy, Alembic

### Software Engineer Intern — AK Capital Advisors

**June 2025 – August 2025 · Remote — Pune, Maharashtra, India**

- Added mobile OTP login and registration endpoints and email OTP registration verification endpoints, with JWT access-token issuance and user profile, preference, and referral-code workflows.
- Built credit-card and personal-loan application workflows, including **2 application domains**, bank and document mappings, document uploads, admin views, and related Alembic migration repairs.
- Added credit-card catalog loading and popularity ranking, profile-based recommendations, and a centralized API error catalog.

**Tech Stack:** Python, FastAPI, PostgreSQL, SQLAlchemy, Alembic, Supabase

## Open Source Contributions

### Prefect FastMCP

- Fixed repeated FastAPI TestClient runs by adding a reusable session-manager wrapper and tests for the non-reentrant Streamable HTTP lifecycle. [PR #3736](https://github.com/PrefectHQ/fastmcp/pull/3736)
- Fixed OAuth proxy token exchange to preserve verified upstream identity claims in the resulting access token's session state. [PR #3750](https://github.com/PrefectHQ/fastmcp/pull/3750)
- Corrected OpenAPI-to-JSON Schema conversion for nullable fields by including null in enum constraints, aligning generated tool input schemas with OpenAPI 3.0 nullable behavior. [PR #3768](https://github.com/PrefectHQ/fastmcp/pull/3768)

**Tech Stack:** Python, FastAPI, Pydantic, OAuth2/JWT

## Featured Projects

### CogniitSearch — Distributed Retrieval-Augmented Search Platform

- Built a retrieval pipeline with **3 BullMQ workflow queues** for search, crawling, and answer generation, with retry handling.
- Implemented Redis caching with a **1-hour search TTL** and **24-hour context TTL**, alongside query rewriting, streamed answers, citation checks, and multi-turn research workflows.
- **Tech Stack:** TypeScript, Node.js, Express.js, Redis, BullMQ, PostgreSQL, Supabase, React, Docker, Nginx
- **Live Demo:** [cogniitsearch.allkvd.dev](https://cogniitsearch.allkvd.dev/) · **Repository:** [CogniitSearch](https://github.com/kvdhanush06/CogniitSearch)

### EduToolsHub — Fault-Tolerant Workflow Automation Platform

- Integrated **4 external learning-resource providers** with **5-second request timeouts** and provider-isolated failure handling that preserves results from available sources.
- Built a server-rendered Django application with input validation and configured application logging.
- **Tech Stack:** Django, Python, Requests
- **Live Demo:** [edutoolshub.onrender.com](https://edutoolshub.onrender.com/) · [edutoolshub.allkvd.dev](https://edutoolshub.allkvd.dev/) · **Video Demo:** [YouTube](https://youtu.be/Fe0io0Mu53A) · **Repository:** [EduToolsHub](https://github.com/kvdhanush06/EduToolsHub)

### SociaSphere — Social Networking & Feed Platform

- Built a Django social platform with authenticated profiles, feeds, posts, messaging, communities, notifications, and moderation.
- Implemented cursor-paginated feeds with **15 posts per page** and real-time messaging and notifications through Django Channels.
- **Tech Stack:** Django, Python, SQLite, HTML/CSS, Pillow
- **Live Site:** [sociasphere.allkvd.dev](https://sociasphere.allkvd.dev/) · **Video Demo:** [YouTube](https://youtu.be/pIHj1mT5XzU) · **Repository:** [SociaSphere](https://github.com/kvdhanush06/SociaSphere)

### TermsGuard — Terms and Privacy Policy Analyzer

- Built a consent-driven browser extension and local URL analyzer for reviewing Terms of Service and Privacy Policies, with local analysis and optional hosted AI.
- Added plain-language summaries, clause categories, evidence quotes, extraction-limit details, and saved-policy comparisons, with browser-local report history capped at **50 entries**.
- **Tech Stack:** JavaScript, HTML, CSS, WebExtensions APIs, Node.js
- **Live Site:** [termsguard.allkvd.dev](https://termsguard.allkvd.dev/) · **Repository:** [TermsGuard](https://github.com/kvdhanush06/TermsGuard)

### AI Tools Directory — Searchable AI Tools Directory

- Built a searchable static directory for discovering AI tools by category, audience, and use case, with tool details, comparisons, alternatives, and practical guides.
- Added structured metadata, a sitemap, crawler directives, and claim-freshness information for search and machine-readable discovery.
- **Tech Stack:** Astro, TypeScript, JavaScript, HTML, CSS, Netlify
- **Live Site:** [aitoolsdirectory.allkvd.dev](https://aitoolsdirectory.allkvd.dev/) · **Repository:** [ai-tools-directory](https://github.com/kvdhanush06/ai-tools-directory)

### Droply — Peer-to-Peer File Transfer

- Built a browser-based transfer tool for files, folders, and text using WebRTC DataChannels, with WebSocket signaling and configured TURN connectivity for networks that require a relay.
- Added receiver consent, optional password-protected encryption, **16 KiB chunks**, supported reconnection recovery, and SHA-256 file-integrity verification.
- **Tech Stack:** React, TypeScript, Node.js, WebSocket, WebRTC, Vite, Docker
- **Live Site:** [droply.allkvd.dev](https://droply.allkvd.dev/) · **Repository:** [Droply](https://github.com/kvdhanush06/Droply)
