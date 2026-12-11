import { CFG, TEL } from './config.js';

// photos are frames from the Groway demo video (public/img)
const Img = ({ src, alt, ...p }) => <img src={`img/${src}.webp`} alt={alt} loading="lazy" decoding="async" {...p} />;

export function Nav() {
  return (
    <header className="nav">
      <div className="wrap nav-in">
        <a className="logo" href="#top">
          <svg width="28" height="28" viewBox="0 0 32 32" aria-hidden="true">
            <path d="M4 26V14a12 12 0 0 1 24 0v12z" fill="none" stroke="currentColor" strokeWidth="2.5" />
            <path d="M16 26c0-6 1-10 7-12-1 6-3 9-7 10" fill="#2f9e57" />
            <path d="M16 26c0-4-1-7-5-8 0 4 2 6 5 7" fill="#8fd3a5" />
          </svg>
          Groway
        </a>
        <nav className="links">
          <a href="#steps">Qanday ishlaymiz</a><a href="#equipment">Uskunalar</a><a href="#app">Ilova</a><a href="#config">Narx</a>
        </nav>
        <a className="btn sm" href={TEL}>Qo'ng'iroq qilish</a>
      </div>
    </header>
  );
}

export function Hero() {
  return (
    <section id="top" className="hero">
      <div className="wrap hero-in">
        <div>
          <p className="eyebrow">Groway · aqlli issiqxonalar</p>
          <h1>Issiqxonangiz&nbsp;— telefoningizda</h1>
          <p className="lead">
            Issiqxonani quramiz va Groway AI boshqaruv tizimini o'rnatamiz. Oynalar, mato qavati, ventilyator, isitkich, sensorlar va kamera bitta ilovada, istalgan joydan boshqariladi.
          </p>
          <div className="cta">
            <a className="btn" href="#config">Narxini hisoblash</a>
            <a className="btn ghost" href="#app">Ilova qanday ishlaydi</a>
          </div>
          <ul className="facts">
            <li><b>Loyihadan servisgacha</b>hammasini o'zimiz qilamiz</li>
            <li><b>Bitta ilova</b>barcha uskunalar uchun</li>
            <li><b>Avtomatik qoidalar</b>Groway o'zi kuzatadi</li>
          </ul>
        </div>
        <Img src="hero" srcSet="img/hero-640.webp 640w, img/hero.webp 1100w" sizes="(max-width: 900px) 100vw, 560px" alt="Issiqxona ichida planshetda Groway ilovasi" width="1280" height="720" loading="eager" fetchpriority="high" />
      </div>
    </section>
  );
}

const STEPS = [
  ['build', "Bo'sh maydondagi tayyor plyonkali issiqxona", 'Issiqxonani quramiz', "Yeringizni o'lchaymiz va mustahkam karkas, plyonka, ikki qavat yon oynalar hamda mato qavati bilan quramiz."],
  ['equip', "Issiqxona ichidagi eshik va ventilyatorlar", "Uskunalarni o'rnatamiz", "Ventilyatorlar, sovutish paneli, isitkichlar, sensorlar, kamera va ob-havo stansiyasi bitta boshqaruv blokiga ulanadi."],
  ['app', 'Planshetda Groway ilovasining tugmalari', 'Telefondan boshqarasiz', "Ilovani o'rnatib, ishlatishni o'rgatamiz. Keyin issiqxona har doim qo'lingizda."],
];

export function Steps() {
  return (
    <section id="steps" className="sec">
      <div className="wrap">
        <h2>Bo'sh yerdan tayyor issiqxonagacha</h2>
        <ol className="steps">
          {STEPS.map(([src, alt, h, p], i) => (
            <li key={src} className="card">
              <Img src={src} alt={alt} width="800" height="450" />
              <div className="card-b"><span className="n">{i + 1}</span><h3>{h}</h3><p>{p}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const EQUIP = [
  ['weather', 'Tomdagi ob-havo stansiyasi', 'Ob-havo stansiyasi', "Tashqi harorat, shamol va yomg'irni o'lchaydi. Shunga qarab tizim oynalarni o'zi yopadi yoki ochadi."],
  ['fabric', 'Issiqxona ichidagi oq mato qavati', 'Oynalar va mato qavati', "Ikki qavat yon oynalar va issiqlikni saqlaydigan mato qavati motor bilan ochiladi-yopiladi."],
  ['fan', 'Katta chiqaruvchi ventilyator', 'Ventilyatorlar', 'Katta ventilyatorlar issiq havoni tashqariga chiqaradi.'],
  ['pad', 'Jigarrang sovutish paneli', 'Sovutish paneli', "Nam panel orqali kirgan havo salqinlab, yozgi issiqni pasaytiradi."],
  ['heater', 'Devordagi isitkich', 'Isitkichlar', "Siz belgilagan haroratni kechasi ham bir xil ushlab turadi."],
  ['camera', 'Planshetda kamera tasviri', 'Kamera', "Issiqxona ichini jonli efirda ko'rasiz, o'tgan kunlarni arxivdan."],
];

export function Equipment() {
  return (
    <section id="equipment" className="sec alt">
      <div className="wrap">
        <h2>Hammasi bitta tizimda</h2>
        <p className="lead">Har bir uskuna Groway boshqaruv blokiga ulanadi va ilovada ko'rinadi.</p>
        <div className="grid">
          {EQUIP.map(([src, alt, h, p]) => (
            <article key={src} className="card">
              <Img src={src} alt={alt} width="800" height="450" />
              <div className="card-b"><h3>{h}</h3><p>{p}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const APP_POINTS = [
  ['Bir tugma bilan boshqaruv', "Oynalar, mato qavati, ventilyator va isitkichni yoqing yoki o'chiring."],
  ['Sensorlar va ogohlantirish', "Harorat, namlik, tuproq namligi va pH. Me'yordan chiqsa, darhol xabar keladi."],
  ['Avtomatik qoidalar', "Masalan, kechasi sovuq tushsa, oynalar yopiladi va isitkich yoqiladi."],
  ['Jonli kamera', "Issiqxona ichini istalgan joydan ko'rasiz."],
];

export function AppControl() {
  return (
    <section id="app" className="sec dark">
      <div className="wrap two">
        <div>
          <h2>Bir ilova — butun issiqxona</h2>
          <ul className="checks">
            {APP_POINTS.map(([b, s]) => <li key={b}><b>{b}</b><span>{s}</span></li>)}
          </ul>
        </div>
        <div className="pair">
          <Img src="camera" alt="Ilovadagi kamera bo'limi" width="800" height="450" />
          <Img src="controller" alt="Groway AI boshqaruv bloki" width="800" height="450" />
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="sec">
      <div className="wrap contact">
        <h2>Loyihangizni birga muhokama qilamiz</h2>
        <p className="lead">Qo'ng'iroq qiling: yeringizni ko'rib, aniq loyiha va smeta tayyorlaymiz.</p>
        <a className="num" href={TEL}>{CFG.phone}</a>
        <div className="cta">
          <a className="btn" href={TEL}>Qo'ng'iroq qilish</a>
          {CFG.telegram && <a className="btn ghost" href={CFG.telegram} target="_blank" rel="noopener">Telegramga yozish</a>}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return <footer><div className="wrap foot"><span>© 2026 Groway — AI boshqaruv tizimi</span><span>UzGrow · MECON.UZ</span></div></footer>;
}
