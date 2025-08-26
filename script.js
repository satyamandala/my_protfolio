// Basic interactivity and data rendering for portfolio (client-side only)

document.addEventListener('DOMContentLoaded', () => {
  // Dynamic year
  document.getElementById('year').textContent = new Date().getFullYear();

  // Simple mobile nav toggle
  const navToggle = document.getElementById('navToggle');
  navToggle?.addEventListener('click', () => {
    const nav = document.querySelector('.nav');
    nav?.classList.toggle('open');
    navToggle.classList.toggle('open');
    if (nav.classList.contains('open')) {
      nav.style.display = 'flex';
      nav.style.flexDirection = 'column';
      nav.style.padding = '1rem';
      nav.style.background = 'linear-gradient(180deg, rgba(11,16,32,0.95), rgba(11,16,32,0.95))';
    } else {
      nav.style.removeProperty('display');
      nav.style.removeProperty('padding');
      nav.style.removeProperty('background');
    }
  });

  // Typing animation in terminal card
  const typing = document.querySelector('.typing');
  if (typing) {
    const text = typing.dataset.text || typing.textContent || '';
    let i = 0;
    typing.textContent = '';
    const speed = 28;
    (function type() {
      if (i <= text.length) {
        typing.textContent = text.slice(0, i);
        i++;
        setTimeout(type, speed);
      } else {
        // small blink then restart
        setTimeout(() => { i = 0; typing.textContent = ''; setTimeout(type, 600); }, 3000);
      }
    })();
  }

  // Sample skills data; modify as needed
  const skills = [
    { name: 'Prompt Design', level: 92 },
    { name: 'Conversational UX', level: 86 },
    { name: 'LLM Evaluation', level: 82 },
    { name: 'Prototype JS', level: 78 },
    { name: 'Embedding Search', level: 70 }
  ];

  const skillsGrid = document.querySelector('.skills-grid');
  skills.forEach(s => {
    const div = document.createElement('div');
    div.className = 'skill';
    div.innerHTML = `
      <h4>${escapeHtml(s.name)}</h4>
      <div class="progress" aria-hidden="true"><i style="width:0%"></i></div>
      <div class="muted small" style="margin-top:.6rem">${s.level}%</div>
    `;
    skillsGrid.appendChild(div);

    // animate fill
    setTimeout(() => {
      div.querySelector('i').style.width = s.level + '%';
    }, 150);
  });

  // Sample projects data
  const projects = [
    {
      title: 'Prompt Lab',
      tag: 'tooling',
      desc: 'A web app for testing and versioning prompts with A/B evaluation and metric tracking.',
      url: '#'
    },
    {
      title: 'Conversational Flow Designer',
      tag: 'prototype',
      desc: 'Visual designer for branching conversational prompts and system messages.',
      url: '#'
    },
    {
      title: 'Smart Prompt Templates',
      tag: 'library',
      desc: 'A curated template library for product flows, content generation, and QA.',
      url: '#'
    }
  ];

  const projectsGrid = document.getElementById('projectsGrid');
  projects.forEach(p => {
    const card = document.createElement('a');
    card.className = 'project-card';
    card.href = p.url;
    card.target = '_blank';
    card.rel = 'noopener noreferrer';
    card.innerHTML = `
      <span class="tag">${escapeHtml(p.tag)}</span>
      <h3>${escapeHtml(p.title)}</h3>
      <p>${escapeHtml(p.desc)}</p>
    `;
    projectsGrid.appendChild(card);
  });

  // Contact form - client side
  const form = document.getElementById('contactForm');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const status = document.getElementById('formStatus');
    status.textContent = 'Preparing message… (this is a demo form; integrate your backend to actually send).';
    // simulate success
    setTimeout(() => {
      status.textContent = 'Message prepared. (Demo mode — no network request).';
      form.reset();
    }, 800);
  });

  // Smooth scrolling for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const targetId = a.getAttribute('href').slice(1);
      if (!targetId) return;
      const el = document.getElementById(targetId);
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // small helper to escape text in DOM
  function escapeHtml(str) {
    return String(str).replace(/[&<>"]/g, (m) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
  }
});
