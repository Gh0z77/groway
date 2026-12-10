// ===== Edit these: contacts, sample prices (so'm per m²), plants per m² =====
// telegram: leave '' to hide Telegram buttons
export const CFG = {
  telegram: '',
  phone: '+998 55 515 22 23',
  width: 8,
  rate: { std: 420000, full: 610000 },
  density: { tomato: 2.5, cucumber: 2.2, straw: 7, greens: 16 },
};
export const TEL = 'tel:' + CFG.phone.replace(/\s/g, '');

// app switches, named as in the Groway app
export const TILES = [
  ['w1', '1-qavat oynasi', 'Pastki yon oyna'],
  ['w2', '2-qavat oynasi', 'Yuqori yon oyna'],
  ['mato', 'Mato qavati', 'Issiqlikni saqlaydi'],
  ['fan', 'Ventilyator', 'Sovutish paneli bilan'],
  ['heat', 'Isitkich', 'Kerakli harorat'],
  ['cam', 'Kamera', 'Jonli efir'],
];
export const NAME = Object.fromEntries(TILES.map(t => [t[0], t[1]]));
export const VERB = { w1: ['yopish', 'ochish'], w2: ['yopish', 'ochish'], mato: ['yopish', 'ochish'], fan: ["o'chirish", 'yoqish'], heat: ["o'chirish", 'yoqish'] };
export const OFF = { w1: 0, w2: 0, mato: 0, fan: 0, heat: 0, cam: 0 };
// what the demo presses, every 2 s, until the visitor touches a switch
export const DEMO = [['w1', 1], ['w2', 1], ['fan', 1], ['fan', 0], ['w2', 0], ['w1', 0], ['mato', 1], ['heat', 1], ['heat', 0], ['mato', 0]];
// night amount per section (0 dusk … 1 night), same order as sections with data-k
export const NIGHT = [0, 0.12, 0.38, 1, 0.75, 0.15, 0.5];

export const CHOICES = {
  len: [[20, '8×20 m'], [30, '8×30 m'], [40, '8×40 m'], [50, '8×50 m']],
  crop: [['tomato', 'Pomidor'], ['cucumber', 'Bodring'], ['straw', 'Qulupnay'], ['greens', "Ko'katlar"]],
  pkg: [['std', 'Standart'], ['full', "To'liq: isitish va kamera bilan"]],
};
