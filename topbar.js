// ============================================
// JARVIS — topbar.js (v3, estilo glassmorphism)
// ============================================

(function () {
  const PAGES = [
    { href: 'index.html', icon: 'ti-home', label: 'Hoy' },
    { href: 'gym.html', icon: 'ti-barbell', label: 'Entreno' },
    { href: 'meals.html', icon: 'ti-salad', label: 'Comidas' },
    { href: 'finance.html', icon: 'ti-coin', label: 'Finanzas' },
    { href: 'progress.html', icon: 'ti-chart-line', label: 'Progreso' },
    { href: 'mentor.html', icon: 'ti-message-circle', label: 'Mentor' }
  ];

  const currentPage = location.pathname.split('/').pop() || 'index.html';

  function injectHeader() {
    const header = document.createElement('header');
    header.className = 'jv-header';
    const hour = new Date().getHours();
    const greet = hour < 12 ? 'Buenos días' : hour < 19 ? 'Buenas tardes' : 'Buenas noches';
    header.innerHTML = `
      <div class="jv-brand">
        <div class="jv-brand-mark">J</div>
        <div class="jv-brand-name">Jarvis</div>
      </div>
      <div class="jv-greeting"><strong>Sr. Sotomayor</strong>${greet}</div>
    `;
    document.body.insertBefore(header, document.body.firstChild);
  }

  function injectNav() {
    const nav = document.createElement('nav');
    nav.className = 'nav-bottom';
    nav.innerHTML = PAGES.map(p => `
      <a href="${p.href}" class="nav-item ${currentPage === p.href ? 'active' : ''}">
        <i class="ti ${p.icon}" aria-hidden="true"></i><span>${p.label}</span>
      </a>
    `).join('');
    document.body.appendChild(nav);
  }

  function init() {
    injectHeader();
    injectNav();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
