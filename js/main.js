document.documentElement.classList.add('js');

const dugmeTema = document.querySelector('.theme-toggle');

function primeniTemu(tema) {
  const tamna = tema === 'dark';
  if (tamna) {
    document.documentElement.setAttribute('data-theme', 'dark');
  } else {
    document.documentElement.removeAttribute('data-theme');
  }
  const opis = tamna ? 'Uključi svetlu temu' : 'Uključi tamnu temu';
  dugmeTema.setAttribute('aria-label', opis);
  dugmeTema.title = opis;
  dugmeTema.setAttribute('aria-pressed', String(tamna));
}

function procitajTemu() {
  try {
    return localStorage.getItem('tema');
  } catch (greska) {
    return null;
  }
}

function sacuvajTemu(tema) {
  try {
    localStorage.setItem('tema', tema);
  } catch (greska) {
  }
}

const sistemskaTamna = window.matchMedia('(prefers-color-scheme: dark)').matches;
primeniTemu(procitajTemu() || (sistemskaTamna ? 'dark' : 'light'));

dugmeTema.addEventListener('click', function () {
  const trenutnoTamna = document.documentElement.getAttribute('data-theme') === 'dark';
  const nova = trenutnoTamna ? 'light' : 'dark';
  primeniTemu(nova);
  sacuvajTemu(nova);

  dugmeTema.classList.remove('promenjeno');
  void dugmeTema.offsetWidth;
  dugmeTema.classList.add('promenjeno');
});

const meni = document.querySelector('.main-nav');
const dugmeMeni = document.querySelector('.nav-toggle');

dugmeMeni.addEventListener('click', function () {
  const otvoren = meni.classList.toggle('open');
  dugmeMeni.setAttribute('aria-expanded', String(otvoren));
});

const sekcije = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const posmatrac = new IntersectionObserver(function (unosi) {
    unosi.forEach(function (unos) {
      if (unos.isIntersecting) {
        unos.target.classList.add('visible');
        posmatrac.unobserve(unos.target);
      }
    });
  }, { threshold: 0.12 });

  sekcije.forEach(function (sekcija) {
    posmatrac.observe(sekcija);
  });
} else {
  sekcije.forEach(function (sekcija) {
    sekcija.classList.add('visible');
  });
}
