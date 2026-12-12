// ===== Edit these: contacts, sample prices (so'm per m²), plants per m² =====
// telegram: leave '' to hide Telegram buttons
export const CFG = {
  telegram: '',
  phone: '+998 94 137 23 37',
  width: 8,
  rate: { std: 420000, full: 610000 },
  density: { tomato: 2.5, cucumber: 2.2, straw: 7, greens: 16 },
};
export const TEL = 'tel:' + CFG.phone.replace(/\s/g, '');

export const CHOICES = {
  len: [[20, '8×20 m'], [30, '8×30 m'], [40, '8×40 m'], [50, '8×50 m']],
  crop: [['tomato', 'Pomidor'], ['cucumber', 'Bodring'], ['straw', 'Qulupnay'], ['greens', "Ko'katlar"]],
  pkg: [['std', 'Standart'], ['full', "To'liq: isitish va kamera bilan"]],
};
