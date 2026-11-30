const satVreme = document.getElementById('sat-vreme');
const satDatum = document.getElementById('sat-datum');
const satStatus = document.getElementById('sat-status');

const DANI = ['nedelja', 'ponedeljak', 'utorak', 'sreda', 'četvrtak', 'petak', 'subota'];
const MESECI = ['januar', 'februar', 'mart', 'april', 'maj', 'jun',
  'jul', 'avgust', 'septembar', 'oktobar', 'novembar', 'decembar'];

const RADNO_VREME = [null, [8, 17], [8, 17], [8, 17], [8, 17], [8, 17], [9, 15]];

function dvocifreno(broj) {
  return String(broj).padStart(2, '0');
}

function osveziSat() {
  const sada = new Date();

  satVreme.textContent =
    dvocifreno(sada.getHours()) + ':' +
    dvocifreno(sada.getMinutes()) + ':' +
    dvocifreno(sada.getSeconds());

  const dan = DANI[sada.getDay()];
  const danVelikimSlovom = dan.charAt(0).toUpperCase() + dan.slice(1);
  satDatum.textContent =
    danVelikimSlovom + ', ' + sada.getDate() + '. ' +
    MESECI[sada.getMonth()] + ' ' + sada.getFullYear() + '.';

  const smena = RADNO_VREME[sada.getDay()];
  const otvoreno = smena !== null && sada.getHours() >= smena[0] && sada.getHours() < smena[1];

  if (otvoreno) {
    satStatus.textContent = 'Radimo do ' + dvocifreno(smena[1]) + ':00';
    satStatus.className = 'clock-status open';
  } else {
    satStatus.textContent = 'Trenutno ne radimo';
    satStatus.className = 'clock-status closed';
  }
}

osveziSat();
setInterval(osveziSat, 1000);
