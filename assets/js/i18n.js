/* ════════════════════════════════════════════════════════════════════
   i18n.js · Internacionalización ES / EN sin duplicar páginas
   ────────────────────────────────────────────────────────────────────
   - Una sola versión de cada HTML; los textos se marcan con data-i18n.
   - Diccionarios en assets/lang/es.json y en.json (mismas claves).
   - Preferencia guardada en localStorage; cambio sin recargar.

   Atributos soportados en el HTML:
     data-i18n="clave"            → reemplaza textContent
     data-i18n-html="clave"       → reemplaza innerHTML (para textos con <br>, <em>…)
     data-i18n-attr="attr:clave;attr2:clave2"
                                  → reemplaza atributos (alt, aria-label, content, title…)

   IMPORTANTE: fetch() de JSON NO funciona con file:// (doble clic).
   Servir por http: VS Code «Live Server» o  python3 -m http.server
   ════════════════════════════════════════════════════════════════════ */
(function () {
  "use strict";

  var SUPPORTED = ["es", "en"];
  var DEFAULT = "es";
  var STORAGE_KEY = "patrimonio-lang";
  var cache = {};

  function getLang() {
    var saved = localStorage.getItem(STORAGE_KEY);
    if (saved && SUPPORTED.indexOf(saved) !== -1) return saved;
    var htmlLang = document.documentElement.lang;
    return SUPPORTED.indexOf(htmlLang) !== -1 ? htmlLang : DEFAULT;
  }

  /* Resuelve "a.b.c" dentro del diccionario anidado */
  function dig(obj, path) {
    return path.split(".").reduce(function (o, k) {
      return o == null ? undefined : o[k];
    }, obj);
  }

  function loadDict(lang) {
    if (cache[lang]) return Promise.resolve(cache[lang]);
    return fetch("assets/lang/" + lang + ".json", { cache: "no-cache" })
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      })
      .then(function (data) {
        cache[lang] = data;
        return data;
      })
      .catch(function (err) {
        console.warn(
          "[i18n] No se pudo cargar '" + lang + ".json':", err.message,
          "\n→ Serví el sitio por http (Live Server o python3 -m http.server). fetch() no funciona con file://"
        );
        return null;
      });
  }

  function applyDict(dict) {
    if (!dict) return;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var v = dig(dict, el.getAttribute("data-i18n"));
      if (v != null) el.textContent = v;
    });

    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var v = dig(dict, el.getAttribute("data-i18n-html"));
      if (v != null) el.innerHTML = v;
    });

    document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var i = pair.indexOf(":");
        if (i === -1) return;
        var attr = pair.slice(0, i).trim();
        var key = pair.slice(i + 1).trim();
        var v = dig(dict, key);
        if (v != null) el.setAttribute(attr, v);
      });
    });
  }

  function markActive(lang) {
    document.querySelectorAll("[data-lang]").forEach(function (b) {
      var on = b.getAttribute("data-lang") === lang;
      b.classList.toggle("is-active", on);
      /* Opciones del dropdown usan role=menuitemradio → aria-checked; resto → aria-pressed */
      if (b.getAttribute("role") === "menuitemradio") {
        b.setAttribute("aria-checked", on ? "true" : "false");
      } else {
        b.setAttribute("aria-pressed", on ? "true" : "false");
      }
    });
    /* Sincroniza el botón disparador del dropdown: bandera + código del idioma activo */
    document.querySelectorAll("[data-lang-select]").forEach(function (sel) {
      var code = sel.querySelector("[data-lang-code]");
      var flag = sel.querySelector("[data-lang-flag]");
      if (code) code.textContent = lang.toUpperCase();
      if (flag) { flag.classList.remove("flag-es", "flag-en"); flag.classList.add("flag-" + lang); }
    });
  }

  function setLang(lang) {
    if (SUPPORTED.indexOf(lang) === -1) lang = DEFAULT;
    localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang;
    markActive(lang);
    loadDict(lang).then(applyDict);
  }

  /* Toggle ES / EN (delegación: funciona aunque el botón se reemplace) */
  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-lang]");
    if (btn) {
      e.preventDefault();
      setLang(btn.getAttribute("data-lang"));
    }
  });

  /* ── Dropdown de idioma · abrir/cerrar, click fuera, teclado ──────────
     El cambio de idioma lo gestiona el delegado [data-lang] de arriba;
     aquí solo controlamos la apertura del menú y la accesibilidad. */
  function closeAllLang(except) {
    document.querySelectorAll("[data-lang-select].open").forEach(function (sel) {
      if (sel === except) return;
      sel.classList.remove("open");
      var t = sel.querySelector(".lang-trigger");
      if (t) t.setAttribute("aria-expanded", "false");
    });
  }

  document.addEventListener("click", function (e) {
    var trigger = e.target.closest(".lang-trigger");
    if (trigger) {
      e.preventDefault();
      var sel = trigger.closest("[data-lang-select]");
      var willOpen = !sel.classList.contains("open");
      closeAllLang(sel);
      sel.classList.toggle("open", willOpen);
      trigger.setAttribute("aria-expanded", willOpen ? "true" : "false");
      if (willOpen) {
        setTimeout(function () {
          var a = sel.querySelector(".lang-option.is-active") || sel.querySelector(".lang-option");
          if (a) a.focus();
        }, 0);
      }
      return;
    }
    /* Al elegir una opción (tiene [data-lang]) se cierra el menú */
    if (e.target.closest(".lang-option")) { closeAllLang(); return; }
    /* Click fuera de cualquier selector → cerrar */
    if (!e.target.closest("[data-lang-select]")) closeAllLang();
  });

  document.addEventListener("keydown", function (e) {
    var sel = document.querySelector("[data-lang-select].open");
    if (!sel) return;
    if (e.key === "Escape") {
      closeAllLang();
      var t = sel.querySelector(".lang-trigger");
      if (t) t.focus();
      return;
    }
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      var opts = Array.prototype.slice.call(sel.querySelectorAll(".lang-option"));
      var idx = opts.indexOf(document.activeElement);
      var next = e.key === "ArrowDown" ? opts[idx + 1] || opts[0]
                                       : opts[idx - 1] || opts[opts.length - 1];
      if (next) next.focus();
    }
  });

  /* Aplica el idioma guardado al cargar. El script va al final del <body>,
     así que el DOM ya está parseado; igual reforzamos en DOMContentLoaded. */
  setLang(getLang());
  document.addEventListener("DOMContentLoaded", function () { setLang(getLang()); });
})();
