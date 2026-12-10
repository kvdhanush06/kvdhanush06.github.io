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
    'help', 'welcome', 'intro', 'about', 'experience', 'projects', 'contributions', 'skills',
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
          'intro            Show the hero introduction and rotating roles\n' +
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

      case 'intro':
        addResponse(
          '<pre>' +
          'Hello, I\'m Venkata Dhanush Kakarlamudi\n' +
          'Backend & Systems Software Engineer focused on distributed architectures, APIs, and data-intensive applications.\n' +
          'Python & FastAPI Engineer\n' +
          'Distributed Systems Engineer\n' +
          'Open Source Contributor @ Prefect FastMCP' +
          '</pre>'
        );
        break;

      case 'about':
        addResponse(
          '<pre>' +
          'About Me\n' +
          'Backend & Systems Software Engineer focused on distributed architectures, APIs, and data-intensive applications. Former Software Engineer Intern at StudyCubs and AK Capital Advisors; open-source contributor to Prefect FastMCP.' +
          '</pre>'
        );
        break;

      case 'experience':
        addResponse(
          '<pre>' +
          'Work Experience\n' +
          'Software Engineer Intern\n' +
          'December 2025 – January 2026\n' +
          'StudyCubs\n' +
          'Remote — Pune, Maharashtra, India\n' +
          'Reworked a daily health and performance scoring pipeline across 3 input groups: wearable metrics, cognitive-test results, and fitness-profile data to apply updated scoring rules and handle missing inputs.\n' +
          'Added a JSONB-backed daily score model and migration, then connected persisted scores to AI coaching tools and updated the related service, response schemas, and prompts.\n' +
          'Updated 2 dashboard endpoints for metrics and insights, refining their responses and scoring behavior for missing cognitive-test results and user fitness-profile inputs.\n' +
          'Tech Stack: Python, FastAPI, PostgreSQL, SQLAlchemy, Alembic\n' +
          '\n' +
          'Software Engineer Intern\n' +
          'June 2025 – August 2025\n' +
          'AK Capital Advisors\n' +
          'Remote — Pune, Maharashtra, India\n' +
          'Added mobile OTP login and registration endpoints and email OTP registration verification endpoints, with JWT access-token issuance and user profile, preference, and referral-code workflows.\n' +
          'Built credit-card and personal-loan application workflows, including 2 application domains, bank and document mappings, document uploads, admin views, and related Alembic migration repairs.\n' +
          'Added credit-card catalog loading and popularity ranking, profile-based recommendations, and a centralized API error catalog.\n' +
          'Tech Stack: Python, FastAPI, PostgreSQL, SQLAlchemy, Alembic, Supabase\n' +
          '</pre>'
        );
        break;

      case 'projects':
        addResponse(
          '<pre>' +
          'Featured Projects\n' +
          'CogniitSearch\n' +
          'Built a retrieval pipeline with 3 BullMQ workflow queues for search, crawling, and answer generation, with retry handling.\n' +
          'Implemented Redis caching with a 1-hour search TTL and 24-hour context TTL, alongside query rewriting, streamed answers, citation checks, and multi-turn research workflows.\n' +
          'Tech Stack: TypeScript, Node.js, Express.js, Redis, BullMQ, PostgreSQL, Supabase, React, Docker, Nginx\n' +
          'Live: https://cogniitsearch.allkvd.dev/\n' +
          'Repository: https://github.com/kvdhanush06/CogniitSearch\n' +
          '\n' +
          'EduToolsHub\n' +
          'Integrated 4 external learning-resource providers with 5-second request timeouts and provider-isolated failure handling that preserves results from available sources.\n' +
          'Built a server-rendered Django application with input validation and configured application logging.\n' +
          'Tech Stack: Django, Python, Requests\n' +
          'Live: https://edutoolshub.allkvd.dev/\n' +
          'Alternate live: https://edutoolshub.onrender.com/\n' +
          'Repository: https://github.com/kvdhanush06/EduToolsHub\n' +
          'Demo: https://youtu.be/Fe0io0Mu53A\n' +
          '\n' +
          'SociaSphere\n' +
          'Built a Django social platform with authenticated profiles, feeds, posts, messaging, communities, notifications, and moderation.\n' +
          'Implemented cursor-paginated feeds with 15 posts per page and real-time messaging and notifications through Django Channels.\n' +
          'Tech Stack: Django, Python, SQLite, HTML/CSS, Pillow\n' +
          'Live: https://sociasphere.allkvd.dev/\n' +
          'Repository: https://github.com/kvdhanush06/SociaSphere\n' +
          'Demo: https://youtu.be/pIHj1mT5XzU\n' +
          '\n' +
          'TermsGuard\n' +
          'Built a consent-driven browser extension and local URL analyzer for reviewing Terms of Service and Privacy Policies, with local analysis and optional hosted AI.\n' +
          'Added plain-language summaries, clause categories, evidence quotes, extraction-limit details, and saved-policy comparisons, with browser-local report history capped at 50 entries.\n' +
          'Tech Stack: JavaScript, HTML, CSS, WebExtensions APIs, Node.js\n' +
          'Live: https://termsguard.allkvd.dev/\n' +
          'Repository: https://github.com/kvdhanush06/TermsGuard\n' +
          '\n' +
          'AI Tools Directory\n' +
          'Built a searchable static directory for discovering AI tools by category, audience, and use case, with tool details, comparisons, alternatives, and practical guides.\n' +
          'Added structured metadata, a sitemap, crawler directives, and claim-freshness information for search and machine-readable discovery.\n' +
          'Tech Stack: Astro, TypeScript, JavaScript, HTML, CSS, Netlify\n' +
          'Live: https://aitoolsdirectory.allkvd.dev/\n' +
          'Repository: https://github.com/kvdhanush06/ai-tools-directory\n' +
          '\n' +
          'Droply\n' +
          'Built a browser-based transfer tool for files, folders, and text using WebRTC DataChannels, with WebSocket signaling and configured TURN connectivity for networks that require a relay.\n' +
          'Added receiver consent, optional password-protected encryption, 16 KiB chunks, supported reconnection recovery, and SHA-256 file-integrity verification.\n' +
          'Tech Stack: React, TypeScript, Node.js, WebSocket, WebRTC, Vite, Docker\n' +
          'Live: https://droply.allkvd.dev/\n' +
          'Repository: https://github.com/kvdhanush06/Droply\n' +
          '\n' +
          '</pre>'
        );
        break;

      case 'contributions':
      case 'os':
        addResponse(
          '<pre>' +
          'Open Source Contributions\n' +
          '<a href="https://github.com/PrefectHQ/fastmcp" target="_blank" rel="noopener">Prefect — FastMCP</a> (25k+ Stars on GitHub)\n' +
          'Prefect\n' +
          'Open Source Framework\n' +
          '[Open Source Framework Contribution]: Upstream contributions to the primary Python framework implementing the Model Context Protocol (MCP) specification.\n' +
          '\nFixed repeated FastAPI TestClient runs by adding a reusable session-manager wrapper and tests for the non-reentrant Streamable HTTP lifecycle. [PR #3736]\n' +
          'Fixed OAuth proxy token exchange to preserve verified upstream identity claims in the resulting access token\'s session state. [PR #3750]\n' +
          'Corrected OpenAPI-to-JSON Schema conversion for nullable fields by including null in enum constraints, aligning generated tool input schemas with OpenAPI 3.0 nullable behavior. [PR #3768]\n' +
          'Python\nFastAPI\nPydantic\nOAuth2/JWT' +
          '</pre>'
        );
        break;

      case 'skills':
        addResponse(
          '<pre>' +
          'Technical Skills\n' +
          'Languages\n' +
          'Python\n' +
          'JavaScript\n' +
          'TypeScript\n' +
          'SQL\n' +
          'Java\n' +
          'C/C++\n' +
          '\n' +
          'Frameworks & Libraries\n' +
          'FastAPI\n' +
          'Express.js\n' +
          'Django\n' +
          'React\n' +
          'SQLAlchemy\n' +
          'Alembic\n' +
          'Pydantic\n' +
          '\n' +
          'Runtime & Protocols\n' +
          'Node.js\n' +
          'OAuth2/JWT\n' +
          'WebSocket\n' +
          'WebRTC\n' +
          '\n' +
          'Databases & Messaging\n' +
          'PostgreSQL\n' +
          'Redis\n' +
          'BullMQ\n' +
          'Supabase\n' +
          '\n' +
          'Cloud & Infrastructure\n' +
          'Amazon Web Services (AWS)\n' +
          'Oracle Cloud Infrastructure (OCI)\n' +
          'Docker\n' +
          'Nginx\n' +
          '\n' +
          'Tools\n' +
          'Git\n' +
          'GitHub\n' +
          'Postman\n' +
          'Vite\n' +
          '</pre>'
        );
        break;

      case 'certifications':
      case 'certs':
        addResponse(
          '<pre>' +
          'Certifications\n' +
          'Oracle\n' +
          'Oracle Cloud Infrastructure 2025 Certified Generative AI Professional\n' +
          'July 2025\n' +
          '<a href="https://catalog-education.oracle.com/ords/certview/sharebadge?id=9A0A7CC8C8DBBE15A972B3642518E75372D91D22C1E469A9DCBB6D2E2750F162" target="_blank" rel="noopener">View Credential →</a>\n\n' +
          'NVIDIA\n' +
          'Building LLM Applications With Prompt Engineering\n' +
          'April 2025\n' +
          '<a href="https://learn.nvidia.com/certificates?id=fZPQ-F1qQWOVo1SjcbS9wA" target="_blank" rel="noopener">View Credential →</a>\n' +
          '</pre>'
        );
        break;

      case 'por':
        addResponse(
          '<pre>' +
          'Positions of Responsibility\n' +
          'Co-Lead, Deep Learning & Computer Vision Team\n' +
          'August 2025 – July 2026\n' +
          'The Machine Learning Club VIT-AP\n' +
          'Amaravati, Andhra Pradesh, India\n' +
          'Led a 12-member team developing computer vision and deep learning systems.\n' +
          'Guided development of GAN-based sketch-to-image models and real-time computer vision pipelines, including training workflow improvements.\n' +
          'Mentored team members in debugging, model optimization, and engineering practices.\n' +
          'Python\nTensorFlow\nOpenCV\nGenerative AI\nGit\n' +
          'Member, Deep Learning Team\n' +
          'September 2024 – August 2025\n' +
          'The Machine Learning Club VIT-AP\n' +
          'Amaravati, Andhra Pradesh, India\n' +
          'Implemented real-time computer vision pipelines with OpenCV and PyTorch, with attention to inference workflow efficiency.\n' +
          'Tuned training processes and applied model optimization techniques.\n' +
          'Python\nPyTorch\nOpenCV\nMediaPipe\nNumPy\nGit\n' +
          'Member, Research Team\n' +
          'October 2023 – September 2024\n' +
          'The Machine Learning Club VIT-AP\n' +
          'Amaravati, Andhra Pradesh, India\n' +
          'Prepared data preprocessing and feature engineering pipelines to support consistent datasets.\n' +
          'Benchmarked and evaluated models with Scikit-Learn for comparative performance analysis.\n' +
          'Python\nScikit-Learn\nPandas\nMatplotlib\nJupyter\nGit' +
          '</pre>'
        );
        break;

      case 'awards':
        addResponse(
          '<pre>' +
          'Honors & Awards\n' +
          'GATE 2026 Qualified – Computer Science & IT\n' +
          'Issued by Indian Institute of Technology, Guwahati · March 2026\n' +
          'Qualified GATE 2026 in Computer Science and Information Technology.\n\n' +
          'Smart India Hackathon 2025 – National Round Qualifier\n' +
          'Issued by Ministry of Education / VIT-AP · September 2025\n' +
          'Qualified for the National Round of Smart India Hackathon 2025.\n' +
          'Contributed to an AI-based agricultural platform providing localized crop insights.\n\n' +
          'Smart India Hackathon 2023 – National Round Qualifier (Team Leader)\n' +
          'Issued by Ministry of Education · September 2023\n' +
          'Qualified for the National Round of Smart India Hackathon 2023 as team leader.\n' +
          'Led a team building a time-series weather forecasting system with a 7-day prediction horizon.' +
          '</pre>'
        );
        break;

      case 'education':
        addResponse(
          '<pre>' +
          'Education\n' +
          'Bachelor of Technology in Computer Science and Engineering\n' +
          'Vellore Institute of Technology (VIT-AP University), Andhra Pradesh · 2023 – 2027\n' +
          'CGPA: 8.47 / 10\n' +
          '</pre>'
        );
        break;

      case 'contact':
        addResponse(
          '<pre>' +
          'Contact Me\n' +
          'Open to Software Engineering, Backend Engineering, and New Graduate opportunities. Feel free to reach out!\n\n' +
          '<a href="mailto:kvdhanush06@gmail.com">kvdhanush06@gmail.com</a>\n' +
          '<a href="https://www.linkedin.com/in/venkata-dhanush-k/" target="_blank" rel="noopener">LinkedIn</a>' +
          '</pre>'
        );
        break;

      case 'socials':
        addResponse(
          '<pre>' +
          'Socials\n' +
          '<a href="https://github.com/kvdhanush06" target="_blank" rel="noopener">GitHub</a>\n' +
          '<a href="https://x.com/kvdhanush06" target="_blank" rel="noopener">X (Twitter)</a>\n' +
          '<a href="https://www.youtube.com/@kvdhanush0608" target="_blank" rel="noopener">YouTube</a>\n' +
          '<a href="https://stackoverflow.com/users/30895562/venkata-dhanush-kakarlamudi" target="_blank" rel="noopener">Stack Overflow</a>\n' +
          '<a href="https://medium.com/@kvdhanush06" target="_blank" rel="noopener">Medium</a>' +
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
