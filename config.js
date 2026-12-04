// ============================================================
//  config.js — ÚNICO archivo que se edita para cambiar datos
//  (lugares, orden, teléfonos, WhatsApp, URL del sitio).
// ============================================================
window.CONFIG = {
  // URL final del sitio (la misma que lleva el QR, sin "?utm_source=qr")
  urlSitio: "https://luisvidel2012-ship-it.github.io/app-dr-luis-vieras-agenda/",

  // Usuario de Instagram del Dr. (sin @). Mientras esté vacío, los enlaces a Instagram no se muestran.
  instagram: "drluisvieras_dolorcronico",

  doctor: {
    nombre: "Dr. Luis Vieras",
    titulo: "Anestesiología · Medicina intervencionista del dolor",
    ciudad: "Antofagasta, Chile",
    colegioMedico: "38802-5",
    prestadorIndividual: "436839"
  },

  // Mensaje precargado de WhatsApp. {lugar} se reemplaza por el nombre del lugar.
  mensajeWhatsApp:
    "Hola, quisiera agendar una evaluación con el Dr. Luis Vieras en {lugar}. " +
    "Mi nombre es: ___. Previsión: ___. Teléfono de contacto: ___.",

  // Orden exacto de aparición. Bupa no tiene WhatsApp: solo llamada.
  lugares: [
    { orden: 1, nombre: "Clínica Austral", dia: "Lunes desde las 17:30 hrs",
      direccion: "Manuel Antonio Matta 1819, Antofagasta",
      whatsapp: "56996604288", telefonoFijo: "552425659" },
    { orden: 2, nombre: "Centro Médico Magallanes", dia: "Martes desde las 17:30 hrs",
      direccion: "Gral. Manuel Baquedano 50, Antofagasta",
      whatsapp: "56972103618", horarioCentro: "09:00-13:00 y 15:00-19:00" },
    { orden: 3, nombre: "Clínica Bupa Antofagasta (Edificio Pukará)", dia: "Miércoles desde las 17:00 hrs",
      direccion: "Manuel Antonio Matta 1868, Edificio Pukará, Antofagasta", piso: "2.º piso",
      whatsapp: null, telefonos: ["6007120020", "553230905"] }
  ]
};
