const MESECI_NAZIVI = ['Januar', 'Februar', 'Mart', 'April', 'Maj', 'Jun',
  'Jul', 'Avgust', 'Septembar', 'Oktobar', 'Novembar', 'Decembar'];
const MESECI_PADEZ = ['januar', 'februar', 'mart', 'april', 'maj', 'jun',
  'jul', 'avgust', 'septembar', 'oktobar', 'novembar', 'decembar'];
const DANI_NAZIVI = ['Nedelja', 'Ponedeljak', 'Utorak', 'Sreda', 'Četvrtak', 'Petak', 'Subota'];

const RADNO_VREME_TERMINI = [null, [8, 17], [8, 17], [8, 17], [8, 17], [8, 17], [9, 15]];
const MESECI_UNAPRED = 2;

const naslovMeseca = document.getElementById('cal-naslov');
const mrezaDana = document.getElementById('cal-dani');
const dugmePrethodni = document.getElementById('cal-prethodni');
const dugmeSledeci = document.getElementById('cal-sledeci');
const listaTermina = document.getElementById('cal-termini');
const skrivenoPolje = document.getElementById('termin');
const prikazIzbora = document.getElementById('termin-prikaz');
const formaTermin = document.getElementById('kontakt-forma');

const danas = new Date();
danas.setHours(0, 0, 0, 0);

let prikazaniMesec = new Date(danas.getFullYear(), danas.getMonth(), 1);
let izabraniDan = null;
let izabraniSat = null;

function dvocifrenoT(broj) {
  return String(broj).padStart(2, '0');
}

function istiDan(a, b) {
  return a !== null && b !== null &&
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate();
}

function radiTogDana(datum) {
  return RADNO_VREME_TERMINI[datum.getDay()] !== null;
}

function opisDatuma(datum) {
  return DANI_NAZIVI[datum.getDay()] + ', ' + datum.getDate() + '. ' +
    MESECI_PADEZ[datum.getMonth()] + ' ' + datum.getFullYear() + '.';
}

function prikaziKalendar() {
  const godina = prikazaniMesec.getFullYear();
  const mesec = prikazaniMesec.getMonth();

  naslovMeseca.textContent = MESECI_NAZIVI[mesec] + ' ' + godina + '.';
  mrezaDana.innerHTML = '';

  const prazninaNaPocetku = (new Date(godina, mesec, 1).getDay() + 6) % 7;
  const brojDana = new Date(godina, mesec + 1, 0).getDate();

  for (let i = 0; i < prazninaNaPocetku; i++) {
    mrezaDana.appendChild(document.createElement('span'));
  }

  for (let dan = 1; dan <= brojDana; dan++) {
    const datum = new Date(godina, mesec, dan);
    const dugme = document.createElement('button');
    dugme.type = 'button';
    dugme.className = 'cal-day';
    dugme.textContent = dan;
    dugme.dataset.dan = dan;
    dugme.setAttribute('aria-label', opisDatuma(datum));

    if (datum < danas || !radiTogDana(datum)) {
      dugme.disabled = true;
    }
    if (istiDan(datum, danas)) {
      dugme.classList.add('is-today');
    }
    if (istiDan(datum, izabraniDan)) {
      dugme.classList.add('is-selected');
      dugme.setAttribute('aria-pressed', 'true');
    }
    mrezaDana.appendChild(dugme);
  }

  const najdaljiMesec = new Date(danas.getFullYear(), danas.getMonth() + MESECI_UNAPRED, 1);
  dugmePrethodni.disabled = prikazaniMesec <= new Date(danas.getFullYear(), danas.getMonth(), 1);
  dugmeSledeci.disabled = prikazaniMesec >= najdaljiMesec;
}

function prikaziTermine() {
  listaTermina.innerHTML = '';
  if (izabraniDan === null) return;

  const smena = RADNO_VREME_TERMINI[izabraniDan.getDay()];
  const sada = new Date();
  let ponudjeno = 0;

  for (let sat = smena[0]; sat < smena[1]; sat++) {
    if (istiDan(izabraniDan, danas) && sat <= sada.getHours()) continue;

    const dugme = document.createElement('button');
    dugme.type = 'button';
    dugme.className = 'slot';
    dugme.textContent = dvocifrenoT(sat) + ':00';
    dugme.dataset.sat = sat;
    if (sat === izabraniSat) {
      dugme.classList.add('is-selected');
      dugme.setAttribute('aria-pressed', 'true');
    }
    listaTermina.appendChild(dugme);
    ponudjeno++;
  }

  if (ponudjeno === 0) {
    const poruka = document.createElement('p');
    poruka.className = 'slots-empty';
    poruka.textContent = 'Za danas više nema termina. Izaberite neki od narednih dana.';
    listaTermina.appendChild(poruka);
  }
}

function upisiIzbor() {
  if (izabraniDan !== null && izabraniSat !== null) {
    const tekst = opisDatuma(izabraniDan) + ' u ' + dvocifrenoT(izabraniSat) + ':00';
    skrivenoPolje.value = tekst;
    prikazIzbora.textContent = 'Izabrali ste: ' + tekst;
  } else {
    skrivenoPolje.value = '';
    prikazIzbora.textContent = izabraniDan !== null ? 'Izaberite vreme za ' + opisDatuma(izabraniDan) : '';
  }
}

mrezaDana.addEventListener('click', function (dogadjaj) {
  const dugme = dogadjaj.target.closest('.cal-day');
  if (!dugme || dugme.disabled) return;

  izabraniDan = new Date(prikazaniMesec.getFullYear(), prikazaniMesec.getMonth(), Number(dugme.dataset.dan));
  izabraniSat = null;
  prikaziKalendar();
  prikaziTermine();
  upisiIzbor();
});

listaTermina.addEventListener('click', function (dogadjaj) {
  const dugme = dogadjaj.target.closest('.slot');
  if (!dugme) return;

  izabraniSat = Number(dugme.dataset.sat);
  prikaziTermine();
  upisiIzbor();
});

dugmePrethodni.addEventListener('click', function () {
  prikazaniMesec = new Date(prikazaniMesec.getFullYear(), prikazaniMesec.getMonth() - 1, 1);
  prikaziKalendar();
});

dugmeSledeci.addEventListener('click', function () {
  prikazaniMesec = new Date(prikazaniMesec.getFullYear(), prikazaniMesec.getMonth() + 1, 1);
  prikaziKalendar();
});

formaTermin.addEventListener('reset', function () {
  izabraniDan = null;
  izabraniSat = null;
  prikazaniMesec = new Date(danas.getFullYear(), danas.getMonth(), 1);
  prikaziKalendar();
  prikaziTermine();
  upisiIzbor();
});

prikaziKalendar();
