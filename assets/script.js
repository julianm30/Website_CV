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

// ============================================================
// 5) TRADUCCIONES
// ============================================================
const traducciones = {
  es: {
    "nav-home": "Inicio",
    "nav-about": "Sobre mí",
    "nav-projects": "Proyectos",
    "nav-skills": "Skills",
    "nav-contact": "Contacto",
    "code-role-key": "rol",
    "code-role-value": "Desarrollador Java",
    "code-focus-key": "enfoque",
    "code-focus-value": "apps de escritorio & backend",
    "code-status-key": "estado",
    "hero-title": "Hola, soy Julian.",
    "hero-subtitle": "Construyo aplicaciones en Java — de menús interactivos en consola a interfaces de escritorio con Swing y persistencia de datos.",
    "hero-projects": "Ver proyectos",
    "hero-contact": "Contáctame",
    "about-eyebrow": "// sobre_mi",
    "about-title": "Quién soy",
    "about-text": "Soy un Desarrollador Backend Junior que actualmente cursa DAW. Combino una sólida base técnica en ecosistemas web (Java, JS, SQL) con la adaptabilidad y visión global que me ha dado vivir y trabajar en Alemania e Irlanda. Me desenvuelvo con facilidad en entornos multiculturales y estoy enfocado en el aprendizaje continuo, especialmente en arquitecturas de servidor y desarrollo de APIs.",
    "fact-language": "Lenguaje principal",
    "fact-gui": "GUIs de escritorio",
    "fact-data": "Persistencia de datos",
    "projects-eyebrow": "// proyectos",
    "projects-title": "Cosas que construí",
    "project-botanic-problem": "<strong>El problema:</strong> consultar especies botánicas desde una base de datos era lento y poco visual para el usuario final.",
    "project-botanic-description": "Construí una interfaz de escritorio con Swing que carga los datos vía persistencia JPA y los muestra en una tabla filtrable.",
    "project-botanic-outcome": "→ Aprendí a separar la capa de UI de la capa de datos y a limpiar código heredado sin romper funcionalidad.",
    "project-temp-problem": "<strong>El problema:</strong> registrar y analizar temperaturas de todo un año a mano es propenso a errores de fecha y datos faltantes.",
    "project-temp-description": "Diseñé una matriz de 12×31 con un valor centinela para datos faltantes, más un menú interactivo con validación de calendario (incluye años bisiestos).",
    "project-temp-outcome": "→ Practiqué manejo robusto de errores con try-catch y diseño de estructuras de datos a medida.",
    "project-next-tag": "Próximamente",
    "project-next-title": "Tu próximo proyecto",
    "project-next-problem": "<strong>El problema:</strong> describí acá qué necesidad real resolvía.",
    "project-next-description": "Esta tarjeta es una plantilla. Copiá el bloque &lt;article&gt; de arriba y pegalo acá para agregar un proyecto nuevo.",
    "project-next-outcome": "→ Cerrá siempre con qué aprendiste o lograste, no solo qué hiciste.",
    "link-code": "Código ↗",
    "nav-experience": "Experiencia",
    "experience-eyebrow": "// experiencia",
    "experience-title": "Experiencia",
    "exp-contract": "· Contrato de formación",
    "exp-onsite": "Presencial",
    "exp-braahmam-role": "Becario de desarrollo web",
    "exp-braahmam-location": "Gorey, Condado de Wexford, Irlanda",
    "exp-braahmam-dates": "jul. 2026 – actualidad",
    "exp-braahmam-desc": "[Completar: tareas y tecnologías específicas de esta beca.]",
    "exp-rocfashion-role": "Becario de desarrollo web",
    "exp-rocfashion-location": "Marbella, Andalucía, España",
    "exp-rocfashion-dates": "may. 2026 · 1 mes",
    "exp-rocfashion-desc": "[Completar: tareas y tecnologías específicas de esta beca.]",
    "exp-placeholder-tag": "[completar]",
    "skills-title": "Con qué trabajo",
    "skills-languages": "Lenguajes",
    "skills-frameworks": "Frameworks & Librerías",
    "skills-tools": "Herramientas",
    "contact-eyebrow": "// contacto",
    "contact-title": "Hablemos",
    "contact-text": "Abierto a oportunidades, colaboraciones o simplemente charlar de código.",
    "contact-email": "Escríbime",
  },
  en: {
    "nav-home": "Home",
    "nav-about": "About Me",
    "nav-projects": "Projects",
    "nav-skills": "Skills",
    "nav-contact": "Contact",
    "code-role-key": "role",
    "code-role-value": "Java Developer",
    "code-focus-key": "focus",
    "code-focus-value": "desktop apps & backend",
    "code-status-key": "status",
    "hero-title": "Hi, I'm Julian.",
    "hero-subtitle": "I build Java applications — from interactive console menus to Swing desktop interfaces and data persistence.",
    "hero-projects": "View projects",
    "hero-contact": "Contact me",
    "about-eyebrow": "// about_me",
    "about-title": "About me",
    "about-text": "I'm a Junior Backend Developer currently pursuing my degree in Web Application Development. I pair a strong technical foundation in web technologies (Java, JS, SQL) with the adaptability and global mindset I've developed while living and working in Germany and Irland. I navigate multicultural environments with ease and am driven by continuous learning, with a special focus on server-side architectures and API development.",
    "fact-language": "Main language",
    "fact-gui": "Desktop GUIs",
    "fact-data": "Data persistence",
    "projects-eyebrow": "// projects",
    "projects-title": "Things I've built",
    "project-botanic-problem": "<strong>The problem:</strong> checking botanical species from a database was slow and not very visual for the end user.",
    "project-botanic-description": "I built a desktop interface with Swing that loads data through JPA persistence and displays it in a filterable table.",
    "project-botanic-outcome": "→ I learned to separate the UI layer from the data layer and clean up legacy code without breaking functionality.",
    "project-temp-problem": "<strong>The problem:</strong> recording and analyzing temperatures for a full year by hand is prone to date errors and missing data.",
    "project-temp-description": "I designed a 12×31 matrix with a sentinel value for missing data, plus an interactive menu with calendar validation (including leap years).",
    "project-temp-outcome": "→ I practiced robust error handling with try-catch and custom data structure design.",
    "project-next-tag": "Coming soon",
    "project-next-title": "Your next project",
    "project-next-problem": "<strong>The problem:</strong> describe here what real need it solved.",
    "project-next-description": "This card is a template. Copy the &lt;article&gt; block above and paste it here to add a new project.",
    "project-next-outcome": "→ Always close with what you learned or achieved, not only what you built.",
    "link-code": "Code ↗",
    "nav-experience": "Experience",
    "experience-eyebrow": "// experience",
    "experience-title": "Experience",
    "exp-contract": "· Training contract",
    "exp-onsite": "On-site",
    "exp-braahmam-role": "Web Development Intern",
    "exp-braahmam-location": "Gorey, County Wexford, Ireland",
    "exp-braahmam-dates": "Jul 2026 – present",
    "exp-braahmam-desc": "[Fill in: specific tasks and technologies from this internship.]",
    "exp-rocfashion-role": "Web Development Intern",
    "exp-rocfashion-location": "Marbella, Andalusia, Spain",
    "exp-rocfashion-dates": "May 2026 · 1 month",
    "exp-rocfashion-desc": "[Fill in: specific tasks and technologies from this internship.]",
    "exp-placeholder-tag": "[fill in]",
    "skills-title": "What I work with",
    "skills-languages": "Languages",
    "skills-frameworks": "Frameworks & Libraries",
    "skills-tools": "Tools",
    "contact-eyebrow": "// contact",
    "contact-title": "Let's talk",
    "contact-text": "Open to opportunities, collaborations, or simply chatting about code.",
    "contact-email": "Write me",
  }
};

function cambiarIdioma(idioma) {
  idiomaActual = idioma;
  localStorage.setItem('idioma', idioma);
  document.documentElement.lang = idioma;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const clave = el.getAttribute('data-i18n');
    if (traducciones[idioma][clave]) {
      el.innerHTML = traducciones[idioma][clave];
    }
  });

  const langToggle = document.getElementById('langToggle');
  if (langToggle) {
    langToggle.textContent = idioma === 'es' ? 'EN' : 'ES';
    langToggle.setAttribute(
      'aria-label',
      idioma === 'es' ? 'Cambiar idioma a inglés' : 'Switch language to Spanish'
    );
  }

  palabras = palabrasPorIdioma[idioma];
  palabraIndex = 0;
  letraIndex = 0;
  borrando = false;
  if (typedEl) typedEl.textContent = '';

  ajustarGarabato();
}

const langToggle = document.getElementById('langToggle');
if (langToggle) {
  langToggle.addEventListener('click', () => {
    cambiarIdioma(idiomaActual === 'es' ? 'en' : 'es');
  });
}

cambiarIdioma(idiomaActual);
