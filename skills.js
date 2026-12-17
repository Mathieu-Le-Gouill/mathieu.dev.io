/* ============================================================
   Tech Stack: data-driven skills with logos, levels,
   hover popovers (descriptor + sub-skills + project link).
   ============================================================ */
(function () {
  const REPO = 'https://github.com/Mathieu-Le-Gouill/';

  // bar length is derived from the level, so it never looks arbitrary
  const LEVELS = { expert: 85, proficient: 65, familiar: 50, learning: 35 };

  // inline fallback icons for skills without a brand logo
  const ICONS = {
    generative: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4"/><circle cx="12" cy="12" r="3.2" fill="currentColor" stroke="none"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></svg>',
    rag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/></svg>'
  };

  const CARDS = [
    {
      title: 'Agentic AI / LLM',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="19" r="2.5"/><circle cx="19" cy="19" r="2.5"/><path d="M12 7.5v4M12 11.5 6.4 17M12 11.5l5.6 5.5M7.5 19h9"/></svg>',
      skills: [
        { name: 'LangChain / LangGraph', slug: 'langchain', level: 'expert',
          desc: 'Orchestrating LLM agents & multi-agent workflows.',
          subs: ['Multi-agent', 'Tool calling', 'State graphs', 'Handoffs'],
          project: { label: 'Agent-Platform', url: REPO + 'Agent-Platform' } },
        { name: 'Langfuse · Tracing', slug: 'langfuse', level: 'proficient',
          desc: 'Observability for agents & LLM workflows in production.',
          subs: ['Langfuse', 'LangSmith', 'Traces', 'Cost & latency'],
          context: 'Used @ IMIOS · Crédit Mutuel Arkéa' },
        { name: 'Guardrails & Evals', icon: 'shield', level: 'proficient',
          desc: 'Making agent behaviour safe, measurable and reliable.',
          subs: ['Input / output guardrails', 'Eval suites', 'LLM evaluation', 'Fine-tuning'],
          project: { label: 'Agent-Platform', url: REPO + 'Agent-Platform' } },
        { name: 'RAG', icon: 'rag', level: 'expert',
          desc: 'Retrieval-augmented pipelines over private data.',
          subs: ['Vector stores', 'Embeddings', 'FastAPI', 'Docker'],
          project: { label: 'LangChain_RAG', url: REPO + 'LangChain_RAG' } },
        { name: 'MCP', slug: 'modelcontextprotocol', level: 'proficient',
          desc: 'Model Context Protocol tools & integrations.',
          subs: ['Tool servers', 'Providers', 'Integrations'],
          project: { label: 'Agent-Platform', url: REPO + 'Agent-Platform' } }
      ]
    },
    {
      title: 'Machine / Deep Learning',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5a3 3 0 1 0-5.9.6A3 3 0 0 0 4 11a3 3 0 0 0 1.5 5.6A3 3 0 0 0 12 19m0-14a3 3 0 1 1 5.9.6A3 3 0 0 1 20 11a3 3 0 0 1-1.5 5.6A3 3 0 0 1 12 19m0-14v14"/></svg>',
      skills: [
        { name: 'PyTorch', slug: 'pytorch', level: 'expert',
          desc: 'My primary framework for building & training models.',
          subs: ['nn.Module', 'Autograd', 'DDP', 'CUDA'],
          project: { label: 'Transformer-EN-FR', url: REPO + 'Transformer-EN-FR' } },
        { name: 'Transformers', slug: 'huggingface', level: 'proficient',
          desc: 'Attention architectures implemented from scratch.',
          subs: ['Multi-Head Attention', 'BERT', 'CamemBERT', 'Tokenizers'],
          project: { label: 'Transformer-EN-FR', url: REPO + 'Transformer-EN-FR' } },
        { name: 'Scikit-learn', slug: 'scikitlearn', level: 'proficient',
          desc: 'Classical ML & regression modelling.',
          subs: ['Pipelines', 'Regression', 'Model selection'],
          context: 'Used @ InterDigital' },
        { name: 'NumPy / Pandas', slug: 'pandas', level: 'proficient',
          desc: 'Data wrangling & numerical computing.',
          subs: ['NumPy', 'Pandas', 'TensorFlow', 'Data versioning'],
          context: 'Used @ InterDigital' },
        { name: 'Generative Models', icon: 'generative', level: 'proficient',
          desc: 'Autoencoders & latent generative models.',
          subs: ['VAE', 'β-VAE', 'VQ-VAE', 'Image reconstruction'],
          project: { label: 'VQ-VAE', url: REPO + 'Vector_Quantized_Variational_Autoencoder' } }
      ]
    },
    {
      title: 'Languages & Systems',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
      skills: [
        { name: 'C++', slug: 'cplusplus', level: 'expert',
          desc: 'Modern C++ for high-performance compute & apps.',
          subs: ['C++23', 'Variadic templates', 'Header-only', 'Qt'],
          project: { label: 'Deep_Library_Cpp', url: REPO + 'Deep_Library_Cpp' } },
        { name: 'Python', slug: 'python', level: 'expert',
          desc: 'Daily language for agents, ML, tooling & APIs.',
          subs: ['asyncio', 'Pydantic', 'typing', 'pytest'],
          project: { label: 'Agent-Platform', url: REPO + 'Agent-Platform' } },
        { name: 'SIMD / CUDA', slug: 'nvidia', level: 'proficient',
          desc: 'Low-level vectorisation for CPU, GPU basics.',
          subs: ['SSE2', 'AVX2', 'AVX-512', 'CUDA (basics)'],
          project: { label: 'Deep_Library_Cpp', url: REPO + 'Deep_Library_Cpp' } },
        { name: 'Java / C', slug: 'openjdk', level: 'proficient',
          desc: 'Systems & Android application development.',
          subs: ['Android', 'JNI', 'Embedded'],
          context: 'Used @ InterDigital · Genesys' },
        { name: 'Rust', slug: 'rust', level: 'familiar',
          desc: 'Memory-safe systems & security programming.',
          subs: ['Ownership', 'Cargo', 'OAuth2', 'JWT'],
          project: { label: 'OAuth2-Rust', url: REPO + 'OAuth2-Rust' } }
      ]
    },
    {
      title: 'Infrastructure / MLOps',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="6" rx="1.5"/><rect x="2" y="15" width="20" height="6" rx="1.5"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>',
      skills: [
        { name: 'Docker', slug: 'docker', level: 'proficient',
          desc: 'Containerising models & services.',
          subs: ['Compose', 'Multi-stage builds', 'Images'],
          project: { label: 'LangChain_RAG', url: REPO + 'LangChain_RAG' } },
        { name: 'FastAPI / Flask', slug: 'fastapi', level: 'proficient',
          desc: 'Serving models as clean REST APIs.',
          subs: ['Uvicorn', 'Pydantic', 'REST', 'TOCK'],
          project: { label: 'LangChain_RAG', url: REPO + 'LangChain_RAG' } },
        { name: 'Cloud · GCP / Azure / AWS', slug: 'googlecloud', level: 'familiar',
          desc: 'Deploying & evaluating models in the cloud.',
          subs: ['Google Cloud', 'Azure ML', 'AWS'],
          context: 'Used @ Crédit Mutuel Arkéa · InterDigital' },
        { name: 'Git / CMake', slug: 'git', level: 'expert',
          desc: 'Version control & C++ build systems.',
          subs: ['Git', 'CMake', 'Make', 'CI'],
          project: { label: 'Deep_Library_Cpp', url: REPO + 'Deep_Library_Cpp' } },
        { name: 'Kubernetes / CI', slug: 'kubernetes', level: 'familiar',
          desc: 'Orchestration & continuous delivery.',
          subs: ['K8s', 'Jenkins', 'CI/CD'],
          context: 'Used @ Crédit Mutuel Arkéa' }
      ]
    }
  ];

  const LOGO_TINT = 'e6e9f0';
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const lvlLabel = l => l.charAt(0).toUpperCase() + l.slice(1);

  function logoHTML(s) {
    const letter = esc(s.name.replace(/[^A-Za-z]/, '').charAt(0) || '#');
    if (s.icon && ICONS[s.icon]) {
      return `<span class="sk-logo svg-logo">${ICONS[s.icon]}</span>`;
    }
    const src = `https://cdn.simpleicons.org/${s.slug}/${LOGO_TINT}`;
    // monogram shows by default; the brand logo replaces it only once it
    // actually loads, so we degrade gracefully offline / when blocked.
    return `<span class="sk-logo">` +
      `<span class="mono">${letter}</span>` +
      `<img src="${src}" alt="" loading="lazy" draggable="false" ` +
      `onload="this.closest('.sk-logo').classList.add('imgok')">` +
      `</span>`;
  }

  function rowHTML(s, idx) {
    const w = LEVELS[s.level];
    const subs = (s.subs || []).map(t => `<span>${esc(t)}</span>`).join('');
    const tail = s.project
      ? `<span class="pop-proj">View project · ${esc(s.project.label)}
           <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M7 7h10v10"/></svg></span>`
      : `<span class="pop-ctx">${esc(s.context || '')}</span>`;
    const inner = `
        <div class="sk-main">
          ${logoHTML(s)}
          <span class="sk-name">${esc(s.name)}</span>
          <span class="sk-level">${lvlLabel(s.level)}</span>
        </div>
        <div class="skill-track"><div class="skill-fill" data-w="${w}" style="width:${w}%"></div></div>
        <div class="popover" role="tooltip">
          <p class="pop-desc">${esc(s.desc)}</p>
          <div class="pop-subs">${subs}</div>
          ${tail}
        </div>`;
    // whole row is the link when there's a project, so the popover can be a
    // pure (pointer-transparent) hover hint that never blocks vertical movement
    if (s.project) {
      return `<a class="skill-row has-link lvl-${s.level}" href="${s.project.url}" target="_blank" rel="noopener">${inner}</a>`;
    }
    return `<div class="skill-row lvl-${s.level}" tabindex="0">${inner}</div>`;
  }

  function cardHTML(card, ci) {
    const rows = card.skills.map(rowHTML).join('');
    const delay = ci === 0 ? '' : ci === 1 ? ' d2' : ' d3';
    return `
      <div class="skill-card reveal${delay}">
        <div class="head">
          <span class="ic">${card.icon}</span>
          <h3>${esc(card.title)}</h3>
        </div>
        <div class="skill-rows">${rows}</div>
      </div>`;
  }

  const grid = document.getElementById('skillsGrid');
  if (grid) grid.innerHTML = CARDS.map(cardHTML).join('');
})();
