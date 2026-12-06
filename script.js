/* ═══════════════════════════════════════════════
   PORTFOLIO — JavaScript
   Terminal engine, typing animation, scroll effects
   ═══════════════════════════════════════════════ */

(function () {
  'use strict';

  // ─── TYPING ANIMATION ───────────────────────────
  const roles = [
    'Backend & Systems Software Engineer',
    'Python & FastAPI Engineer',
    'Distributed Systems Engineer',
    'Open Source Contributor @ Prefect FastMCP'
  ];

  const typedEl = document.getElementById('typedRole');
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const TYPING_SPEED = 80;
  const DELETING_SPEED = 40;
  const PAUSE_END = 2000;
  const PAUSE_START = 500;

  function typeRole() {
    const current = roles[roleIndex];

    if (!isDeleting) {
      typedEl.textContent = current.slice(0, charIndex + 1);
      charIndex++;
      if (charIndex === current.length) {
        isDeleting = true;
        setTimeout(typeRole, PAUSE_END);
        return;
      }
      setTimeout(typeRole, TYPING_SPEED);
    } else {
      typedEl.textContent = current.slice(0, charIndex - 1);
      charIndex--;
      if (charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(typeRole, PAUSE_START);
        return;
      }
      setTimeout(typeRole, DELETING_SPEED);
    }
  }

  typeRole();

  // ─── SCROLL ANIMATIONS (IntersectionObserver) ──
  const fadeEls = document.querySelectorAll('.fade-in');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  fadeEls.forEach((el) => observer.observe(el));

  // ═══════════════════════════════════════════════
  // TERMINAL ENGINE
  // ═══════════════════════════════════════════════

  const terminalInput = document.getElementById('terminalInput');
  const terminalOutput = document.getElementById('terminalOutput');
  const terminalBody = document.getElementById('terminalBody');

  let commandHistory = [];
  let historyIndex = -1;

  terminalBody.addEventListener('click', () => {
    terminalInput.focus();
  });

  terminalInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const cmd = terminalInput.value.trim().toLowerCase();
      if (cmd) {
        commandHistory.push(cmd);
        historyIndex = commandHistory.length;
      }
      addPromptLine(terminalInput.value);
      processCommand(cmd);
      terminalInput.value = '';
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (historyIndex > 0) {
        historyIndex--;
        terminalInput.value = commandHistory[historyIndex];
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex < commandHistory.length - 1) {
        historyIndex++;
        terminalInput.value = commandHistory[historyIndex];
      } else {
        historyIndex = commandHistory.length;
        terminalInput.value = '';
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      autoComplete(terminalInput.value.trim().toLowerCase());
    }
  });

  function addPromptLine(text) {
    var div = document.createElement('div');
    div.className = 'terminal-line';
    div.innerHTML =
      '<span class="terminal-prompt">visitor@portfolio:~$</span>' +
      '<span class="terminal-text">' + escapeHtml(text) + '</span>';
    terminalOutput.appendChild(div);
  }

  function addResponse(html) {
    var div = document.createElement('div');
    div.className = 'terminal-response';
    div.innerHTML = html;
    terminalOutput.appendChild(div);
    scrollTerminal();
  }

  function scrollTerminal() {
    terminalBody.scrollTop = terminalBody.scrollHeight;
  }

  function escapeHtml(str) {
    var div = document.createElement('div');
    div.appendChild(document.createTextNode(str));
    return div.innerHTML;
  }

  var commands = [
    'help', 'welcome', 'about', 'experience', 'projects', 'contributions', 'skills',
    'certifications', 'por', 'awards', 'contact', 'socials',
    'education', 'resume', 'clear'
  ];

  function autoComplete(partial) {
    if (!partial) return;
    var matches = commands.filter(function (c) { return c.startsWith(partial); });
    if (matches.length === 1) {
      terminalInput.value = matches[0];
    } else if (matches.length > 1) {
      addPromptLine(partial);
      addResponse(matches.join('  '));
    }
  }

  function processCommand(cmd) {
    switch (cmd) {
      case '':
        break;

      case 'welcome':
        addResponse(
          '<pre>' +
          'Welcome to Dhanush\'s Portfolio Terminal\n\n' +
          'Type \'help\' to see available commands.' +
          '</pre>'
        );
        break;

      case 'help':
        addResponse(
          '<pre>' +
          'Available commands:\n\n' +
          'welcome          Show the portfolio welcome message\n' +
          'about            About me\n' +
          'experience       Work experience\n' +
          'projects         Featured projects\n' +
          'contributions    Open source contributions\n' +
          'skills           Technical skills\n' +
          'certifications   Certifications\n' +
          'por              Positions of responsibility\n' +
          'awards           Honors & awards\n' +
          'contact          Contact information\n' +
          'socials          Social links\n' +
          'education        Education\n' +
          'resume           Open resume\n' +
          'clear            Clear terminal\n' +
          'help             Show this list\n' +
          '</pre>'
        );
        break;

      case 'about':
        addResponse(
          '<pre>' +
          'Backend & Systems Software Engineer focused on distributed architectures, APIs, and data-intensive applications.\n\n' +
          'I focus on backend systems, distributed architectures, APIs, and data-intensive applications. I am a former Software Engineer Intern at StudyCubs and AK Capital Advisors, a contributor to Prefect FastMCP, and a Smart India Hackathon 2023 National Round Qualifier.' +
          '</pre>'
        );
        break;

      case 'experience':
        addResponse(
          '<pre>' +
          'Software Engineer Intern — <a href="https://www.linkedin.com/company/study-cubs/" target="_blank" rel="noopener">StudyCubs</a>\n' +
          'December 2025 – January 2026 | Remote — Pune, Maharashtra, India\n' +
          '- Reworked a daily health and performance scoring pipeline across 3 input groups: wearable metrics, cognitive-test results, and fitness-profile data to apply updated scoring rules and handle missing inputs.\n' +
          '- Added a JSONB-backed daily score model and migration, then connected persisted scores to AI coaching tools and updated the related service, response schemas, and prompts.\n' +
          '- Updated 2 dashboard endpoints for metrics and insights, refining their responses and scoring behavior for missing cognitive-test results and user fitness-profile inputs.\n\n' +
          'Tech Stack: Python, FastAPI, PostgreSQL, SQLAlchemy, Alembic\n\n\n' +
          'Software Engineer Intern — <a href="https://www.linkedin.com/company/ak-capital-advisors/" target="_blank" rel="noopener">AK Capital Advisors</a>\n' +
          'June 2025 – August 2025 | Remote — Pune, Maharashtra, India\n' +
          '- Implemented mobile and email OTP authentication flows covering 2 verification channels, user registration, and JWT access-token issuance; also added user profile, preference, and referral-code workflows.\n' +
          '- Built credit-card and personal-loan application workflows, including 2 application domains, bank and document mappings, document uploads, admin views, and related Alembic migration repairs.\n' +
          '- Added credit-card catalog loading and popularity ranking, profile-based recommendations, a centralized API error catalog, and Gmail API email delivery with error handling.\n\n' +
          'Tech Stack: FastAPI, PostgreSQL, SQLAlchemy, Alembic, Supabase' +
          '</pre>'
        );
        break;

      case 'projects':
        addResponse(
          '<pre>' +
          'CogniitSearch — Distributed Retrieval-Augmented Search Platform\n' +
          'Links: <a href="https://github.com/kvdhanush06/CogniitSearch" target="_blank" rel="noopener">GitHub</a> | <a href="https://cogniitsearch.allkvd.dev/" target="_blank" rel="noopener">Live Site</a>\n' +
          '[Distributed Retrieval & Streaming Platform]: Coordinates external services and processes queue-backed jobs for search and generation.\n' +
          '- Built a retrieval platform with separate BullMQ queues and workers for search, crawling, and answer generation, with retry handling across the research workflow.\n' +
          '- Implemented Redis caching with a 1-hour search TTL and 24-hour context TTL, alongside query rewriting, streamed answers, citation checks, and multi-turn research workflows.\n\n' +
          'Tech Stack: TypeScript, Node.js, Express.js, Redis, BullMQ, PostgreSQL, Supabase, React, Docker, Nginx\n\n\n' +
          'EduToolsHub — Fault-Tolerant Workflow Automation Platform\n' +
          'Links: <a href="https://github.com/kvdhanush06/EduToolsHub" target="_blank" rel="noopener">GitHub</a> | <a href="https://youtu.be/Fe0io0Mu53A" target="_blank" rel="noopener">Video Demo</a> | <a href="https://edutoolshub.onrender.com/" target="_blank" rel="noopener">Live Site</a>\n' +
          '[Fault-Tolerant Workflow Automation Platform]: Django application combining external service integrations with fallback handling.\n' +
          '- Integrated 4 external service APIs into the Django application, using 5-second request timeouts and fallback results when providers fail.\n' +
          '- Built a server-rendered Django application with input validation and configured application logging.\n\n' +
          'Tech Stack: Django, Python, Requests\n\n\n' +
          'SociaSphere — Social Networking & Feed Platform\n' +
          'Links: <a href="https://github.com/kvdhanush06/SociaSphere" target="_blank" rel="noopener">GitHub</a> | <a href="https://youtu.be/pIHj1mT5XzU" target="_blank" rel="noopener">Video Demo</a> | <a href="https://sociasphere.onrender.com/" target="_blank" rel="noopener">Live Site</a>\n' +
          '[Social Networking & Feed Platform]: Django application for social profiles, feeds, discovery, and real-time communication.\n' +
          '- Built a Django social platform with authenticated profiles, feeds, posts, messaging, communities, notifications, and moderation.\n' +
          '- Implemented cursor-paginated feeds and discovery, with real-time messaging and notifications through Django Channels.\n\n' +
          'Tech Stack: Django, Python, SQLite, HTML/CSS, Pillow' +
          '</pre>'
        );
        break;

      case 'contributions':
      case 'os':
        addResponse(
          '<pre>' +
          '<a href="https://github.com/PrefectHQ/fastmcp" target="_blank" rel="noopener">Prefect — FastMCP</a> (25k+ Stars on GitHub)\n' +
          'Prefect | Open Source Framework\n' +
          '[Open Source Framework Contribution]: Upstream contributions to the primary Python framework implementing the Model Context Protocol (MCP) specification.\n' +
          '- Fixed repeated FastAPI TestClient runs by adding a reusable session-manager wrapper and tests for the non-reentrant Streamable HTTP lifecycle. [PR #3736]\n' +
          '- Fixed OAuth proxy token exchange to preserve verified upstream identity claims in the resulting access token\'s session state. [PR #3750]\n' +
          '- Corrected OpenAPI-to-JSON Schema conversion for nullable fields by including null in enum constraints, aligning generated tool input schemas with OpenAPI 3.0 nullable behavior. [PR #3768]\n\n' +
          'Tech Stack: FastAPI, Pydantic, OAuth2/JWT' +
          '</pre>'
        );
        break;

      case 'skills':
        addResponse(
          '<pre>' +
          'Languages:\n' +
          'Python, JavaScript, TypeScript, SQL, Java, C/C++\n\n' +
          'Frameworks & Libraries:\n' +
          'FastAPI, Express.js, Django, React, SQLAlchemy, Alembic, Pydantic\n\n' +
          'Databases & Messaging:\n' +
          'PostgreSQL, Redis, BullMQ, Supabase\n\n' +
          'Cloud & Infrastructure:\n' +
          'Amazon Web Services (AWS), Oracle Cloud Infrastructure (OCI), Docker, Nginx\n\n' +
          'Tools:\n' +
          'Git, GitHub, Postman' +
          '</pre>'
        );
        break;

      case 'certifications':
      case 'certs':
        addResponse(
          '<pre>' +
          'Oracle\n' +
          'Oracle Cloud Infrastructure 2025 Certified Generative AI Professional — July 2025\n' +
          'Credential: <a href="https://catalog-education.oracle.com/ords/certview/sharebadge?id=9A0A7CC8C8DBBE15A972B3642518E75372D91D22C1E469A9DCBB6D2E2750F162" target="_blank" rel="noopener">View Credential</a>\n\n' +
          'NVIDIA\n' +
          'Building LLM Applications With Prompt Engineering — April 2025\n' +
          'Credential: <a href="https://learn.nvidia.com/certificates?id=fZPQ-F1qQWOVo1SjcbS9wA" target="_blank" rel="noopener">View Credential</a>\n' +
          '</pre>'
        );
        break;

      case 'por':
        addResponse(
          '<pre>' +
          'Co-Lead, Deep Learning & Computer Vision Team\n' +
          'Club: <a href="https://www.linkedin.com/company/machinelearningclubvitap/" target="_blank" rel="noopener">The Machine Learning Club VIT-AP</a>\n' +
          'Timeline: August 2025 – July 2026\n' +
          '- Led a 12-member team developing computer vision and deep learning systems.\n' +
          '- Guided development of GAN-based sketch-to-image models and real-time computer vision pipelines, including training workflow improvements.\n' +
          '- Mentored team members in debugging, model optimization, and engineering practices.\n\n\n' +
          'Tech Stack: Python, TensorFlow, OpenCV, Generative AI, Git\n\n\n' +
          'Member, Deep Learning Team\n' +
          'Club: <a href="https://www.linkedin.com/company/machinelearningclubvitap/" target="_blank" rel="noopener">The Machine Learning Club VIT-AP</a>\n' +
          'Timeline: September 2024 – August 2025\n' +
          '- Implemented real-time computer vision pipelines with OpenCV and PyTorch, with attention to inference workflow efficiency.\n' +
          '- Tuned training processes and applied model optimization techniques.\n\n\n' +
          'Tech Stack: Python, PyTorch, OpenCV, MediaPipe, NumPy, Git\n\n\n' +
          'Member, Research Team\n' +
          'Club: <a href="https://www.linkedin.com/company/machinelearningclubvitap/" target="_blank" rel="noopener">The Machine Learning Club VIT-AP</a>\n' +
          'Timeline: October 2023 – September 2024\n' +
          '- Prepared data preprocessing and feature engineering pipelines to support consistent datasets.\n' +
          '- Benchmarked and evaluated models with Scikit-Learn for comparative performance analysis.\n\n' +
          'Tech Stack: Python, Scikit-Learn, Pandas, Matplotlib, Jupyter, Git' +
          '</pre>'
        );
        break;

      case 'awards':
        addResponse(
          '<pre>' +
          'GATE 2026 Qualified – Computer Science & IT\n' +
          'Issued by Indian Institute of Technology, Guwahati · March 2026\n' +
          '- Qualified GATE 2026 in Computer Science and Information Technology.\n\n\n' +
          'Smart India Hackathon 2025 – National Round Qualifier\n' +
          'Issued by Ministry of Education / VIT-AP · September 2025\n' +
          '- Qualified for the National Round of Smart India Hackathon 2025.\n' +
          '- Contributed to an AI-based agricultural platform providing localized crop insights.\n\n\n' +
          'Smart India Hackathon 2023 – National Round Qualifier (Team Leader)\n' +
          'Issued by Ministry of Education · September 2023\n' +
          '- Qualified for the National Round of Smart India Hackathon 2023 as team leader.\n' +
          '- Led a team building a time-series weather forecasting system with a 7-day prediction horizon.' +
          '</pre>'
        );
        break;

      case 'education':
        addResponse(
          '<pre>' +
          'Bachelor of Technology in Computer Science and Engineering\n' +
          'Vellore Institute of Technology (VIT-AP University), Andhra Pradesh\n' +
          'Timeline: 2023 – 2027\n' +
          'CGPA: 8.47 / 10\n' +
          '</pre>'
        );
        break;

      case 'contact':
        addResponse(
          '<pre>' +
          'Open to: Software Engineering, Backend Engineering, and New Graduate opportunities.\n' +
          'Email: <a href="mailto:kvdhanush06@gmail.com">kvdhanush06@gmail.com</a>\n' +
          'LinkedIn: <a href="https://www.linkedin.com/in/venkata-dhanush-k/" target="_blank" rel="noopener">linkedin.com/in/venkata-dhanush-k</a>' +
          '</pre>'
        );
        break;

      case 'socials':
        addResponse(
          '<pre>' +
          'GitHub: <a href="https://github.com/kvdhanush06" target="_blank" rel="noopener">github.com/kvdhanush06</a>\n' +
          'YouTube: <a href="https://www.youtube.com/@kvdhanush0608" target="_blank" rel="noopener">youtube.com/kvdhanush06</a>\n' +
          'X: <a href="https://x.com/kvdhanush06" target="_blank" rel="noopener">x.com/kvdhanush06</a>\n' +
          'Medium: <a href="https://medium.com/@kvdhanush06" target="_blank" rel="noopener">medium.com/@kvdhanush06</a>\n' +
          'Stack Overflow: <a href="https://stackoverflow.com/users/30895562/venkata-dhanush-kakarlamudi" target="_blank" rel="noopener">Stack Overflow profile</a>' +
          '</pre>'
        );
        break;

      case 'resume':
        addResponse('Opening resume in new tab...');
        window.open('https://drive.google.com/file/d/1NCT6ZCa_HfxCdScqI-1Q2yA6y2c7O-qA/view?usp=sharing', '_blank');
        break;

      case 'clear':
        terminalOutput.innerHTML = '';
        break;

      default:
        addResponse(
          "Command not found: '" + escapeHtml(cmd) + "'. Type 'help' for available commands."
        );
    }
  }
})();
