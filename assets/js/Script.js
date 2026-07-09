// ============================================================
// 0) GARABATO AJUSTADO AL ANCHO DEL NOMBRE
// En vez de un ancho fijo (%), medimos el ancho real del texto
// renderizado y se lo damos al SVG. Así funciona con cualquier
// nombre, largo o corto, sin tocar el CSS.
// ============================================================

function ajustarGarabato() {
  const nombre = document.getElementById('heroName');
  const garabato = document.getElementById('heroScribble');
  if (nombre && garabato) {
    garabato.style.width = `${nombre.offsetWidth}px`;
  }
}

ajustarGarabato();
window.addEventListener('resize', ajustarGarabato);
if (document.fonts) {
  document.fonts.ready.then(ajustarGarabato);
}

// ============================================================
// 1) EFECTO DE TIPEO en el hero (el "estado" del objeto lian)
// ============================================================

const palabrasPorIdioma = {
  es: ["aprendiendo", "construyendo", "en modo builder"],
  en: ["learning", "building", "in builder mode"]
};

let idiomaActual = localStorage.getItem('idioma') || 'es';
if (!palabrasPorIdioma[idiomaActual]) idiomaActual = 'es';
let palabras = palabrasPorIdioma[idiomaActual];
const typedEl = document.getElementById('typedText');
let palabraIndex = 0;
let letraIndex = 0;
let borrando = false;

function tipear() {
  if (!typedEl) return;

  const palabraActual = palabras[palabraIndex];

  if (!borrando) {
    typedEl.textContent = palabraActual.slice(0, letraIndex + 1);
    letraIndex++;
    if (letraIndex === palabraActual.length) {
      borrando = true;
      setTimeout(tipear, 1400); // pausa antes de borrar
      return;
    }
  } else {
    typedEl.textContent = palabraActual.slice(0, letraIndex - 1);
    letraIndex--;
    if (letraIndex === 0) {
      borrando = false;
      palabraIndex = (palabraIndex + 1) % palabras.length;
    }
  }

  setTimeout(tipear, borrando ? 45 : 90);
}
tipear();

// ============================================================
// 2) REVEAL AL HACER SCROLL
// Usamos IntersectionObserver: mucho más liviano que escuchar
// el evento "scroll" a mano.
// ============================================================
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entradas) => {
  entradas.forEach((entrada) => {
    if (entrada.isIntersecting) {
      entrada.target.classList.add('is-visible');
      revealObserver.unobserve(entrada.target); // se anima una sola vez
    }
  });
}, { threshold: 0.15 });

revealEls.forEach((el) => revealObserver.observe(el));

// ============================================================
// 3) PESTAÑA ACTIVA según la sección visible
// ============================================================
const secciones = document.querySelectorAll('main section');
const tabs = document.querySelectorAll('.tab');

const tabObserver = new IntersectionObserver((entradas) => {
  entradas.forEach((entrada) => {
    if (entrada.isIntersecting) {
      const id = entrada.target.getAttribute('id');
      tabs.forEach((tab) => {
        tab.classList.toggle('tab--active', tab.getAttribute('href') === `#${id}`);
      });
    }
  });
}, { threshold: 0.5 });

secciones.forEach((sec) => tabObserver.observe(sec));

// ============================================================
// 4) MENÚ MOBILE (abrir/cerrar pestañas en pantallas chicas)
// ============================================================
const menuToggle = document.getElementById('menuToggle');
const tabsNav = document.getElementById('tabs');

menuToggle.addEventListener('click', () => {
  tabsNav.classList.toggle('is-open');
});

// Cerrar el menú al elegir una sección (mobile)
tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabsNav.classList.remove('is-open');
  });
});


cambiarIdioma(idiomaActual);

