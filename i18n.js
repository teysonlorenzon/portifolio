(() => {
  "use strict";

  /** Idiomas suportados pelo site. */
  const LANGS = ["pt", "en", "es"];

  /** Chave usada para lembrar o idioma escolhido no navegador do visitante. */
  const STORAGE_KEY = "lang";

  /** Valor do atributo `lang` do documento para cada idioma. */
  const HTML_LANG = { pt: "pt-BR", en: "en", es: "es" };

  /**
   * Textos em inglês, indexados pelas chaves `data-i18n` e `data-i18n-attr` do HTML.
   * Os textos em português são lidos do próprio HTML na inicialização.
   * @type {Record<string, string>}
   */
  const EN = {
    "meta.description": "Portfolio of Teyson Lorenzon, AI Applied Engineer and Senior Full Stack Developer. Java, TypeScript, Spring Boot, Quarkus, Node.js, NestJS, React, Next.js and React Native.",
    "a11y.skipContent": "Skip to content",
    "a11y.home": "Teyson Lorenzon home page",
    "a11y.mainNav": "Main navigation",
    "nav.about": "About",
    "nav.skills": "Skills",
    "nav.experience": "Experience",
    "nav.education": "Education",
    "nav.contact": "Contact",
    "story.pill": "From idea to deploy",
    "story.eyebrow": "Hi, I'm",
    "story.word.ai": "Applied AI",
    "face.html": "&lt;html&gt; structure",
    "face.db": "Database",
    "face.data": "Data",
    "face.cloud": "Azure · cloud",
    "face.css": "{ css } style",
    "face.java": "Java microservices",
    "face.components": "&lt;Components /&gt;",
    "face.api1": "<b>GET</b> /insurance <em>200</em>",
    "face.api2": "<b>POST</b> /investments <em>201</em>",
    "face.api3": "<b>GET</b> /customers/:id <em>200</em>",
    "face.tests": "Tests",
    "face.check1": "✓ JUnit <span>unit</span>",
    "face.check2": "✓ Jest <span>integration</span>",
    "face.agent": "Agent · MCP",
    "face.chatUser": "Summarize my investments",
    "face.chatAi": "Sure! I checked 3 sources and…",
    "face.code": "<span class=\"k\">public class</span> <span class=\"v\">Teyson</span> {\n  <span class=\"t\">String</span> role = <span class=\"s\">\"AI Applied Engineer\"</span>;\n  <span class=\"t\">String</span>[] stack = {<span class=\"s\">\"React\"</span>, <span class=\"s\">\"Node\"</span>, <span class=\"s\">\"Java\"</span>};\n  <span class=\"t\">String</span> experience = <span class=\"s\">\"6+ years\"</span>;\n  <span class=\"t\">String</span> focus = <span class=\"s\">\"Applied AI\"</span>;\n}<span class=\"caret\"></span>",
    "intro.lede": "Senior full stack developer with <strong>6+ years</strong> building web, mobile and AI products\n            for <strong>Banco do Brasil, Natura and Cresol</strong>.",
    "intro.fact1": "Web and mobile",
    "intro.fact2": "APIs and microservices",
    "intro.fact3": "Applied AI",
    "scene1.text": "It all starts on the screen. I build web and mobile interfaces with reusable, accessible and fast components, from Banco do Brasil's app to Natura's e-commerce.",
    "scene1.item1": "SPAs and web portals",
    "scene1.item2": "iOS and Android apps",
    "scene1.item3": "Enterprise systems",
    "scene2.text": "Behind every screen, services that handle the load. Java and Node.js microservices for insurance and investment systems, with unit, integration and E2E tests.",
    "scene2.item1": "APIs in TypeScript",
    "scene2.item2": "Java microservices",
    "scene2.item3": "Unit, integration and E2E",
    "scene3.kicker": "<span>03</span> Artificial intelligence",
    "scene3.text": "Software engineering with real AI. I integrate LLMs into products: chatbots, RAG over business data and agents connected to tools through MCP.",
    "scene3.item1": "Context-aware answers",
    "scene3.item2": "Tool-using agents",
    "scene3.item3": "AI across the engineering cycle",
    "scene4.text": "From commit to production. CI/CD pipelines, containers and cloud to ship often and safely.",
    "scene4.item1": "Containers and orchestration",
    "scene4.item2": "CI/CD pipelines",
    "scene4.item3": "Cloud infrastructure",
    "story.chapters": "Presentation chapters",
    "chapter.start": "Start",
    "chapter.ai": "AI",
    "story.skip": "Skip presentation",
    "about.kicker": "About me",
    "about.title": "Who I am",
    "about.p1": "Senior Full Stack Software Developer with a degree in Computer Science and more than\n            6 years of experience, focused on Java and JavaScript/TypeScript and working across the whole lifecycle\n            of digital products — from architecture design to production delivery.",
    "about.p2": "On the back end, I work with Spring Boot, Quarkus, Node.js and NestJS. On the front end and mobile,\n            with React, Next.js and React Native. For quality, I write unit and integration tests with\n            JUnit and Jest, and end-to-end (E2E) tests with Playwright.",
    "about.p3": "I know several programming languages, such as Python, Java, JavaScript and\n            PHP, which lets me move between different stacks and technical contexts with ease.",
    "about.p4": "I'm currently pursuing a postgraduate degree in Applied AI Engineering, deepening my technical and theoretical knowledge,\n            applying LLMs and generative AI tools to software development to speed up delivery,\n            automate processes and build smarter products. I have experience integrating AI\n            APIs, building data pipelines and developing features that combine traditional\n            engineering with applied AI capabilities.",
    "about.p5": "At Cresol, I'm technically responsible for the architecture, quality and evolution of insurance\n            and investment systems: I make technical decisions, define development standards, run\n            code reviews and mentor the team. I enjoy solving complex problems with simple, scalable\n            solutions.",
    "skills.kicker": "Tech stack",
    "skills.title": "Skills",
    "skills.languages": "Languages",
    "skills.testing": "Testing",
    "skills.aiData": "AI / Data",
    "skills.leadership": "Tech leadership",
    "skills.tools": "Tools",
    "tag.integrationTests": "Integration testing",
    "tag.genAiApis": "Generative AI APIs",
    "tag.dataPipelines": "Data pipelines",
    "tag.aiChatbots": "AI chatbots",
    "tag.architecture": "Software architecture",
    "tag.techDecisions": "Technical decisions",
    "tag.mentoring": "Mentoring",
    "exp.kicker": "Career",
    "exp.title": "Professional experience",
    "common.present": "Present",
    "exp.cresol.location": "Florianópolis, SC · 2 roles",
    "exp.cresol.senior.title": "Senior Full Stack Developer",
    "exp.cresol.senior.desc": "Full stack work on the cooperative's insurance and investment systems, with\n                    technical ownership of the applications' architecture, quality and evolution.",
    "exp.cresol.senior.b1": "Making technical decisions and defining solutions and development standards",
    "exp.cresol.senior.b2": "Mentoring and knowledge sharing with the team, including code reviews",
    "exp.cresol.senior.b3": "Ensuring quality with automated tests (JUnit and Jest)",
    "exp.cresol.senior.b4": "Bringing AI into the development workflow to speed up delivery",
    "exp.cresol.senior.b5": "Aligning with product and business in agile teams (Scrum, Kanban, OKRs)",
    "exp.cresol.mid.title": "Mid-level Full Stack Developer",
    "exp.cresol.mid.period": "Jun 2023 – Jul 2024 · 1 yr 2 mos",
    "exp.cresol.mid.desc": "Full stack work on the cooperative's investment systems, with a JSP,\n                    React and Next.js front end and a Java back end with Quarkus.",
    "exp.cresol.mid.b1": "Building new features, improvements and bug fixes",
    "exp.cresol.mid.b2": "Automated tests with JUnit and Jest",
    "exp.cresol.mid.b3": "Working in agile teams with Scrum, Kanban and OKRs",
    "exp.capgemini.title": "Software Developer (Mobile Tech Lead)",
    "exp.capgemini.period": "Aug 2021 – May 2023 · 1 yr 10 mos",
    "exp.capgemini.desc": "Worked with React Native, Angular, Spring Boot and Quarkus on the Banco do Brasil project\n                (App BB). Also served as mobile Tech Lead in Capgemini's processes, building\n                screens and features with BB's investments team, as well as fixing bugs and\n                improving performance. Methodologies: Scrum, OKR, Kanban.",
    "exp.compasso.title": "Software Developer",
    "exp.compasso.period": "Aug 2019 – Jul 2021 · 2 yrs",
    "exp.compasso.desc": "Front-End Developer mainly focused on the Natura account, using React.js.\n                Also worked on the support team and in innovation squads.",
    "exp.tolrs.title": "Network Analyst",
    "exp.tolrs.period": "Dec 2015 – Jun 2019 · 3 yrs 7 mos",
    "exp.tolrs.desc": "Deployment and administration of Mikrotik and Ubiquiti equipment (routers and Wi-Fi).\n                Network and information security improvements and implementation. Installation and maintenance of\n                residential and business internet. Deployment and administration of Windows and\n                Linux servers. Computer support and maintenance.",
    "edu.kicker": "Studies",
    "edu.title": "Education",
    "edu.bachelor": "Bachelor's degree in Computer Science",
    "edu.bachelor.period": "2016 – December 2021",
    "edu.postgrad": "Postgraduate degree in Applied AI Engineering",
    "edu.inProgress": "In progress",
    "edu.postgrad.school": "UNIPDS · in partnership with Anhanguera",
    "contact.kicker": "Let's talk",
    "contact.title": "Contact",
    "contact.lede": "\n          I'm open to new opportunities, collaborations and conversations about software engineering and AI.\n        ",
    "footer.rights": "All rights reserved.",
    "a11y.sendEmail": "Send an email to Teyson Lorenzon",
    "a11y.linkedin": "Teyson Lorenzon's LinkedIn profile"
  };

  /**
   * Textos em espanhol, com as mesmas chaves de {@link EN}.
   * @type {Record<string, string>}
   */
  const ES = {
    "meta.description": "Portafolio de Teyson Lorenzon, AI Applied Engineer y Desarrollador Full Stack Senior. Java, TypeScript, Spring Boot, Quarkus, Node.js, NestJS, React, Next.js y React Native.",
    "a11y.skipContent": "Saltar al contenido",
    "a11y.home": "Página de inicio de Teyson Lorenzon",
    "a11y.mainNav": "Navegación principal",
    "nav.about": "Sobre mí",
    "nav.skills": "Habilidades",
    "nav.experience": "Experiencia",
    "nav.education": "Formación",
    "nav.contact": "Contacto",
    "story.pill": "De la idea al deploy",
    "story.eyebrow": "Hola, soy",
    "story.word.ai": "IA aplicada",
    "face.html": "&lt;html&gt; estructura",
    "face.db": "Base de datos",
    "face.data": "Datos",
    "face.cloud": "Azure · nube",
    "face.css": "{ css } estilo",
    "face.java": "Microservicios Java",
    "face.components": "&lt;Componentes /&gt;",
    "face.api1": "<b>GET</b> /seguros <em>200</em>",
    "face.api2": "<b>POST</b> /inversiones <em>201</em>",
    "face.api3": "<b>GET</b> /clientes/:id <em>200</em>",
    "face.tests": "Pruebas",
    "face.check1": "✓ JUnit <span>unitarias</span>",
    "face.check2": "✓ Jest <span>integración</span>",
    "face.agent": "Agente · MCP",
    "face.chatUser": "Resume mis inversiones",
    "face.chatAi": "¡Claro! Consulté 3 fuentes y…",
    "face.code": "<span class=\"k\">public class</span> <span class=\"v\">Teyson</span> {\n  <span class=\"t\">String</span> role = <span class=\"s\">\"AI Applied Engineer\"</span>;\n  <span class=\"t\">String</span>[] stack = {<span class=\"s\">\"React\"</span>, <span class=\"s\">\"Node\"</span>, <span class=\"s\">\"Java\"</span>};\n  <span class=\"t\">String</span> experiencia = <span class=\"s\">\"6+ años\"</span>;\n  <span class=\"t\">String</span> foco = <span class=\"s\">\"IA aplicada\"</span>;\n}<span class=\"caret\"></span>",
    "intro.lede": "Desarrollador full stack senior con <strong>6+ años</strong> creando productos web, móviles y de IA\n            para <strong>Banco do Brasil, Natura y Cresol</strong>.",
    "intro.fact1": "Web y móvil",
    "intro.fact2": "APIs y microservicios",
    "intro.fact3": "IA aplicada",
    "scene1.text": "Todo empieza en la pantalla. Creo interfaces web y móviles con componentes reutilizables, accesibles y rápidos, desde la app de Banco do Brasil hasta el e-commerce de Natura.",
    "scene1.item1": "SPAs y portales web",
    "scene1.item2": "Apps iOS y Android",
    "scene1.item3": "Sistemas corporativos",
    "scene2.text": "Detrás de cada pantalla, servicios que aguantan el volumen. Microservicios Java y Node.js para sistemas de seguros e inversiones, con pruebas unitarias, de integración y E2E.",
    "scene2.item1": "APIs en TypeScript",
    "scene2.item2": "Microservicios Java",
    "scene2.item3": "Unitarias, integración y E2E",
    "scene3.kicker": "<span>03</span> Inteligencia artificial",
    "scene3.text": "Ingeniería de software con IA de verdad. Integro LLMs en productos: chatbots, RAG sobre los datos del negocio y agentes conectados a herramientas mediante MCP.",
    "scene3.item1": "Respuestas con contexto",
    "scene3.item2": "Agentes con herramientas",
    "scene3.item3": "IA en el ciclo de ingeniería",
    "scene4.text": "Del commit a producción. Pipelines de CI/CD, contenedores y nube para entregar con frecuencia y seguridad.",
    "scene4.item1": "Contenedores y orquestación",
    "scene4.item2": "Pipelines de CI/CD",
    "scene4.item3": "Infraestructura en la nube",
    "story.chapters": "Capítulos de la presentación",
    "chapter.start": "Inicio",
    "chapter.ai": "IA",
    "story.skip": "Saltar presentación",
    "about.kicker": "Sobre mí",
    "about.title": "Quién soy",
    "about.p1": "Desarrollador de Software Full Stack Senior, graduado en Ciencias de la Computación, con más de\n            6 años de experiencia y foco en Java y JavaScript/TypeScript, trabajando en todo el ciclo de vida\n            de productos digitales — desde el diseño de arquitectura hasta la entrega en producción.",
    "about.p2": "En el back-end trabajo con Spring Boot, Quarkus, Node.js y NestJS. En el front-end y en mobile,\n            con React, Next.js y React Native. En calidad, uso pruebas automatizadas unitarias y de\n            integración con JUnit y Jest, y pruebas end-to-end (E2E) con Playwright.",
    "about.p3": "Conozco varios lenguajes de programación, como Python, Java, JavaScript y\n            PHP, lo que me permite moverme entre distintos stacks y contextos técnicos con facilidad.",
    "about.p4": "Actualmente curso un posgrado en Ingeniería de IA Aplicada, profundizando mis conocimientos técnicos y teóricos en el área,\n            aplicando LLMs y herramientas de IA generativa al desarrollo de software para acelerar entregas,\n            automatizar procesos y crear productos más inteligentes. Tengo experiencia integrando APIs\n            de IA, construyendo pipelines de datos y desarrollando funcionalidades que unen la ingeniería\n            tradicional con capacidades de IA aplicada.",
    "about.p5": "En Cresol soy responsable técnico de la arquitectura, la calidad y la evolución de sistemas\n            de seguros e inversiones: tomo decisiones técnicas, defino estándares de desarrollo, hago\n            code reviews y soy mentor del equipo. Me gusta resolver problemas complejos con soluciones simples y\n            escalables.",
    "skills.kicker": "Stack técnico",
    "skills.title": "Habilidades",
    "skills.languages": "Lenguajes",
    "skills.testing": "Pruebas",
    "skills.aiData": "IA / Datos",
    "skills.leadership": "Liderazgo técnico",
    "skills.tools": "Herramientas",
    "tag.integrationTests": "Pruebas de integración",
    "tag.genAiApis": "APIs de IA generativa",
    "tag.dataPipelines": "Pipelines de datos",
    "tag.aiChatbots": "Chatbots con IA",
    "tag.architecture": "Arquitectura de software",
    "tag.techDecisions": "Decisiones técnicas",
    "tag.mentoring": "Mentoría",
    "exp.kicker": "Trayectoria",
    "exp.title": "Experiencia profesional",
    "common.present": "Actualidad",
    "exp.cresol.location": "Florianópolis, SC · 2 cargos",
    "exp.cresol.senior.title": "Desarrollador Full Stack Senior",
    "exp.cresol.senior.desc": "Trabajo full stack en los sistemas de seguros e inversiones de la cooperativa, con\n                    responsabilidad técnica sobre la arquitectura, la calidad y la evolución de las aplicaciones.",
    "exp.cresol.senior.b1": "Toma de decisiones técnicas y definición de soluciones y estándares de desarrollo",
    "exp.cresol.senior.b2": "Mentoría y transferencia de conocimiento al equipo, incluidos code reviews",
    "exp.cresol.senior.b3": "Garantía de calidad con pruebas automatizadas (JUnit y Jest)",
    "exp.cresol.senior.b4": "Integración de IA al flujo de desarrollo para acelerar entregas",
    "exp.cresol.senior.b5": "Alineación con producto y negocio en equipos ágiles (Scrum, Kanban, OKRs)",
    "exp.cresol.mid.title": "Desarrollador Full Stack Semi Senior",
    "exp.cresol.mid.period": "jun. 2023 – jul. 2024 · 1 año 2 meses",
    "exp.cresol.mid.desc": "Trabajo full stack en los sistemas de inversiones de la cooperativa, con front-end en JSP,\n                    React y Next.js y back-end en Java con Quarkus.",
    "exp.cresol.mid.b1": "Desarrollo de nuevas funcionalidades, mejoras y corrección de bugs",
    "exp.cresol.mid.b2": "Pruebas automatizadas con JUnit y Jest",
    "exp.cresol.mid.b3": "Trabajo en equipos ágiles con Scrum, Kanban y OKRs",
    "exp.capgemini.title": "Desarrollador de Software (Tech Lead Mobile)",
    "exp.capgemini.period": "ago. 2021 – may. 2023 · 1 año 10 meses",
    "exp.capgemini.desc": "Trabajo con React Native, Angular, Spring Boot y Quarkus en el proyecto de Banco do Brasil\n                (App BB). También fui Tech Lead mobile en los procesos de Capgemini, desarrollando\n                pantallas y funcionalidades con el equipo de inversiones de BB, además de corregir bugs y\n                mejorar el rendimiento. Metodologías: Scrum, OKR, Kanban.",
    "exp.compasso.title": "Desarrollador de Software",
    "exp.compasso.period": "ago. 2019 – jul. 2021 · 2 años",
    "exp.compasso.desc": "Desarrollador Front-End enfocado principalmente en el cliente Natura, usando React.js.\n                También trabajé en el equipo de soporte y en squads de innovación.",
    "exp.tolrs.title": "Analista de Redes",
    "exp.tolrs.period": "dic. 2015 – jun. 2019 · 3 años 7 meses",
    "exp.tolrs.desc": "Implementación y administración de equipos Mikrotik y Ubiquiti (routers y Wi-Fi).\n                Mejora e implementación de redes y seguridad de la información. Instalación y mantenimiento de\n                internet residencial y empresarial. Implementación y administración de servidores Windows y\n                Linux. Soporte y mantenimiento de computadoras.",
    "edu.kicker": "Estudios",
    "edu.title": "Formación académica",
    "edu.bachelor": "Licenciatura en Ciencias de la Computación",
    "edu.bachelor.period": "2016 – diciembre de 2021",
    "edu.postgrad": "Posgrado en Ingeniería de IA Aplicada",
    "edu.inProgress": "En curso",
    "edu.postgrad.school": "UNIPDS · en alianza con Anhanguera",
    "contact.kicker": "Hablemos",
    "contact.title": "Contacto",
    "contact.lede": "\n          Estoy abierto a nuevas oportunidades, colaboraciones y conversaciones sobre ingeniería de software e IA.\n        ",
    "footer.rights": "Todos los derechos reservados.",
    "a11y.sendEmail": "Enviar un correo a Teyson Lorenzon",
    "a11y.linkedin": "Perfil de Teyson Lorenzon en LinkedIn"
  };

  /**
   * Traduções do HTML por idioma. O português não aparece aqui porque vem do próprio HTML.
   * @type {Record<string, Record<string, string>>}
   */
  const DICTIONARIES = { en: EN, es: ES };

  /**
   * Mensagens usadas pelos scripts, que não existem no HTML.
   * @type {Record<string, Record<string, string>>}
   */
  const MESSAGES = {
    pt: {
      "nav.open": "Abrir menu de navegação",
      "nav.close": "Fechar menu de navegação",
      "email.copied": "E-mail copiado!",
      "email.copiedToast": "E-mail copiado para a área de transferência.",
      "email.copyFailed": "Não foi possível copiar. Tente novamente.",
      "play.play": "Autoplay",
      "play.pause": "Pausar",
      "play.replay": "Rever",
      "play.ariaPlay": "Reproduzir apresentação automática",
      "play.ariaPause": "Pausar apresentação automática",
    },
    en: {
      "nav.open": "Open navigation menu",
      "nav.close": "Close navigation menu",
      "email.copied": "Email copied!",
      "email.copiedToast": "Email copied to clipboard.",
      "email.copyFailed": "Couldn't copy. Please try again.",
      "play.play": "Autoplay",
      "play.pause": "Pause",
      "play.replay": "Replay",
      "play.ariaPlay": "Play the presentation automatically",
      "play.ariaPause": "Pause the automatic presentation",
    },
    es: {
      "nav.open": "Abrir menú de navegación",
      "nav.close": "Cerrar menú de navegación",
      "email.copied": "¡Correo copiado!",
      "email.copiedToast": "Correo copiado al portapapeles.",
      "email.copyFailed": "No se pudo copiar. Inténtalo de nuevo.",
      "play.play": "Autoplay",
      "play.pause": "Pausar",
      "play.replay": "Repetir",
      "play.ariaPlay": "Reproducir la presentación automáticamente",
      "play.ariaPause": "Pausar la presentación automática",
    },
  };

  /** @type {Map<Element, string>} HTML original, em português, de cada elemento traduzível. */
  const originalHtml = new Map();

  /** @type {Map<Element, Record<string, string>>} Atributos originais, em português, de cada elemento. */
  const originalAttrs = new Map();

  /** @type {Set<(lang: string) => void>} Funções chamadas quando o idioma muda. */
  const listeners = new Set();

  /** Idioma em uso. */
  let current = "pt";

  /**
   * Lê os pares `atributo:chave` de um elemento com `data-i18n-attr`.
   * @param {Element} el Elemento marcado.
   * @returns {Array<[string, string]>} Lista de pares [atributo, chave].
   */
  function attrPairs(el) {
    return el.dataset.i18nAttr.split(",").map((pair) => pair.trim().split(":"));
  }

  /**
   * Guarda os textos originais (em português) de todos os elementos traduzíveis.
   * @returns {void}
   */
  function captureOriginals() {
    document.querySelectorAll("[data-i18n]").forEach((el) => originalHtml.set(el, el.innerHTML));
    document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
      const attrs = {};
      attrPairs(el).forEach(([name]) => (attrs[name] = el.getAttribute(name)));
      originalAttrs.set(el, attrs);
    });
  }

  /**
   * Escolhe o idioma inicial: parâmetro `?lang=` na URL, depois a escolha salva
   * e, por fim, o idioma do navegador.
   * @returns {string} Código do idioma.
   */
  function detectLang() {
    const fromUrl = new URLSearchParams(window.location.search).get("lang");
    if (LANGS.includes(fromUrl)) return fromUrl;

    const saved = readSavedLang();
    if (LANGS.includes(saved)) return saved;

    return navigatorLang();
  }

  /**
   * Lê o idioma salvo no navegador. Em janelas privadas ou com armazenamento bloqueado, retorna `null`.
   * @returns {string | null} Idioma salvo, se houver.
   */
  function readSavedLang() {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch {
      return null;
    }
  }

  /**
   * Salva o idioma escolhido no navegador, quando o armazenamento estiver disponível.
   * @param {string} lang Código do idioma.
   * @returns {boolean} `true` se conseguiu salvar.
   */
  function saveLang(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Idioma preferido do navegador, reduzido aos idiomas suportados.
   * @returns {string} O primeiro idioma suportado da lista de preferências do navegador, ou "en".
   */
  function navigatorLang() {
    const prefs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ""];
    const match = prefs.map((code) => code.toLowerCase().slice(0, 2)).find((code) => LANGS.includes(code));
    return match || "en";
  }

  /**
   * Aplica um idioma à página: textos, atributos, `lang` do documento e botões de idioma.
   * @param {string} lang Código do idioma.
   * @returns {void}
   */
  function apply(lang) {
    const dict = DICTIONARIES[lang] || {};

    originalHtml.forEach((html, el) => {
      el.innerHTML = dict[el.dataset.i18n] ?? html;
    });

    originalAttrs.forEach((attrs, el) => {
      attrPairs(el).forEach(([name, key]) => {
        el.setAttribute(name, dict[key] ?? attrs[name]);
      });
    });

    document.documentElement.lang = HTML_LANG[lang];
    document.querySelectorAll("[data-lang]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
    });
  }

  /**
   * Troca o idioma da página, salva a escolha e avisa os scripts inscritos.
   * @param {string} lang Código do idioma ("pt", "en" ou "es").
   * @returns {void}
   */
  function setLang(lang) {
    if (!LANGS.includes(lang)) return;
    const changed = lang !== current;
    current = lang;
    apply(lang);
    saveLang(lang);
    if (changed) listeners.forEach((fn) => fn(lang));
  }

  /**
   * Retorna uma mensagem de script no idioma atual.
   * @param {string} key Chave da mensagem em {@link MESSAGES}.
   * @returns {string} Texto traduzido, ou a própria chave se não existir.
   */
  function t(key) {
    return MESSAGES[current][key] ?? MESSAGES.pt[key] ?? key;
  }

  /**
   * Inscreve uma função para ser chamada sempre que o idioma mudar.
   * @param {(lang: string) => void} fn Função que recebe o novo idioma.
   * @returns {void}
   */
  function onChange(fn) {
    listeners.add(fn);
  }

  captureOriginals();
  current = detectLang();
  apply(current);

  document.querySelectorAll("[data-lang]").forEach((btn) => {
    btn.addEventListener("click", () => setLang(btn.dataset.lang));
  });

  /**
   * API de idioma compartilhada com `script.js` e `story.js`.
   * @namespace I18n
   * @property {() => string} lang Idioma atual.
   * @property {typeof t} t Mensagem traduzida.
   * @property {typeof setLang} setLang Troca o idioma.
   * @property {typeof onChange} onChange Inscreve uma função para trocas de idioma.
   */
  window.I18n = { lang: () => current, t, setLang, onChange };
})();
