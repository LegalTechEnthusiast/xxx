(() => {
  'use strict';

  document.getElementById('year').textContent = new Date().getFullYear();

  /* ---------- nav scroll state ---------- */
  const nav = document.getElementById('siteNav');
  const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 24);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- mobile menu ---------- */
  const burger = document.getElementById('navBurger');
  const mobile = document.getElementById('navMobile');
  burger.addEventListener('click', () => {
    const open = mobile.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', String(open));
  });
  mobile.querySelectorAll('a').forEach((a) =>
    a.addEventListener('click', () => {
      mobile.classList.remove('is-open');
      burger.setAttribute('aria-expanded', 'false');
    }),
  );

  /* ---------- reveal on scroll ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' },
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------- platform cycle ---------- */
  const cycleStations = Array.from(document.querySelectorAll('.cycle-station'));
  const cycleArc = document.getElementById('cycleArc');
  const cycleCount = document.getElementById('cycleCount');
  const cycleLabel = document.getElementById('cycleLabel');
  const cycleTotal = cycleStations.length;

  function setCycleActive(index) {
    cycleStations.forEach((btn, i) => btn.classList.toggle('is-active', i === index));
    const label = cycleStations[index].querySelector('.station-label').textContent;
    cycleCount.textContent = `${String(index + 1).padStart(2, '0')} / ${String(cycleTotal).padStart(2, '0')}`;
    cycleLabel.textContent = label;
    // Arc fills clockwise as the "active" station advances (matches the source's scroll-driven fill).
    const progress = (index + 1) / cycleTotal;
    const offset = 100 - progress * 100;
    if (cycleArc) cycleArc.style.strokeDashoffset = String(offset);
  }
  cycleStations.forEach((btn) => {
    btn.addEventListener('click', () => setCycleActive(Number(btn.dataset.index)));
  });
  setCycleActive(0);

  /* ---------- how it works accordion ---------- */
  const hiwSteps = Array.from(document.querySelectorAll('.hiw-step'));
  const hiwPanelBg = document.getElementById('hiwPanelBg');
  const HIW_GRADIENTS = [
    'linear-gradient(160deg, #12296b, #081744 70%)',
    'linear-gradient(160deg, #0a1e5c, #2f5ce0 85%)',
    'linear-gradient(160deg, #081744, #3a6cf0 75%)',
    'linear-gradient(160deg, #12296b, #5d8bf4 80%)',
    'linear-gradient(160deg, #0b1d4d, #9db9ff 90%)',
  ];

  function setHiwActive(index) {
    hiwSteps.forEach((btn, i) => btn.classList.toggle('is-active', i === index));
    if (hiwPanelBg) hiwPanelBg.style.background = HIW_GRADIENTS[index % HIW_GRADIENTS.length];
  }
  hiwSteps.forEach((btn) => {
    btn.addEventListener('click', () => setHiwActive(Number(btn.dataset.index)));
  });
  setHiwActive(0);
})();
