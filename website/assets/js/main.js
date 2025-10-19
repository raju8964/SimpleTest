(function () {
  const themeToggle = document.getElementById('toggle-theme');
  const navToggle = document.querySelector('.nav-toggle');
  const siteNav = document.getElementById('site-nav');
  const yearSpan = document.getElementById('year');

  // Year in footer
  if (yearSpan) {
    yearSpan.textContent = String(new Date().getFullYear());
  }

  // Persisted theme
  const prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'light' || (!savedTheme && prefersLight)) {
    document.documentElement.classList.add('light');
  }

  function toggleTheme() {
    const isLight = document.documentElement.classList.toggle('light');
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
    if (themeToggle) {
      themeToggle.setAttribute('aria-pressed', String(isLight));
    }
  }

  function toggleNav() {
    const isOpen = siteNav.classList.toggle('open');
    navToggle?.setAttribute('aria-expanded', String(isOpen));
  }

  themeToggle?.addEventListener('click', toggleTheme);
  navToggle?.addEventListener('click', toggleNav);
})();
