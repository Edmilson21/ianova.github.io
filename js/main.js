/* =========================================================
   IANOVA · Interacciones
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  /* ---- Idioma ---- */
  applyLanguage(initialLanguage());
  document.querySelectorAll(".lang__btn").forEach((btn) =>
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang))
  );

  /* ---- Menú móvil ---- */
  const burger = document.getElementById("burger");
  const nav = document.getElementById("nav");

  const setMenu = (open) => {
    nav.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
  };
  burger.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

  /* ---- Cabecera con sombra al hacer scroll ---- */
  const header = document.getElementById("header");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 10);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---- Enlace activo según la sección visible ---- */
  const links = [...document.querySelectorAll(".nav__link")];
  const sections = links
    .map((l) => document.querySelector(l.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((l) => l.classList.toggle("is-active", l.getAttribute("href") === "#" + entry.target.id));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach((s) => spy.observe(s));

    /* ---- Aparición suave de bloques ---- */
    const reveal = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach((el, i) => {
      el.style.transitionDelay = `${(i % 4) * 80}ms`;
      reveal.observe(el);
    });
  } else {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
  }

  /* ---- Formulario (solo validación: en el prototipo no se envía) ---- */
  const form = document.getElementById("contact-form");
  const ok = form.querySelector(".form__ok");
  const privacy = document.getElementById("f-privacy");
  const privacyError = form.querySelector(".field__error--check");

  const checkField = (input) => {
    const valid = input.checkValidity() && input.value.trim() !== "";
    input.closest(".field").classList.toggle("has-error", !valid);
    return valid;
  };

  form.querySelectorAll(".field input[required], .field textarea[required]").forEach((input) =>
    input.addEventListener("blur", () => checkField(input))
  );

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const fields = [...form.querySelectorAll(".field input[required], .field textarea[required]")];
    const fieldsOk = fields.map(checkField).every(Boolean);
    privacyError.classList.toggle("is-visible", !privacy.checked);

    if (!fieldsOk || !privacy.checked) {
      (form.querySelector(".has-error input, .has-error textarea") || privacy).focus();
      return;
    }
    ok.hidden = false;
    form.reset();
    setTimeout(() => { ok.hidden = true; }, 6000);
  });

  /* ---- Año del footer ---- */
  document.getElementById("year").textContent = new Date().getFullYear();
});
