/**
 * English Dictionary (EN-US).
 * Tô de Férias Turismo Maragogi.
 */
import type { TranslationDict } from './pt';

export const en: TranslationDict = {
  nav: {
    home: 'Home',
    boatTours: 'Speedboat Tours',
    buggyTours: 'Buggy Tours',
    tideTable: 'Tide Table',
    about: 'About Us',
    contact: 'Contact',
    cta: 'Book on WhatsApp',
    contactUs: 'Contact Us',
    chooseTour: 'Choose My Tour',
    whatsappBtn: 'Chat on WhatsApp',
  },
  topbar: {
    tideToday: 'Today\'s Tide (Maragogi):',
    loading: 'Loading Maragogi tide and weather...',
    tideHigh: 'High Tide',
    tideLow: 'Low Tide',
    fallbackTide: 'Check updated tide table',
    seeTable: 'Full tide table',
  },
  weather: {
    clear: 'Clear sky',
    partly_cloudy: 'Partly cloudy',
    cloudy: 'Cloudy',
    fog: 'Fog',
    drizzle: 'Drizzle',
    rain: 'Rain',
    snow: 'Snow',
    storm: 'Storm',
  },
  tide: {
    months: [
      'January',
      'February',
      'March',
      'April',
      'May',
      'June',
      'July',
      'August',
      'September',
      'October',
      'November',
      'December',
    ],
    weekdaysShort: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    legend: {
      goodTitle: 'Green — Natural Pools Window',
      goodDesc: 'Low tide during daytime sunlight. Best window to visit the coral barrier reefs and Moses Path sandbank.',
      midTitle: 'Amber — Low Tide Outside Peak Window',
      midDesc: 'Low tide outside peak sunlight hours or depth for reef walking. Great for scenic coastline boat tours.',
      highTitle: 'Coral — High Tide',
      highDesc: 'Higher sea level. Ideal for coastal sailing, deep water swimming, and beach buggy excursions.',
    },
  },
  footer: {
    description:
      'Private and shared speedboat tours across the crystal-clear waters of Maragogi, Alagoas — with warm local hospitality and transparent itineraries.',
    linksTitle: 'Navigation',
    toursTitle: 'Our Tours',
    contactTitle: 'Customer Care',
    rights: '© 2026 Tô de Férias Turismo Maragogi. All rights reserved.',
  },
};
