/* =========================================================
   PROGETTO.JS — comportamenti comuni alle pagine progetto
   Ogni parte si attiva solo se nella pagina c'è il blocco
   corrispondente: puoi caricare questo file ovunque.
   ========================================================= */
(() => {
  const menoMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. Prima / dopo -------------------------------------- */
  document.querySelectorAll('[data-prima-dopo]').forEach((blocco) => {
    const cursore = blocco.querySelector('input[type="range"]');
    if (!cursore) return;
    const aggiorna = () => blocco.style.setProperty('--pos', cursore.value + '%');
    cursore.addEventListener('input', aggiorna);
    aggiorna();
  });

  /* 1b. Carrellata: frecce avanti / indietro ------------- */
  document.querySelectorAll('[data-carrellata]').forEach((blocco) => {
    const lista = blocco.querySelector('.pg-carrellata');
    const [indietro, avanti] = blocco.querySelectorAll('.pg-carrellata-frecce button');
    if (!lista || !indietro || !avanti) return;
    const passo = () => (lista.querySelector('li')?.getBoundingClientRect().width || 300) + 24;
    indietro.addEventListener('click', () => lista.scrollBy({ left: -passo() }));
    avanti.addEventListener('click', () => lista.scrollBy({ left: passo() }));
    const stato = () => {
      indietro.disabled = lista.scrollLeft <= 4;
      avanti.disabled = lista.scrollLeft + lista.clientWidth >= lista.scrollWidth - 4;
    };
    lista.addEventListener('scroll', stato, { passive: true });
    window.addEventListener('resize', stato);
    stato();
  });

  /* 2. Comparsa allo scroll ------------------------------ */
  const daMostrare = document.querySelectorAll('.pg-reveal');
  if (menoMovimento || !('IntersectionObserver' in window)) {
    daMostrare.forEach((el) => el.classList.add('is-visible'));
  } else {
    const oss = new IntersectionObserver((voci) => {
      voci.forEach((v) => {
        if (v.isIntersecting) { v.target.classList.add('is-visible'); oss.unobserve(v.target); }
      });
    }, { threshold: 0.15 });
    daMostrare.forEach((el) => oss.observe(el));
  }

  /* 3. Video dei mockup: partono solo quando si vedono --- */
  const video = document.querySelectorAll('video[data-loop]');
  if (video.length) {
    const ossVideo = new IntersectionObserver((voci) => {
      voci.forEach((v) => {
        if (v.isIntersecting && !menoMovimento) v.target.play().catch(() => {});
        else v.target.pause();
      });
    }, { threshold: 0.25 });
    video.forEach((v) => {
      v.muted = true;
      if (menoMovimento) v.removeAttribute('autoplay');
      ossVideo.observe(v);
    });
  }

  /* 4. Animazioni legate allo scroll (scatola, menù) -----
     Ogni elemento con data-scroll riceve --p da 0 a 1
     mentre attraversa lo schermo. */
  const animati = document.querySelectorAll('[data-scroll]');
  if (!animati.length) return;

  if (menoMovimento) {
    // posizione fissa: scatola di tre quarti, menù aperto
    animati.forEach((el) => el.style.setProperty('--p', el.dataset.fermo || '0.6'));
    return;
  }

  const visibili = new Set();
  const ossScroll = new IntersectionObserver((voci) => {
    voci.forEach((v) => (v.isIntersecting ? visibili.add(v.target) : visibili.delete(v.target)));
  }, { rootMargin: '15% 0px' });
  animati.forEach((el) => ossScroll.observe(el));

  const ciclo = () => {
    const alto = window.innerHeight;
    visibili.forEach((el) => {
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (alto - r.top) / (alto + r.height)));
      el.style.setProperty('--p', p.toFixed(4));
    });
    requestAnimationFrame(ciclo);
  };
  requestAnimationFrame(ciclo);
})();
