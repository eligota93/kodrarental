
(() => {
  const menuBtn = document.querySelector('.menu-toggle');
  const mobileMenu = document.querySelector('.mobile-menu');
  const closeMenu = () => {
    if (!menuBtn || !mobileMenu) return;
    menuBtn.classList.remove('is-open');
    menuBtn.setAttribute('aria-expanded','false');
    menuBtn.setAttribute('aria-label','Hap menunë');
    mobileMenu.classList.remove('is-open');
    mobileMenu.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
  };
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      const open = !mobileMenu.classList.contains('is-open');
      menuBtn.classList.toggle('is-open', open);
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.setAttribute('aria-label', open ? 'Mbyll menunë' : 'Hap menunë');
      mobileMenu.classList.toggle('is-open', open);
      mobileMenu.setAttribute('aria-hidden', String(!open));
      document.body.style.overflow = open ? 'hidden' : '';
    });
    mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
    window.addEventListener('resize', () => { if (window.innerWidth >= 1024) closeMenu(); });
  }

  document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());

  const today = new Date();
  const y = today.getFullYear();
  const m = String(today.getMonth()+1).padStart(2,'0');
  const d = String(today.getDate()).padStart(2,'0');
  const minDate = `${y}-${m}-${d}`;
  document.querySelectorAll('input[type="date"]').forEach(input => input.min = minDate);

  const openWhatsApp = (message) => {
    const url = `https://wa.me/355695194791?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener');
  };

  document.querySelectorAll('.wa-booking-form').forEach(form => {
    form.addEventListener('submit', event => {
      event.preventDefault();
      const status = form.querySelector('.form-message');
      const data = new FormData(form);
      const pickup = data.get('pickup');
      const dropoff = data.get('dropoff');
      if (!pickup || !dropoff) {
        status.textContent = 'Ju lutemi zgjidhni datën e marrjes dhe të kthimit.';
        return;
      }
      if (dropoff < pickup) {
        status.textContent = 'Data e kthimit duhet të jetë pas datës së marrjes.';
        return;
      }
      status.textContent = '';
      const vehicle = data.get('vehicle') || form.dataset.vehicle || 'Një makinë';
      const location = data.get('location') || 'Për t’u konfirmuar';
      const name = data.get('name');
      const phone = data.get('phone');
      const email = data.get('email');
      const note = data.get('message');
      let message = `Përshëndetje Kodra Rental,\n\nJam i interesuar të rezervoj ${vehicle}.\n\nData e marrjes: ${pickup}\nData e kthimit: ${dropoff}\nLokacioni i marrjes: ${location}`;
      if (name) message += `\nEmri: ${name}`;
      if (phone) message += `\nTelefoni: ${phone}`;
      if (email) message += `\nEmail: ${email}`;
      if (note) message += `\nMesazhi: ${note}`;
      message += `\n\nA është makina e lirë për këto data?`;
      openWhatsApp(message);
    });
  });

  document.querySelectorAll('.faq-question').forEach(button => {
    button.addEventListener('click', () => {
      const item = button.closest('.faq-item');
      const isOpen = item.classList.toggle('open');
      button.setAttribute('aria-expanded', String(isOpen));
    });
  });

  const track = document.querySelector('.reviews-track');
  if (track) {
    document.querySelector('[data-slider="prev"]')?.addEventListener('click', () => track.scrollBy({left: -track.clientWidth * .86, behavior:'smooth'}));
    document.querySelector('[data-slider="next"]')?.addEventListener('click', () => track.scrollBy({left: track.clientWidth * .86, behavior:'smooth'}));
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      let timer = setInterval(() => {
        const nearEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 12;
        track.scrollTo({left: nearEnd ? 0 : track.scrollLeft + track.clientWidth * .86, behavior:'smooth'});
      }, 4800);
      track.addEventListener('pointerenter', () => clearInterval(timer), {once:true});
    }
  }

  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const obs = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); obs.unobserve(entry.target); }
    }), {threshold:.12});
    revealEls.forEach(el => obs.observe(el));
  } else revealEls.forEach(el => el.classList.add('visible'));
})();
