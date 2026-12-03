const $ = id => document.getElementById(id);
const stops = [
  ['00:00', 'MILANO', 'GOLD EXPLOSION', 'Midnight Celebration / Party Anthems'],
  ['01:00', 'TOKYO', 'NEON NIGHTS', 'Pop Hits / White Girl Music'],
  ['02:00', 'MEXICO CITY', 'LATIN TAKEOVER', 'Reggaeton / Dembow / Latin Hits'],
  ['03:00', 'NEW YORK', 'URBAN EMPIRE', 'Hip Hop / Trap / Urban Hits'],
  ['04:00', 'RIO DE JANEIRO', 'CARNIVAL EXPLOSION', 'Brazilian Funk / Latin Party Hits'],
  ['05:00', 'ONE WORLD', 'THE LAST DANCE', 'Greatest Hits / Sing Along']
];
const cities = [
  {name:'Milano', zone:'Europe/Rome', offset:1},
  {name:'Tokyo', zone:'Asia/Tokyo', offset:9},
  {name:'Mexico City', zone:'America/Mexico_City', offset:-6},
  {name:'New York', zone:'America/New_York', offset:-5},
  {name:'Rio de Janeiro', zone:'America/Sao_Paulo', offset:-3},
  {name:'One World', zone:'Europe/Rome', offset:1}
];
let selected = 0;
function setTubes(id, value) {
  const el = $(id), text = String(value).padStart(2, '0');
  if (el.dataset.value === text) return;
  el.dataset.value = text;
  el.setAttribute('aria-label', text);
  el.innerHTML = [...text].map(d => `<span class="atomic-tube" aria-hidden="true"><svg class="filament" viewBox="0 0 80 120" focusable="false"><text x="40" y="62" text-anchor="middle" dominant-baseline="central">${d}</text></svg></span>`).join('');
}
function update(now = new Date()) {
  const city = cities[selected];
  const diff = Math.max(0, Math.floor((Date.UTC(2027, 0, 1) - city.offset * 3600000 - now.getTime()) / 1000));
  setTubes('days', Math.floor(diff / 86400));
  setTubes('hours', Math.floor(diff / 3600) % 24);
  setTubes('minutes', Math.floor(diff / 60) % 60);
  setTubes('seconds', diff % 60);
  $('count-label').textContent = 'ALLA MEZZANOTTE DI ' + (selected === 5 ? 'MILANO' : city.name.toUpperCase());
  document.querySelector('.digits').setAttribute('aria-label', 'Tempo rimanente al nuovo anno a ' + (selected === 5 ? 'Milano' : city.name));
  $('localTime').textContent = 'ORA LOCALE ' + new Intl.DateTimeFormat('it-IT', {timeZone:city.zone, hour:'2-digit', minute:'2-digit'}).format(now);
  $('midnight').textContent = diff > 0 ? (selected === 5 ? 'One World · Countdown di Milano.' : 'Countdown locali · Tappe musicali in ora italiana.') : `Buon 2027, ${selected === 5 ? 'Milano' : city.name}!`;
}
cities.forEach((city, i) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.innerHTML = `<span>${city.name}</span><small>${stops[i][0]}</small>`;
  button.setAttribute('aria-pressed', String(i === selected));
  button.addEventListener('click', () => {
    selected = i;
    [...$('cities').children].forEach((el, j) => el.setAttribute('aria-pressed', String(i === j)));
    ['chapter-time', 'chapter-city', 'chapter-title', 'chapter-music'].forEach((id, j) => $(id).textContent = stops[i][j]);
    update();
  });
  $('cities').append(button);
});
update();
setInterval(update, 1000);

const ticketUrl = window.EVENT_CONFIG?.ticketUrl;
if (ticketUrl && /^https:\/\//.test(ticketUrl)) {
  document.querySelectorAll('[data-ticket]').forEach(link => { link.href = ticketUrl; });
  $('ticket-status').hidden = true;
} else {
  document.querySelectorAll('[data-ticket]').forEach(link => link.addEventListener('click', () => {
    $('ticket-status').classList.add('highlight');
  }));
}

const headerVideo = document.getElementById('header-video');
if (headerVideo && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  headerVideo.autoplay = false;
  headerVideo.pause();
}
