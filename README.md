# Sang3D – www.sang3d.com

Kevyt staattinen verkkosivu (HTML + CSS, ei build-vaihetta).

- `index.html` – sivun sisältö (suomeksi)
- `en/index.html` – englanninkielinen versio (pidä sisältö samana kuin suomenkielisessä)
- Hinnat ja esimerkkityö ovat kummankin sivun Hinnat-osiossa. Hinnaston hinnat ovat asiakkaan lopullisia hintoja: ne sisältävät ALV:n (25,5 %) ja FinJobin maksun (4 % verottomasta laskusta). Loppusummaa ei pyöristetä
- `filaments.js` – varastossa olevat filamentit (yhteinen molemmille kielille)
- `main.js` – filamenttilistan haku ja suodatus (tekstit FI/EN)
- `style.css` – tyylit, brändivärit: navy `#12192c`, oranssi `#f7741a`, syaani `#08b2d6`
- `assets/` – logot ja favicon
- `sitemap.xml`, `robots.txt` – hakukoneille; lisää uusi kieliversio sivukarttaan ja sivujen `hreflang`-linkkeihin
- Yritystiedot hakukoneille (JSON-LD) ovat kummankin sivun `<head>`-osassa: päivitä ne, jos palvelut tai yhteystiedot muuttuvat
- `assets/og-fi.jpg`, `assets/og-en.jpg` – jakokuvat (1200 × 630)
- `CNAME` – GitHub Pages -domain (www.sang3d.com)

Esikatselu: avaa `index.html` selaimessa.
