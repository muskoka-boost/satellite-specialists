(() => {
  document.documentElement.classList.add('js');

  // Intro plays once per visit, not on every page load.
  const intro = document.querySelector('.cinema-intro');
  if (intro) {
    try {
      if (sessionStorage.getItem('introSeen')) intro.remove();
      else sessionStorage.setItem('introSeen', '1');
    } catch { /* storage blocked: just play it */ }
  }

  // Mobile menu.
  const top = document.querySelector('.top');
  const menuBtn = document.querySelector('.menu-btn');
  if (top && menuBtn) {
    menuBtn.addEventListener('click', () => {
      const open = top.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
  }

  // Reveal photos + booster as they enter (content is visible without JS).
  const targets = document.querySelectorAll('.reveal, .booster');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
    targets.forEach((t) => io.observe(t));
  } else {
    targets.forEach((t) => t.classList.add('in'));
  }

  const yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();

  // ---- Contact page only ----
  const form = document.getElementById('msg-form');
  if (!form) return;

  // contact.html?service=Starlink%20install preselects the service.
  const want = new URLSearchParams(location.search).get('service');
  if (want) {
    const opt = [...form.service.options].find((o) => o.text.toLowerCase() === want.toLowerCase());
    if (opt) form.service.value = opt.text;
  }

  // Form writes a text message; nothing is sent to a server.
  const out = document.getElementById('form-out');
  const msg = document.getElementById('form-msg');
  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const d = new FormData(form);
    const name = (d.get('name') || '').trim();
    const nameInput = form.elements.namedItem('name');
    if (!name) { nameInput.focus(); nameInput.setAttribute('aria-invalid', 'true'); return; }
    nameInput.removeAttribute('aria-invalid');
    const lines = [
      `Hi Satellite Specialists, this is ${name}.`,
      `I need: ${d.get('service')}.`,
      d.get('town') ? `Location: ${d.get('town').trim()}.` : '',
      d.get('water') ? 'It is a water-access / island property.' : '',
      d.get('details') ? d.get('details').trim() : ''
    ].filter(Boolean);
    const text = lines.join('\n');
    msg.value = text;
    out.hidden = false;
    const mobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    if (mobile) window.location.href = 'sms:+14372251540?body=' + encodeURIComponent(text);
  });
  document.getElementById('copy-msg').addEventListener('click', async (e) => {
    try { await navigator.clipboard.writeText(msg.value); e.target.textContent = 'Copied'; }
    catch { msg.select(); }
  });
})();
