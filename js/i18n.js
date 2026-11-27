/* =========================================================
   Traducciones de la web
   - Cada texto del HTML con data-i18n="clave" se busca aquí.
   - Si a un idioma le falta una clave, se usa el español.
   - "ka" (georgiano) está casi vacío: rellénalo con tu amiga.
   ========================================================= */
const TRANSLATIONS = {
  es: {
    nav_home: "Inicio",
    nav_about: "Quiénes somos",
    nav_languages: "Idiomas",
    nav_services: "Servicios",
    nav_partners: "Colaboradores",
    nav_contact: "Contacto",
    cta_info: "Solicita información",

    hero_title_a: "Conectando idiomas, culturas y",
    hero_title_b: "oportunidades.",
    hero_subtitle: "Tu puente entre idiomas, conocimiento y un mundo sin fronteras.",
    hero_cta: "Descubre todo lo que podemos ofrecerte",

    q_lang: "Clases de idiomas",
    q_interp: "Interpretación",
    q_transl: "Traducción",
    q_immig: "Asesoramiento en extranjería",
    q_tech: "Desarrollo web y software",

    services_eyebrow: "Nuestros servicios",
    services_title: "Todo lo que necesitas, en un solo lugar",
    services_intro: "Combinamos idiomas, trámites y tecnología para acompañarte en cada paso, estés donde estés.",
    c1_title: "Idiomas",
    c1_text: "Aprende, comunica, crece.",
    c2_title: "Interpretación",
    c2_text: "Conecta en cualquier contexto.",
    c3_title: "Traducción",
    c3_text: "Precisión y confianza. Traducción jurada con traductores jurados colaboradores.",
    c4_title: "Extranjería",
    c4_text: "Tu guía en cada paso: NIE, arraigo, renovaciones y citas.",
    c5_title: "Desarrollo web y software",
    c5_text: "Webs, aplicaciones y soluciones con IA para tu negocio.",
    c6_title: "Servicios profesionales",
    c6_text: "Una red de expertos a tu servicio.",

    about_eyebrow: "Quiénes somos",
    about_title: "Un equipo pequeño, cercano y multilingüe",
    about_p1: "Somos un grupo de profesionales especializados en enseñanza de idiomas, trámites de extranjería y tecnología.",
    about_p2: "Sabemos lo que es empezar en otro país, por eso te acompañamos con trato personal y en tu idioma.",
    v1_title: "Cercanía",
    v1_text: "Atención personal, en tu idioma.",
    v2_title: "Rigor",
    v2_text: "Cada trámite y cada texto, revisado con cuidado.",
    v3_title: "Tecnología",
    v3_text: "Clases online y herramientas digitales que te ahorran tiempo.",

    langs_eyebrow: "Idiomas",
    langs_title: "Clases de inglés online, a tu ritmo",
    langs_intro: "Clases individuales o en grupo reducido, adaptadas a tu nivel y a tus objetivos.",
    k1_title: "Inglés general",
    k1_text: "Del nivel inicial al avanzado, con una base sólida de gramática y conversación.",
    k2_title: "Inglés profesional",
    k2_text: "Para el trabajo: reuniones, correos, entrevistas y presentaciones.",
    k3_title: "Exámenes oficiales",
    k3_text: "Preparación para certificaciones como Cambridge o IELTS.",
    k4_title: "Conversación",
    k4_text: "Gana fluidez y confianza hablando sobre temas reales.",

    partners_eyebrow: "Colaboradores",
    partners_title: "Una red de expertos a tu servicio",
    partners_intro: "Trabajamos con profesionales acreditados para cubrir lo que tu caso necesite.",
    p1: "Abogados colegiados",
    p2: "Traductores jurados",
    p3: "Intérpretes",
    p4: "Desarrolladores",

    contact_eyebrow: "Contacto",
    contact_title: "Cuéntanos qué necesitas",
    contact_text: "Escríbenos y te respondemos lo antes posible, sin compromiso.",
    f_name: "Nombre",
    f_name_ph: "Tu nombre",
    f_email: "Correo electrónico",
    f_service: "Servicio",
    f_other: "Otro",
    f_msg: "Mensaje",
    f_msg_ph: "¿En qué podemos ayudarte?",
    f_privacy: "Acepto la política de privacidad.",
    f_send: "Enviar",
    f_ok: "¡Gracias! Hemos recibido tu mensaje (prototipo: aún no se envía).",
    err_name: "Escribe tu nombre.",
    err_email: "Escribe un correo válido.",
    err_msg: "Escribe tu mensaje.",
    err_privacy: "Debes aceptar la política de privacidad.",

    footer_nav: "Navegación",
    footer_social: "Redes sociales",
    footer_rights: "Todos los derechos reservados.",
  },

  en: {
    nav_home: "Home",
    nav_about: "About us",
    nav_languages: "Languages",
    nav_services: "Services",
    nav_partners: "Partners",
    nav_contact: "Contact",
    cta_info: "Request information",

    hero_title_a: "Connecting languages, cultures and",
    hero_title_b: "opportunities.",
    hero_subtitle: "Your bridge between languages, knowledge and a world without borders.",
    hero_cta: "Discover everything we can offer you",

    q_lang: "Language classes",
    q_interp: "Interpreting",
    q_transl: "Translation",
    q_immig: "Immigration advice",
    q_tech: "Web & software development",

    services_eyebrow: "Our services",
    services_title: "Everything you need, in one place",
    services_intro: "We combine languages, paperwork and technology to support you every step of the way, wherever you are.",
    c1_title: "Languages",
    c1_text: "Learn, communicate, grow.",
    c2_title: "Interpreting",
    c2_text: "Connect in any context.",
    c3_title: "Translation",
    c3_text: "Accuracy and trust. Sworn translations through our partner sworn translators.",
    c4_title: "Immigration",
    c4_text: "Your guide at every step: NIE, residency, renewals and appointments.",
    c5_title: "Web & software development",
    c5_text: "Websites, apps and AI solutions for your business.",
    c6_title: "Professional services",
    c6_text: "A network of experts at your service.",

    about_eyebrow: "About us",
    about_title: "A small, friendly, multilingual team",
    about_p1: "We are a group of professionals specialised in language teaching, immigration paperwork and technology.",
    about_p2: "We know what it's like to start over in a new country, so we support you personally and in your language.",
    v1_title: "Personal",
    v1_text: "One-to-one attention, in your language.",
    v2_title: "Rigorous",
    v2_text: "Every application and every text, carefully reviewed.",
    v3_title: "Technology",
    v3_text: "Online classes and digital tools that save you time.",

    langs_eyebrow: "Languages",
    langs_title: "Online English classes, at your own pace",
    langs_intro: "One-to-one or small-group classes, tailored to your level and goals.",
    k1_title: "General English",
    k1_text: "From beginner to advanced, with a solid grounding in grammar and conversation.",
    k2_title: "Business English",
    k2_text: "For work: meetings, emails, interviews and presentations.",
    k3_title: "Official exams",
    k3_text: "Preparation for certificates such as Cambridge or IELTS.",
    k4_title: "Conversation",
    k4_text: "Build fluency and confidence talking about real topics.",

    partners_eyebrow: "Partners",
    partners_title: "A network of experts at your service",
    partners_intro: "We work with accredited professionals to cover whatever your case needs.",
    p1: "Registered lawyers",
    p2: "Sworn translators",
    p3: "Interpreters",
    p4: "Developers",

    contact_eyebrow: "Contact",
    contact_title: "Tell us what you need",
    contact_text: "Write to us and we'll get back to you as soon as possible, with no obligation.",
    f_name: "Name",
    f_name_ph: "Your name",
    f_email: "Email",
    f_service: "Service",
    f_other: "Other",
    f_msg: "Message",
    f_msg_ph: "How can we help you?",
    f_privacy: "I accept the privacy policy.",
    f_send: "Send",
    f_ok: "Thank you! We've received your message (prototype: not actually sent yet).",
    err_name: "Please enter your name.",
    err_email: "Please enter a valid email.",
    err_msg: "Please write a message.",
    err_privacy: "You must accept the privacy policy.",

    footer_nav: "Navigation",
    footer_social: "Social media",
    footer_rights: "All rights reserved.",
  },

  // Georgiano: pendiente de traducir. Las claves que falten se muestran en español.
  ka: {
  },
};

const LANGS = ["es", "en", "ka"];
const DEFAULT_LANG = "es";

function t(lang, key) {
  return (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) ?? TRANSLATIONS[DEFAULT_LANG][key] ?? key;
}

function applyLanguage(lang) {
  if (!LANGS.includes(lang)) lang = DEFAULT_LANG;
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(lang, el.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    el.placeholder = t(lang, el.dataset.i18nPlaceholder);
  });
  document.querySelectorAll(".lang__btn").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
  });

  try { localStorage.setItem("ianova-lang", lang); } catch (e) { /* sin almacenamiento */ }
}

function initialLanguage() {
  const fromUrl = new URLSearchParams(location.search).get("lang");
  if (LANGS.includes(fromUrl)) return fromUrl;
  try {
    const saved = localStorage.getItem("ianova-lang");
    if (LANGS.includes(saved)) return saved;
  } catch (e) { /* sin almacenamiento */ }
  const browser = (navigator.language || "").slice(0, 2);
  return LANGS.includes(browser) ? browser : DEFAULT_LANG;
}
