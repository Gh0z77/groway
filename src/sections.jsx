import { CFG, TEL } from './config.js';

const Leaf = ({ size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
    <path d="M16 26c0-6 1-10 7-12-1 6-3 9-7 10" fill="#3fbf6a" />
    <path d="M16 26c0-4-1-7-5-8 0 4 2 6 5 7" fill="#a6e8b9" />
  </svg>
);

export function Nav() {
  return (
    <header className="nav">
      <a className="logo" href="#top">
        <svg width="28" height="28" viewBox="0 0 32 32" aria-hidden="true">
          <path d="M4 26V14a12 12 0 0 1 24 0v12z" fill="none" stroke="#3fbf6a" strokeWidth="2.5" />
          <path d="M16 26c0-6 1-10 7-12-1 6-3 9-7 10" fill="#3fbf6a" />
          <path d="M16 26c0-4-1-7-5-8 0 4 2 6 5 7" fill="#a6e8b9" />
        </svg>
        Groway
      </a>
      <nav className="links">
        <a href="#build">Qanday quramiz</a><a href="#control">Boshqaruv</a><a href="#config">Hisoblash</a><a href="#contact">Aloqa</a>
      </nav>
      <a className="btn sm" href="#contact">Bog'lanish</a>
    </header>
  );
}

export function Hero({ ready }) {
  // hero text appears one line after another once the intro curtain lifts
  const rv = n => ({ className: 'rv' + (ready ? ' in' : ''), style: { transitionDelay: 0.9 + n * 0.18 + 's' } });
  return (
    <section id="top" className="hero" data-k>
      <div className="wrap">
        <h1 {...rv(0)}>Issiqxonangiz — telefoningizda</h1>
        <p {...rv(1)} className={rv(1).className + ' lead'}>
          Issiqxonani quramiz va Groway AI boshqaruv tizimini o'rnatamiz. Oynalar, mato qavati, ventilyator, isitkich, sensorlar va kamera — hammasi bitta ilovada, istalgan joydan.
        </p>
        <div {...rv(2)} className={rv(2).className + ' cta'}>
          <a className="btn" href="#config">Narxini hisoblash</a>
          <a className="btn ghost" href="#control">Boshqaruvni sinab ko'rish</a>
        </div>
        <div {...rv(3)} className={rv(3).className + ' tags'}>
          {['Loyiha', 'Qurilish', 'Uskunalar', 'AI boshqaruv', 'Servis'].map(t => <span key={t}>{t}</span>)}
        </div>
      </div>
    </section>
  );
}

const STEPS = [
  ['Loyiha', "Yeringizni o'lchaymiz, ekin va iqlimga mos loyiha chizamiz."],
  ['Karkas va plyonka', 'Mustahkam karkas, ikki qavat yon oynalar va issiqlikni saqlaydigan mato qavati.'],
  ['Uskunalar', 'Ventilyatorlar, sovutish paneli, isitkichlar, sensorlar, kamera va tomdagi ob-havo stansiyasi.'],
  ['Groway AI boshqaruv', "Hammasi bitta boshqaruv blokiga ulanadi. Telefoningizga ilovani o'rnatib, ishlatishni o'rgatamiz."],
];

export function Build({ step }) {
  return (
    <section id="build" className="tall" data-k>
      <div className="sticky"><div className="wrap">
        <div className="panel rv">
          <h2>Bo'sh yerdan tayyor issiqxonagacha</h2>
          <ol className="steps">
            {STEPS.map(([b, s], i) => (
              <li key={b} className={i <= step ? 'on' : ''}><span className="n">{i + 1}</span><b>{b}</b><span>{s}</span></li>
            ))}
          </ol>
        </div>
      </div></div>
    </section>
  );
}

export function Night() {
  return (
    <section id="night" data-k style={{ minHeight: '150vh' }}>
      <div className="wrap">
        <div className="note rv" aria-hidden="true">
          <span className="ic"><Leaf size={22} /></span>
          <b>Groway <small>hozir</small></b>
          <span>Tashqarida −8°C. Qoida ishladi: oynalar yopildi, mato qavati yopildi, isitkich yoqildi.</span>
        </div>
        <div className="panel rv">
          <h2>Tashqarida qor. Ichkarida yoz.</h2>
          <p className="lead" style={{ margin: 0 }}>
            Siz qoida qo'yasiz, Groway o'zi bajaradi. Kechasi sovuq tushsa, oynalar yopiladi, mato qavati yopiladi, isitkich yoqiladi va telefoningizga xabar keladi.
          </p>
        </div>
      </div>
    </section>
  );
}

const FEATURES = [
  [<><path d="M20 38V14M8 12h24" stroke="#9fd8ff" strokeWidth="3" strokeLinecap="round" /><circle cx="8" cy="9" r="4" fill="#9fd8ff" /><path d="M28 7l8 5-8 5z" fill="#9fd8ff" /></>,
    'Ob-havo stansiyasi', "Tomdagi stansiya tashqi harorat, shamol, yorug'lik va yomg'irni o'lchaydi."],
  [<><rect x="5" y="6" width="30" height="28" rx="3" fill="none" stroke="#a6e8b9" strokeWidth="3" /><path d="M5 20h30M12 13h16" stroke="#a6e8b9" strokeWidth="3" /></>,
    'Motorli oynalar va mato qavati', 'Ikki qavat yon oynalar va issiqlik saqlaydigan mato qavati bitta tugma bilan ochiladi-yopiladi.'],
  [<><circle cx="20" cy="20" r="15" fill="none" stroke="#3fbf6a" strokeWidth="3" /><path d="M20 20l0-11a6 6 0 0 1 0 11zM20 20l10 5a6 6 0 0 1-10-5zM20 20l-10 5a6 6 0 0 0 10-5z" fill="#3fbf6a" /></>,
    'Ventilyator va sovutish paneli', 'Katta ventilyatorlar issiq havoni chiqaradi, nam panel orqali salqin havo kiradi.'],
  [<path d="M20 4c2 7 10 10 10 19a10 10 0 0 1-20 0c0-5 3-7 4-11 2 3 3 4 5 4-2-5-1-9 1-12z" fill="#ffb347" />,
    'Isitkichlar', "Isitkichlar siz belgilagan haroratni tun bo'yi bir xil ushlab turadi."],
  [<><rect x="16" y="5" width="8" height="22" rx="4" fill="none" stroke="#ff7a5c" strokeWidth="3" /><circle cx="20" cy="29" r="7" fill="#ff7a5c" /></>,
    'Sensorlar', 'Havo harorati, namlik, tuproq namligi va pH doim kuzatiladi.'],
  [<><rect x="4" y="11" width="22" height="18" rx="4" fill="none" stroke="#d6e4f5" strokeWidth="3" /><path d="M26 17l10-5v16l-10-5z" fill="#d6e4f5" /></>,
    'Kamera', "Issiqxonani jonli efirda ko'rasiz, o'tgan kunlarni arxivdan."],
];

export function Features() {
  return (
    <section id="features" className="band" data-k>
      <div className="wrap">
        <h2 className="rv">Hammasi bitta tizimda</h2>
        <p className="lead rv">Har bir uskuna Groway boshqaruv blokiga ulanadi va ilovada ko'rinadi. Me'yordan chiqqan har bir ko'rsatkich haqida darhol xabar olasiz.</p>
        <div className="grid rv">
          {FEATURES.map(([icon, h, p]) => (
            <div key={h}><svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">{icon}</svg><h3>{h}</h3><p>{p}</p></div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" data-k>
      <div className="wrap panel rv">
        <h2>Loyihangizni birga muhokama qilamiz</h2>
        <p className="lead" style={{ marginInline: 'auto' }}>Qo'ng'iroq qiling: yeringizni ko'rib, aniq loyiha va smeta tayyorlaymiz.</p>
        <a className="num" href={TEL}>{CFG.phone}</a>
        <div className="contacts">
          <a className="btn" href={TEL}>Qo'ng'iroq qilish</a>
          {CFG.telegram && <a className="btn ghost" href={CFG.telegram} target="_blank" rel="noopener">Telegramga yozish</a>}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return <footer><span>© 2026 Groway — AI boshqaruv tizimi</span><span>UzGrow · MECON.UZ</span></footer>;
}
