(function () {
  var data = window.SANG3D_FILAMENTS || [];
  var grid = document.getElementById('fil-grid');
  if (!grid) return;
  var search = document.getElementById('fil-search');
  var count = document.getElementById('fil-count');
  var chipsBox = document.querySelector('.fil-chips');
  var T = {
    fi: { all: 'Kaikki', empty: 'Ei osumia – kysy silti, väri voi olla tilattavissa.', count: ' väriä varastossa' },
    en: { all: 'All', empty: 'No matches – ask anyway, the colour may be available to order.', count: ' colours in stock' }
  };
  var t = T[(document.documentElement.lang || 'fi').slice(0, 2)] || T.fi;
  var active = t.all;

  var materials = [t.all];
  data.forEach(function (f) { if (materials.indexOf(f[0]) < 0) materials.push(f[0]); });

  materials.forEach(function (m) {
    var b = document.createElement('button');
    b.type = 'button';
    b.textContent = m;
    b.setAttribute('aria-pressed', m === active);
    b.addEventListener('click', function () {
      active = m;
      chipsBox.querySelectorAll('button').forEach(function (x) {
        x.setAttribute('aria-pressed', x.textContent === active);
      });
      render();
    });
    chipsBox.appendChild(b);
  });

  function light(hex) {
    var n = parseInt(hex.slice(1), 16);
    return ((n >> 16) * 299 + ((n >> 8) & 255) * 587 + (n & 255) * 114) / 1000 > 225;
  }

  const colours = {
    white: 'valkoinen', black: 'musta', green: 'vihreä', yellow: 'keltainen',
    purple: 'violetti lila', gray: 'harmaa grey', grey: 'harmaa gray',
    blue: 'sininen', red: 'punainen', brown: 'ruskea', orange: 'oranssi',
    apricot: 'aprikoosi', pink: 'vaaleanpunainen pinkki', beige: 'beige',
    'light grey': 'vaaleanharmaa', 'blue gray': 'siniharmaa',
    'baby blue': 'vaaleansininen', 'navy blue': 'tummansininen'
  };
  function render() {
    var q = search.value.trim().toLowerCase();
    var shown = data.filter(function (f) {
      if (active !== t.all && f[0] !== active) return false;
      const name = f[1].toLowerCase();
      const aliases = name.split(' ').map(word => colours[word]).join(' ');
      const terms = [f[0], name, f[2], aliases, colours[name]].join(' ').toLowerCase();
      return q.split(/\s+/).every(word => terms.includes(word));
    });
    grid.innerHTML = '';
    shown.forEach(function (f) {
      var li = document.createElement('li');
      var sw = document.createElement('span');
      sw.className = 'swatch' + (light(f[2]) ? ' swatch-light' : '');
      sw.style.background = f[2];
      var txt = document.createElement('span');
      txt.innerHTML = '<strong></strong><small></small>';
      txt.firstChild.textContent = 'Bambu Lab ' + f[0];
      txt.lastChild.textContent = f[1] + ' · ' + f[2].toUpperCase();
      li.appendChild(sw); li.appendChild(txt);
      grid.appendChild(li);
    });
    if (!shown.length) {
      var e = document.createElement('li');
      e.className = 'fil-empty';
      e.textContent = t.empty;
      grid.appendChild(e);
    }
    count.textContent = shown.length + ' / ' + data.length + t.count;
  }

  search.addEventListener('input', render);
  render();
})();

// 3D-malli (Kokemus-osio): ei automaattista pyöritystä, jos käyttäjä haluaa vähemmän liikettä
(function () {
  var mv = document.querySelector('model-viewer.model-3d');
  if (!mv) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    mv.removeAttribute('auto-rotate');
  }
})();

const menu = document.querySelector('.nav');
const toggle = menu.querySelector('.toggle');
function showMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  menu.classList.toggle('open', open);
}
toggle.addEventListener('click', () => {
  showMenu(!menu.classList.contains('open'));
  if (menu.classList.contains('open')) menu.querySelector('a').focus({preventScroll:true});
});
menu.addEventListener('focusout', event => {
  if (event.relatedTarget && !menu.contains(event.relatedTarget)) showMenu(false);
});
document.addEventListener('click', event => {
  if (!toggle.contains(event.target)) showMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('open')) {
    showMenu(false);
    toggle.focus();
  }
});

// Browsers restrict fetch() of sibling files on file: pages.
const viewer = document.querySelector('.model-3d');
function modelUnavailable() {
  viewer.style.display = 'none';
  document.querySelector('.model-hint').textContent = document.documentElement.lang === 'fi'
    ? '3D-mallia ei voitu ladata. Kokeile päivittää sivu.'
    : 'The 3D model could not be loaded. Try refreshing the page.';
}
viewer.addEventListener('error', modelUnavailable);
window.addEventListener('DOMContentLoaded', () => {
  if (!customElements.get('model-viewer')) modelUnavailable();
});
if (location.protocol === 'file:') {
  const preview = document.createElement('script');
  preview.onerror = modelUnavailable;
  preview.src = viewer.dataset.src.replace(/\.glb$/, '.preview.js');
  document.body.appendChild(preview);
} else {
  viewer.setAttribute('src', viewer.dataset.src);
}
