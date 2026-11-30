document.querySelectorAll('.compare').forEach(function (poredjenje) {
  const klizac = poredjenje.querySelector('.compare-range');
  let korisnikPomerio = false;

  function postaviPoziciju(procenat) {
    poredjenje.style.setProperty('--pozicija', procenat + '%');
  }

  klizac.addEventListener('input', function () {
    korisnikPomerio = true;
    postaviPoziciju(klizac.value);
  });

  const smanjenoKretanje = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (smanjenoKretanje || !('IntersectionObserver' in window)) return;

  function animirajPokret() {
    const trajanje = 2200; // ms
    const pocetak = performance.now();

    function korak(sada) {
      if (korisnikPomerio) return;

      const t = Math.min((sada - pocetak) / trajanje, 1); 
      const vrednost = 50 + 20 * Math.sin(t * Math.PI * 2) * (1 - t * 0.5);

      postaviPoziciju(vrednost);
      klizac.value = vrednost;

      if (t < 1) {
        requestAnimationFrame(korak);
      } else {
        postaviPoziciju(50);
        klizac.value = 50;
      }
    }

    requestAnimationFrame(korak);
  }

  const posmatrac = new IntersectionObserver(function (unosi) {
    if (!unosi[0].isIntersecting) return;
    posmatrac.disconnect();
    setTimeout(animirajPokret, 500); 
  }, { threshold: 0.5 });

  posmatrac.observe(poredjenje);
});
