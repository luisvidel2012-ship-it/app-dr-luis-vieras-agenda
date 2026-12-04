(function () {
  "use strict";
  var C = window.CONFIG;
  var $ = function (s) { return document.querySelector(s); };

  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function esc(t) {
    return String(t).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function fmtTel(n) {
    var d = String(n).replace(/\D/g, "");
    if (d.length === 10) return d.slice(0, 3) + " " + d.slice(3, 6) + " " + d.slice(6);
    if (d.length === 9) return d.slice(0, 2) + " " + d.slice(2, 5) + " " + d.slice(5);
    return d;
  }
  function telHref(n) {
    var d = String(n).replace(/\D/g, "");
    return "tel:" + (/^(600|800)/.test(d) ? d : "+56" + d);
  }
  function waLink(place) {
    var msg = C.mensajeWhatsApp.replace("{lugar}", place.nombre);
    return "https://wa.me/" + place.whatsapp + "?text=" + encodeURIComponent(msg);
  }
  function mapsLink(place) {
    return "https://www.google.com/maps/search/?api=1&query=" +
      encodeURIComponent(place.nombre + ", " + place.direccion);
  }

  var I = {
    wa: '<svg viewBox="0 0 24 24"><path d="M3 21l1.6-4.6A8.5 8.5 0 1 1 8 19.6L3 21Z"/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.5-2-1-1 .7a4 4 0 0 1-2-2l.7-1-1-2L9 8.5Z"/></svg>',
    tel: '<svg viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/></svg>',
    map: '<svg viewBox="0 0 24 24"><path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11Z"/><circle cx="12" cy="10" r="2.5"/></svg>'
  };

  // ---------- Lugares ----------
  var cont = $("#lugares");
  C.lugares.slice().sort(function (a, b) { return a.orden - b.orden; }).forEach(function (p) {
    var card = el("article", "place");
    card.id = "lugar-" + p.orden;
    var q = el("a", "chip", esc(p.nombre.replace(/ \(.*\)/, "").replace("Antofagasta", "").trim()));
    q.href = "#lugar-" + p.orden;
    $("#quick").appendChild(q);
    var dia = String(p.dia || "");
    var diaTxt = dia.charAt(0) === "[" ? "Día y horario: consulte al agendar" : dia;
    var h = '<span class="n" aria-hidden="true">' + p.orden + "</span>" +
      "<h3>" + esc(p.nombre) + "</h3>" +
      '<p class="dia">' + esc(diaTxt) + "</p>" +
      '<p class="dir">' + I.map + "<span>" + esc(p.direccion) +
      (p.piso ? '<strong class="piso">' + esc(p.piso) + "</strong>" : "") + "</span></p>";
    if (p.horarioCentro) h += '<p class="hor">Horario del centro: ' + esc(p.horarioCentro) + "</p>";
    card.innerHTML = h;
    var row = el("div", "btn-row");
    if (p.whatsapp) {
      row.appendChild(el("a", "btn btn-wa", I.wa + "Agendar por WhatsApp")).href = waLink(p);
      var a = row.lastChild; a.target = "_blank"; a.rel = "noopener";
    }
    var tels = (p.telefonos || []).slice();
    if (p.telefonoFijo) tels.push(p.telefonoFijo);
    tels.forEach(function (t) {
      var b = el("a", "btn btn-ghost sm", I.tel + "Llamar " + fmtTel(t));
      b.href = telHref(t);
      row.appendChild(b);
    });
    var m = el("a", "btn btn-ghost sm", I.map + "Cómo llegar");
    m.href = mapsLink(p); m.target = "_blank"; m.rel = "noopener";
    row.appendChild(m);
    card.appendChild(row);
    if (p.whatsapp) card.appendChild(el("p", "aviso", "No envíe exámenes ni datos de salud por este medio."));
    else card.appendChild(el("p", "bupa-nota", "Agende llamando al centro."));
    cont.appendChild(card);
  });

  // ---------- Instagram (se muestra solo si config.js tiene el usuario) ----------
  var ig = String(C.instagram || "").replace(/^@/, "").replace(/^https?:\/\/(www\.)?instagram\.com\//, "").replace(/[\/?].*$/, "");
  if (/^[A-Za-z0-9._]{1,30}$/.test(ig)) {
    var igUrl = "https://www.instagram.com/" + ig + "/";
    ["#ig-hero", "#ig-contact", "#ig-foot"].forEach(function (s) { var e = $(s); e.href = igUrl; e.hidden = false; });
    $("#ig-contact-t").textContent = "Instagram @" + ig;
    $("#ig-foot-t").textContent = "@" + ig;
  }

  // ---------- Registros ----------
  $("#cm").textContent = C.doctor.colegioMedico;
  $("#pi").textContent = C.doctor.prestadorIndividual;

  // ---------- Menú inferior: sección activa ----------
  var links = [].slice.call(document.querySelectorAll(".tabbar a"));
  var map = { inicio: "inicio", tratamos: "tratamos", consulta: "tratamos", agendar: "agendar", doctor: "agendar", faq: "contacto", contacto: "contacto" };
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) {
          var t = map[e.target.id];
          links.forEach(function (l) {
            var on = l.dataset.t === t;
            l.classList.toggle("on", on);
            if (on) l.setAttribute("aria-current", "page"); else l.removeAttribute("aria-current");
          });
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("main section[id]").forEach(function (s) { io.observe(s); });
  }
  document.querySelector(".alarm-link").addEventListener("click", function () {
    setTimeout(function () { var u = $("#urgencias"); if (u) u.focus({ preventScroll: true }); }, 400);
  });

  // ---------- Instalar PWA / compartir ----------
  var deferred = null, bi = $("#btn-install"), msg = $("#share-msg");
  window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); deferred = e; bi.hidden = false; });
  bi.addEventListener("click", function () {
    if (!deferred) return;
    deferred.prompt(); deferred.userChoice.then(function () { deferred = null; bi.hidden = true; });
  });
  var ua = navigator.userAgent;
  if (/iPhone|iPad|iPod/.test(ua) && !navigator.standalone) { $("#ios-tip").hidden = false; }

  var url = (C.urlSitio || location.href.split("#")[0]);
  $("#btn-share").addEventListener("click", function () {
    var data = { title: "Dr. Luis Vieras · Medicina intervencionista del dolor", text: "Dr. Luis Vieras, anestesiólogo, medicina intervencionista del dolor (Antofagasta).", url: url };
    if (navigator.share) { navigator.share(data).catch(function () {}); return; }
    if (navigator.clipboard) {
      navigator.clipboard.writeText(url).then(function () { msg.textContent = "Enlace copiado. Péguelo en un mensaje."; },
        function () { msg.textContent = url; });
    } else { msg.textContent = url; }
  });

  // ---------- Service worker ----------
  if ("serviceWorker" in navigator && location.protocol.indexOf("http") === 0) {
    window.addEventListener("load", function () { navigator.serviceWorker.register("sw.js").catch(function () {}); });
  }
})();
