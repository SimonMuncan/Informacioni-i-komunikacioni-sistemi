const vrstaPolje = document.getElementById('kalk-vrsta');
const duzinaPolje = document.getElementById('kalk-duzina');
const sirinaPolje = document.getElementById('kalk-sirina');
const lista = document.getElementById('kalk-lista');
const ukupnoPolje = document.getElementById('kalk-ukupno');
const dugmeUpit = document.getElementById('kalk-upit');

const komadi = [];

function formatM2(broj) {
  return broj.toFixed(2).replace('.', ',') + ' m²';
}

function ukupnaPovrsina() {
  let zbir = 0;
  komadi.forEach(function (komad) {
    zbir += komad.povrsina;
  });
  return zbir;
}

function opisKomada(komad, redniBroj) {
  return redniBroj + '. ' + komad.vrsta + ' ' + komad.duzina + ' × ' + komad.sirina + ' cm';
}

function prikaziKomade() {
  lista.innerHTML = '';

  if (komadi.length === 0) {
    const prazno = document.createElement('li');
    prazno.className = 'empty';
    prazno.textContent = 'Još niste dodali nijedan komad.';
    lista.appendChild(prazno);
  }

  komadi.forEach(function (komad, i) {
    const red = document.createElement('li');
    const opis = document.createElement('span');
    const povrsina = document.createElement('strong');
    opis.textContent = opisKomada(komad, i + 1);
    povrsina.textContent = formatM2(komad.povrsina);
    red.append(opis, povrsina);
    lista.appendChild(red);
  });

  ukupnoPolje.textContent = formatM2(ukupnaPovrsina());
  dugmeUpit.disabled = komadi.length === 0;
}

document.getElementById('kalk-dodaj').addEventListener('click', function () {
  if (!duzinaPolje.reportValidity() || !sirinaPolje.reportValidity()) {
    return;
  }

  const duzina = Number(duzinaPolje.value);
  const sirina = Number(sirinaPolje.value);

  komadi.push({
    vrsta: vrstaPolje.value,
    duzina: duzina,
    sirina: sirina,
    povrsina: (duzina * sirina) / 10000 
  });

  prikaziKomade();
});

document.getElementById('kalk-ukloni').addEventListener('click', function () {
  komadi.pop();
  prikaziKomade();
});

document.getElementById('kalk-obrisi').addEventListener('click', function () {
  komadi.length = 0;
  prikaziKomade();
});

dugmeUpit.addEventListener('click', function () {
  const redovi = komadi.map(function (komad, i) {
    return opisKomada(komad, i + 1) + ' = ' + formatM2(komad.povrsina);
  });
  const tekst = 'Dobar dan, zanima me čišćenje sledećih komada:\n' +
    redovi.join('\n') + '\nUkupno: ' + formatM2(ukupnaPovrsina());

  window.location.href = 'kontakt.html?poruka=' + encodeURIComponent(tekst);
});
