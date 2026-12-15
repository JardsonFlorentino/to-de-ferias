/**
 * Diccionario en Español (ES).
 * Tô de Férias Turismo Maragogi.
 */
import type { TranslationDict } from './pt';

export const es: TranslationDict = {
  nav: {
    home: 'Inicio',
    boatTours: 'Paseos en Lancha',
    buggyTours: 'Paseos en Buggy',
    tideTable: 'Tabla de Mareas',
    about: 'Sobre Nosotros',
    contact: 'Contacto',
    cta: 'Reservar por WhatsApp',
    contactUs: 'Contáctanos',
    chooseTour: 'Elegir Mi Paseo',
    whatsappBtn: 'Hablar por WhatsApp',
  },
  topbar: {
    tideToday: 'Marea hoy (Maragogi):',
    loading: 'Cargando marea y clima de Maragogi...',
    tideHigh: 'Marea Alta',
    tideLow: 'Marea Baja',
    fallbackTide: 'Consulta la tabla de mareas actualizada',
    seeTable: 'Ver tabla completa',
  },
  weather: {
    clear: 'Cielo despejado',
    partly_cloudy: 'Sol con nubes',
    cloudy: 'Nublado',
    fog: 'Niebla',
    drizzle: 'Llovizna',
    rain: 'Lluvia',
    snow: 'Nieve',
    storm: 'Tormenta',
  },
  tide: {
    months: [
      'Enero',
      'Febrero',
      'Marzo',
      'Abril',
      'Mayo',
      'Junio',
      'Julio',
      'Agosto',
      'Septiembre',
      'Octubre',
      'Noviembre',
      'Diciembre',
    ],
    weekdaysShort: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'],
    legend: {
      goodTitle: 'Verde — Piscinas Naturales',
      goodDesc: 'Marea baja en horario solar. Mejor ventana para explorar las piscinas naturales y el banco de arena Camino de Moisés.',
      midTitle: 'Ámbar — Marea Baja Fuera de la Ventana Óptima',
      midDesc: 'Marea baja fuera del horario ideal de sol o profundidad. Buena opción para paseos panorámicos por la costa.',
      highTitle: 'Coral — Marea Alta',
      highDesc: 'Nivel más alto del mar. Ideal para navegación panorámica por las playas y baño en aguas más profundas.',
    },
  },
  footer: {
    description:
      'Paseos en lancha privados y compartidos por las aguas cristalinas de Maragogi, Alagoas — con atención cálida y recorridos transparentes.',
    linksTitle: 'Navegación',
    toursTitle: 'Nuestros Paseos',
    contactTitle: 'Atención al Cliente',
    rights: '© 2026 Tô de Férias Turismo Maragogi. Todos los derechos reservados.',
  },
};
