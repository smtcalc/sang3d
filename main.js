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

  function render() {
    var q = search.value.trim().toLowerCase();
    var shown = data.filter(function (f) {
      if (active !== t.all && f[0] !== active) return false;
      return !q || (f[0] + ' ' + f[1] + ' ' + f[2]).toLowerCase().indexOf(q) >= 0;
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

// 3D-malli (Kokemus-osio): brändiväri ja liikkeen vähentäminen
(function () {
  var mv = document.querySelector('model-viewer.model-3d');
  if (!mv) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    mv.removeAttribute('auto-rotate');
  }
  mv.addEventListener('load', function () {
    // FreeCADin vienti on lähes musta – sävytetään oranssiksi, jotta muodot erottuvat tummalla taustalla
    (mv.model ? mv.model.materials : []).forEach(function (m) {
      m.pbrMetallicRoughness.setBaseColorFactor('#f7741a');
      m.pbrMetallicRoughness.setMetallicFactor(0);
      m.pbrMetallicRoughness.setRoughnessFactor(0.55);
    });
  });
})();
