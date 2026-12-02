/*! NEAL Signature · https://neal.pe
 * Firma digital de NEAL.PE para las webs que desarrolla.
 * Un solo archivo, sin dependencias, aislado en Shadow DOM. Sin cookies ni rastreo.
 * Configuración y uso: ver README.md
 * xd
 */
(() => {
  "use strict";
  if (window.__nealSignature) return;
  window.__nealSignature = true;

  // Logotipo NEAL en blanco (generado a partir del logo original, sin redibujarlo).
  const LOGO =
    "data:image/webp;base64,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";

  // ---------- Configuración (atributos data-* de la etiqueta <script>) ----------
  const tag = document.currentScript;
  const d = (tag && tag.dataset) || {};
  const flag = (v, def) =>
    v === undefined ? def : !/^(false|off|0|no)$/i.test(v);
  const num = (v, def) =>
    Number.isFinite(parseFloat(v)) ? parseFloat(v) : def;
  const lado = (v, def) => (v === "left" || v === "right" ? v : def);

  // Dominio de la web donde corre el script (sin "www."). Se envía solo, sin configurar nada.
  const dominio = location.hostname.replace(/^www\./, "").toLowerCase();
  const esLocal =
    !dominio ||
    dominio === "localhost" ||
    /^[\d.]+$/.test(dominio) ||
    dominio.includes(":") ||
    /\.(local|test)$/.test(dominio);
  const sitio = (d.site || (esLocal ? "local" : dominio))
    .replace(/[^a-z0-9.-]/gi, "")
    .toLowerCase();
  // Nombre del negocio, sacado del dominio: akari.neal.pe → "Akari"; mi-tienda.com → "Mi Tienda".
  const nombreDe = (h) => {
    const partes = h.split(".");
    let base;
    if (partes.length > 2 && partes.slice(-2).join(".") === "neal.pe")
      base = partes[0];
    else {
      while (
        partes.length > 1 &&
        /^(pe|com|net|org|co|edu|gob|info|site|app|shop|store)$/.test(
          partes[partes.length - 1],
        )
      )
        partes.pop();
      base = partes[partes.length - 1];
    }
    return base
      .split("-")
      .filter(Boolean)
      .map((w) => w[0].toUpperCase() + w.slice(1))
      .join(" ");
  };
  // En pruebas locales no hay dominio real: se usa el principio del título de la página ("Akari: shawarma… | …" → "Akari").
  const deTitulo = (document.title || "")
    .split(/\s*[:|–—·]\s*/)[0]
    .trim()
    .slice(0, 40);
  const negocio = (d.name || (esLocal ? deTitulo : nombreDe(sitio))).trim();
  const origen = esLocal && !d.site ? location.host || "local" : sitio;
  const cfg = {
    sitio,
    destino: d.dest || "https://neal.pe/",
    whatsapp: (d.whatsapp || "51942768787").replace(/\D/g, ""),
    mensaje:
      d.message ||
      `Hola, vi ${negocio ? "la página web de " + negocio + " (" + origen + ")" : "una de sus páginas web"} y me gustaría recibir información sobre sus servicios de diseño y desarrollo web.`,
    intro: flag(d.intro, true),
    credito: flag(d.credit, true),
    contacto: flag(d.contact, true),
    posCredito: lado(d.creditPos, "left"),
    posContacto: lado(d.contactPos, "left"),
    duracion: Math.min(3000, Math.max(600, num(d.duration, 1100))),
    unaVez: d.once !== "always",
    evitar: d.avoid || "",
    margen: num(d.offset, 0),
    despuesDe: d.after || "",
  };

  const destinoUrl = (() => {
    try {
      const u = new URL(cfg.destino, location.href);
      u.searchParams.set("ref", cfg.sitio);
      return u.href;
    } catch {
      return "https://neal.pe/?ref=" + encodeURIComponent(cfg.sitio);
    }
  })();

  const hayContacto = cfg.contacto && !!cfg.whatsapp;
  const whatsappUrl = `https://wa.me/${cfg.whatsapp}?text=${encodeURIComponent(cfg.mensaje)}`;

  // ---------- Utilidades ----------
  const reducir = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const guardar = {
    leer(k) {
      try {
        return sessionStorage.getItem("neal:" + k);
      } catch {
        return null;
      }
    },
    poner(k) {
      try {
        sessionStorage.setItem("neal:" + k, "1");
      } catch {}
    },
  };
  const esperar = (ms) => new Promise((r) => setTimeout(r, ms));

  // ---------- Contenedor aislado ----------
  const host = document.createElement("div");
  host.setAttribute("data-neal-signature", cfg.sitio);
  host.style.cssText =
    "all:initial;position:fixed;inset:0;z-index:2147483000;pointer-events:none;";
  const raiz = host.attachShadow({ mode: "closed" });

  const ICONO_WSP =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.83 11.83 0 00-3.48-8.413Z"/></svg>';

  const estilos = `
    :host { all: initial; }
    *, *::before, *::after { box-sizing: border-box; margin: 0; }
    .neal {
      --negro: #080808; --blanco: #fff; --gris: #a1a1aa; --acento: #fbcb21;
      --lift: 0px;
      --alto: 3.25rem; /* alto común de la etiqueta y del botón */
      font-family: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      -webkit-font-smoothing: antialiased;
      color: var(--blanco);
    }
    @media print { :host { display: none !important; } }

    /* ---------- Caída del logotipo hasta la etiqueta ---------- */
    .chip {
      position: fixed; z-index: 2; left: 0; top: 0; pointer-events: none;
      display: grid; place-items: center; border-radius: 50%;
      background: var(--negro); border: 1px solid rgb(255 255 255 / .14);
      box-shadow: 0 10px 24px rgb(0 0 0 / .35);
      will-change: transform;
    }
    .chip img { display: block; width: 62%; height: auto; }

    /* ---------- Elementos flotantes ---------- */
    .flota {
      position: fixed; pointer-events: auto;
      bottom: calc(max(1rem, env(safe-area-inset-bottom)) + var(--lift));
      transition: bottom .35s cubic-bezier(.16,1,.3,1), opacity .5s, transform .5s cubic-bezier(.16,1,.3,1);
      opacity: 0; transform: translateY(14px);
    }
    .flota.ver { opacity: 1; transform: none; }
    .flota.left { left: max(1rem, env(safe-area-inset-left)); }
    .flota.right { right: max(1rem, env(safe-area-inset-right)); }
    /* Junto a la etiqueta, en la misma fila: --cw es el ancho de la etiqueta y --dy centra ambos en vertical. */
    .flota.zona-contacto.junto { bottom: calc(max(1rem, env(safe-area-inset-bottom)) + var(--lift) + var(--dy, 0px)); }
    .flota.zona-contacto.junto.left { left: calc(max(1rem, env(safe-area-inset-left)) + var(--cw, 10rem) + .5rem); }
    .flota.zona-contacto.junto.right { right: calc(max(1rem, env(safe-area-inset-right)) + var(--cw, 10rem) + .5rem); }

    a, button { font: inherit; color: inherit; text-decoration: none; -webkit-tap-highlight-color: transparent; }
    a:focus-visible, button:focus-visible { outline: 2px solid var(--acento); outline-offset: 3px; }

    /* Etiqueta: Web hecha por NEAL.PE */
    .credito {
      display: inline-flex; align-items: center; gap: .65rem;
      box-sizing: border-box; height: var(--alto);
      padding: 0 1.15rem 0 .6rem; border-radius: 999px;
      background: var(--negro); color: var(--blanco);
      border: 1px solid rgb(255 255 255 / .12);
      box-shadow: 0 4px 14px rgb(0 0 0 / .22);
      font-size: .9375rem; font-weight: 600; letter-spacing: .01em; line-height: 1;
      transition: border-color .25s, transform .25s;
    }
    .credito img { display: block; width: 2.1rem; height: auto; }
    /* Mientras cae el logotipo la etiqueta espera sin verse ni moverse. */
    .flota.espera { opacity: 0 !important; transform: none !important; transition: none !important; }
    .credito .lema { display: flex; flex-direction: column; gap: .2rem; }
    .credito .lema small { font-size: .6875rem; font-weight: 500; color: var(--gris); letter-spacing: .02em; line-height: 1; }
    .credito b { font-weight: 700; letter-spacing: .04em; line-height: 1; }
    .credito span.flecha { color: var(--gris); transition: color .25s, transform .25s; display: inline-block; }
    .credito:hover { border-color: rgb(251 203 33 / .6); }
    .credito:hover .flecha { color: var(--acento); transform: translate(1px, -1px); }

    /* Botón de contacto */
    .contacto-caja { position: relative; display: inline-flex; }
    .contacto {
      display: inline-flex; align-items: center; gap: .7rem;
      box-sizing: border-box; height: var(--alto);
      padding: 0 1.2rem 0 .45rem; border-radius: 999px;
      background: var(--negro); color: var(--blanco);
      border: 1px solid rgb(255 255 255 / .12);
      box-shadow: 0 6px 20px rgb(0 0 0 / .28);
      text-align: left; line-height: 1.2; max-width: 20rem; overflow: hidden;
      transition: transform .25s cubic-bezier(.16,1,.3,1), box-shadow .25s, gap .3s, padding .3s, max-width .4s cubic-bezier(.16,1,.3,1);
    }
    .contacto:hover { transform: translateY(-2px); box-shadow: 0 10px 26px rgb(0 0 0 / .34); }
    .contacto .ico {
      display: grid; place-items: center; flex: none;
      width: calc(var(--alto) - .9rem); height: calc(var(--alto) - .9rem); border-radius: 50%;
      background: #25d366; color: #fff;
    }
    .contacto .ico svg { width: 1.5rem; height: 1.5rem; }
    .contacto .txt { display: grid; gap: .15rem; white-space: nowrap; transition: opacity .25s; }
    .contacto strong { font-size: .9375rem; font-weight: 700; }
    .contacto small { font-size: .75rem; color: var(--gris); }

    /* Contacto minimizado (solo el icono) */
    .contacto.mini { gap: 0; padding: 0 .45rem; max-width: var(--alto); }
    .contacto.mini .txt { opacity: 0; width: 0; }
    .contacto.mini:hover, .contacto.mini:focus-visible { gap: .7rem; padding: 0 1.2rem 0 .45rem; max-width: 20rem; }
    .contacto.mini:hover .txt, .contacto.mini:focus-visible .txt { opacity: 1; width: auto; }

    /* Ocultos al bajar, visibles al subir (solo celular; lo activa el script con .oculto) */
    .neal.oculto .flota { opacity: 0; transform: translateY(1.5rem); pointer-events: none; }

    @media (max-width: 40rem) {
      :host, .neal { --alto: 2.9rem; }
      /* Apilados: la etiqueta "Web hecha por NEAL.PE" arriba y el botón de WhatsApp debajo, alineados al mismo lado. */
      .flota.zona-contacto.junto { bottom: calc(max(1rem, env(safe-area-inset-bottom)) + var(--lift)); }
      .flota.zona-contacto.junto.left { left: max(1rem, env(safe-area-inset-left)); }
      .flota.zona-contacto.junto.right { right: max(1rem, env(safe-area-inset-right)); }
      .flota.credito-caja.junto { bottom: calc(max(1rem, env(safe-area-inset-bottom)) + var(--lift) + var(--hc, 3rem) + .5rem); }
      .credito { font-size: .8125rem; padding: 0 1rem 0 .5rem; }
      .credito .lema small { font-size: .625rem; }
      .credito img { width: 1.9rem; }
      .contacto strong { font-size: .875rem; }
    }
    @media (prefers-reduced-motion: reduce) {
      .flota, .contacto, .credito { transition: none; }
    }
  `;

  const estilo = document.createElement("style");
  estilo.textContent = estilos;
  raiz.append(estilo);
  const caja = document.createElement("div");
  caja.className = "neal";
  raiz.append(caja);

  // ---------- Etiqueta y botón ----------
  const flotantes = [];
  function crearCredito() {
    const el = document.createElement("div");
    el.className = `flota credito-caja ${cfg.posCredito}`;
    el.innerHTML = `<a class="credito" href="${destinoUrl}" target="_blank" rel="noopener" aria-label="Web hecha por NEAL.PE (se abre en una pestaña nueva)">
      <img src="${LOGO}" alt="" width="304" height="240" decoding="async">
      <span class="lema"><small>Web hecha por</small><b>NEAL.PE</b></span><span class="flecha" aria-hidden="true">↗</span></a>`;
    caja.append(el);
    flotantes.push(el);
    return el;
  }

  function crearContacto() {
    const el = document.createElement("div");
    el.className = `flota zona-contacto ${cfg.posContacto}`;
    el.innerHTML = `<div class="contacto-caja">
      <a class="contacto" href="${whatsappUrl}" target="_blank" rel="noopener" aria-label="¿Quieres una web así? Hablemos por WhatsApp (se abre en una pestaña nueva)">
        <span class="ico">${ICONO_WSP}</span>
        <span class="txt"><strong>¿Quieres una web así?</strong><small>Hablemos por WhatsApp.</small></span>
      </a>
    </div>`;
    // Siempre completo: en PC va junto a la etiqueta y en celular se apila debajo de ella.
    caja.append(el);
    flotantes.push(el);
    return el;
  }

  // Si ambos van del mismo lado, el botón se coloca al costado de la etiqueta, en la misma fila.
  const credito = cfg.credito ? crearCredito() : null;
  const contacto = hayContacto ? crearContacto() : null;
  if (credito && contacto && cfg.posCredito === cfg.posContacto) {
    contacto.classList.add("junto");
    credito.classList.add("junto");
    const pastilla0 = credito.querySelector(".credito");
    const alinear = () => {
      const a = pastilla0.offsetWidth,
        h = pastilla0.offsetHeight,
        hc = contacto.offsetHeight;
      if (!a) return;
      contacto.style.setProperty("--cw", a + "px");
      contacto.style.setProperty("--ch", h + "px");
      caja.style.setProperty("--hc", hc + "px");
      contacto.style.setProperty("--dy", (h - hc) / 2 + "px");
    };
    alinear();
    if (typeof ResizeObserver === "function") {
      const ro = new ResizeObserver(alinear);
      ro.observe(pastilla0);
      ro.observe(contacto);
    }
    addEventListener("resize", alinear);
  }

  // Elementos fijos de la web que no deben quedar tapados (data-avoid="selector").
  function evitarSolape() {
    if (!cfg.evitar && !cfg.margen) return;
    let ultimo = -1;
    const medir = () => {
      let alto = cfg.margen;
      if (cfg.evitar) {
        try {
          for (const e of document.querySelectorAll(cfg.evitar)) {
            const r = e.getBoundingClientRect();
            if (r.width > 0 && r.height > 0 && r.bottom >= innerHeight - 2)
              alto = Math.max(alto, innerHeight - r.top);
          }
        } catch {}
      }
      if (alto !== ultimo) {
        ultimo = alto;
        caja.style.setProperty(
          "--lift",
          alto ? `${Math.round(alto)}px` : "0px",
        );
      }
    };
    medir();
    setInterval(medir, 400);
    addEventListener("resize", medir, { passive: true });
  }

  // En celular: al bajar se ocultan, al subir (o al volver al inicio) reaparecen.
  function ocultarAlBajar() {
    const movil = matchMedia("(max-width: 40rem)");
    let ultimo = scrollY,
      ocupado = false;
    const revisar = () => {
      ocupado = false;
      const y = Math.max(0, scrollY),
        dy = y - ultimo;
      if (!movil.matches || y < 60) caja.classList.remove("oculto");
      else if (dy > 8) caja.classList.add("oculto");
      else if (dy < -6) caja.classList.remove("oculto");
      if (Math.abs(dy) > 6) ultimo = y;
    };
    addEventListener(
      "scroll",
      () => {
        if (!ocupado) {
          ocupado = true;
          requestAnimationFrame(revisar);
        }
      },
      { passive: true },
    );
  }

  function mostrarFlotantes() {
    flotantes.forEach((el, i) =>
      setTimeout(() => el.classList.add("ver"), reducir ? 0 : 120 + i * 180),
    );
  }

  // ---------- Caída del logotipo ----------
  // El logotipo cae desde arriba hasta la etiqueta flotante y se acopla en ella; la etiqueta
  // se despliega a partir de ese punto. Sin movimiento (o si ya se vio), todo aparece de una vez.
  async function intro() {
    const quiere =
      cfg.intro &&
      credito &&
      !reducir &&
      document.visibilityState === "visible" &&
      !(cfg.unaVez && guardar.leer("intro-" + cfg.sitio));
    if (!quiere) return mostrarFlotantes();
    if (cfg.unaVez) guardar.poner("intro-" + cfg.sitio);

    // Si la web tiene su propia pantalla de carga (data-after), espera a que termine.
    if (cfg.despuesDe) {
      const abierta = () => {
        try {
          const e = document.querySelector(cfg.despuesDe);
          return !!e && (e.tagName !== "DIALOG" || e.open);
        } catch {
          return false;
        }
      };
      for (let i = 0; i < 80 && abierta(); i++) await esperar(100);
    }

    const T = cfg.duracion;
    const pastilla = credito.querySelector(".credito");
    credito.classList.add("espera"); // invisible pero ya colocada: sirve para medir el destino
    const r = pastilla.getBoundingClientRect();
    const lado = r.height; // el círculo del logotipo mide lo mismo que la altura de la etiqueta
    const chip = document.createElement("div");
    chip.className = "chip";
    chip.style.width = chip.style.height = lado + "px";
    chip.innerHTML = `<img src="${LOGO}" alt="" width="304" height="240">`;
    caja.append(chip);

    const x = r.left,
      y = r.top;
    const desde = -lado - 12 - y; // fuera de la pantalla, por encima
    const anim = chip.animate(
      [
        {
          transform: `translate(${x}px,${y + desde}px) rotate(-24deg)`,
          offset: 0,
          easing: "cubic-bezier(.55,0,.95,.5)",
        },
        // Impacto: se aplasta un poco...
        {
          transform: `translate(${x}px,${y}px) rotate(0deg) scale(1.12,.84)`,
          offset: 0.6,
          easing: "cubic-bezier(.2,.7,.3,1)",
        },
        // ...rebota apenas...
        {
          transform: `translate(${x}px,${y - lado * 0.16}px) rotate(3deg) scale(.96,1.05)`,
          offset: 0.78,
          easing: "cubic-bezier(.7,0,.9,.4)",
        },
        // ...y se asienta.
        {
          transform: `translate(${x}px,${y}px) rotate(0deg) scale(1)`,
          offset: 1,
        },
      ],
      { duration: T, fill: "forwards" },
    );
    await anim.finished.catch(() => {});

    // Acople: el círculo queda sobre el de la etiqueta y esta se despliega hacia la derecha.
    credito.style.transition = "none"; // sin fundido: el relevo con el círculo debe ser exacto
    credito.classList.remove("espera");
    credito.classList.add("ver");
    chip.remove();
    requestAnimationFrame(() =>
      requestAnimationFrame(() => (credito.style.transition = "")),
    );
    pastilla.animate(
      [
        { clipPath: `inset(0 calc(100% - ${lado}px) 0 0 round 999px)` },
        { clipPath: "inset(0 0 0 0 round 999px)" },
      ],
      { duration: 460, easing: "cubic-bezier(.16,1,.3,1)" },
    );
    mostrarFlotantes();
  }

  // ---------- Arranque ----------
  function montar() {
    document.documentElement.append(host);
    evitarSolape();
    ocultarAlBajar();
    intro();
  }
  if (document.documentElement) montar();
  else document.addEventListener("DOMContentLoaded", montar, { once: true });
})();
