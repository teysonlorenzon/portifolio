(() => {
  "use strict";

  /** Idiomas suportados pelo site. */
  const LANGS = ["pt", "en"];

  /** Chave usada para lembrar o idioma escolhido no navegador do visitante. */
  const STORAGE_KEY = "lang";

  /** Valor do atributo `lang` do documento para cada idioma. */
  const HTML_LANG = { pt: "pt-BR", en: "en" };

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
   * @returns {string} "pt" para qualquer variante de português, "en" para o resto.
   */
  function navigatorLang() {
    const prefs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ""];
    return prefs.some((code) => code.toLowerCase().startsWith("pt")) ? "pt" : "en";
  }

  /**
   * Aplica um idioma à página: textos, atributos, `lang` do documento e botões de idioma.
   * @param {string} lang Código do idioma.
   * @returns {void}
   */
  function apply(lang) {
    originalHtml.forEach((html, el) => {
      el.innerHTML = lang === "en" ? EN[el.dataset.i18n] ?? html : html;
    });

    originalAttrs.forEach((attrs, el) => {
      attrPairs(el).forEach(([name, key]) => {
        el.setAttribute(name, lang === "en" ? EN[key] ?? attrs[name] : attrs[name]);
      });
    });

    document.documentElement.lang = HTML_LANG[lang];
    document.querySelectorAll("[data-lang]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
    });
  }

  /**
   * Troca o idioma da página, salva a escolha e avisa os scripts inscritos.
   * @param {string} lang Código do idioma ("pt" ou "en").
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
