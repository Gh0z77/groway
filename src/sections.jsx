import { useEffect, useState } from 'react';
import { CFG, TEL } from './config.js';

// photos are frames from the Groway demo video (public/img)
const Img = ({ src, alt, ...p }) => <img src={`img/${src}.webp`} alt={alt} loading="lazy" decoding="async" {...p} />;

const P = {
  arrow: 'M5 12h14M13 6l6 6-6 6',
  phone: 'M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM11 18h2',
  cloud: 'M7 18h10a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.1 9.2 4.5 4.5 0 0 0 7 18z',
  window: 'M4 4h16v16H4zM4 12h16M12 4v16',
  wind: 'M3 8h11a3 3 0 1 0-3-3M3 12h16a3 3 0 1 1-3 3M3 16h7',
  flame: 'M12 22c4 0 7-3 7-7 0-5-5-7-5-12-3 2-4 5-4 8-1-1-2-2-2-4-2 2-3 5-3 8 0 4 3 7 7 7z',
  thermo: 'M14 14.8V4a2 2 0 0 0-4 0v10.8a4 4 0 1 0 4 0z',
  camera: 'M4 7h3l2-3h6l2 3h3a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
  cpu: 'M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4',
  zap: 'M13 2L4 14h7l-1 8 9-12h-7z',
  wifi: 'M2 9a15 15 0 0 1 20 0M5 13a10 10 0 0 1 14 0M8.5 16.5a5 5 0 0 1 7 0M12 20h.01',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',
};
const Ic = ({ n, s = 20 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={P[n]} /></svg>
);
const Logo = () => (
  <a className="logo" href="#top">
    <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true">
      <path d="M4 26V14a12 12 0 0 1 24 0v12z" fill="none" stroke="#22c55e" strokeWidth="2.5" />
      <path d="M16 26c0-6 1-10 7-12-1 6-3 9-7 10" fill="#22c55e" />
      <path d="M16 26c0-4-1-7-5-8 0 4 2 6 5 7" fill="#86efac" />
    </svg>
    groway
  </a>
);
const Head = ({ badge, title, sub }) => (
  <div className="head rv">
    <span className="badge">{badge}</span>
    <h2>{title}</h2>
    {sub && <p className="lead">{sub}</p>}
  </div>
);

const LINKS = [['#about', 'Biz haqimizda'], ['#features', 'Imkoniyatlar'], ['#gallery', 'Suratlar'], ['#how', 'Qanday ishlaydi'], ['#contact', 'Aloqa']];

export function Nav() {
  return (
    <header className="nav">
      <div className="wrap nav-in">
        <Logo />
        <nav className="links">{LINKS.map(([h, t]) => <a key={h} href={h}>{t}</a>)}</nav>
        <a className="btn sm" href="#contact">Bog'lanish</a>
      </div>
    </header>
  );
}

const SLIDES = [
  ['hero', 'Planshetdan boshqaruv'],
  ['fabric', 'Motorli oynalar va mato qavati'],
  ['controller', 'Groway AI boshqaruv bloki'],
];
const CHIPS = [['phone', 'Telefondan boshqaruv'], ['clock', '24/7 nazorat'], ['zap', 'Avtomatik qoidalar'], ['camera', 'Jonli kamera']];

export function Hero() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setI(v => (v + 1) % SLIDES.length), 4500);
    return () => clearInterval(t);
  }, []);
  return (
    <section id="top" className="hero">
      <div className="wrap hero-in">
        <div>
          <span className="badge">Aqlli issiqxona tizimi</span>
          <h1>Issiqxonangizni <span className="grad">telefondan</span> boshqaring</h1>
          <p className="lead">
            Issiqxonani quramiz va Groway AI tizimini o'rnatamiz. Oynalar, mato qavati, ventilyator, isitkich, sensorlar va kamera — hammasi bitta ilovada.
          </p>
          <div className="cta">
            <a className="btn" href="#contact">Bog'lanish <Ic n="arrow" s={18} /></a>
            <a className="btn ghost" href="#features">Imkoniyatlar</a>
          </div>
          <ul className="pills">
            {['Ob-havo stansiyasi', 'Motorli oynalar', 'Isitish', 'Sensorlar'].map(t => <li key={t}>{t}</li>)}
          </ul>
        </div>
        <div className="show">
          <span className="badge sm">Groway AI</span>
          <div className="slides">
            {SLIDES.map(([src, cap], k) => (
              <figure key={src} className={k === i ? 'on' : ''} aria-hidden={k !== i}>
                <Img src={src} alt={cap} width="720" height="405" loading={k ? 'lazy' : 'eager'} fetchpriority={k ? undefined : 'high'}
                  {...(src === 'hero' && { srcSet: 'img/hero-640.webp 640w, img/hero.webp 1100w', sizes: '(max-width: 900px) 100vw, 540px' })} />
                <figcaption>{cap}</figcaption>
              </figure>
            ))}
          </div>
          <div className="dots">
            {SLIDES.map(([src, cap], k) => <button key={src} aria-label={cap} aria-pressed={k === i} onClick={() => setI(k)} />)}
          </div>
          <ul className="chips4">{CHIPS.map(([n, t]) => <li key={t}><Ic n={n} s={16} />{t}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}

const STATS = [['24/7', 'Uzluksiz nazorat'], ['6', 'Uskuna turi bitta tizimda'], ['1', 'Ilovada hammasi'], ['100%', 'Telefondan boshqaruv']];

export function Stats() {
  return (
    <section className="stats-sec">
      <div className="wrap stats rv">
        {STATS.map(([n, t]) => <div key={t}><b>{n}</b><span>{t}</span></div>)}
      </div>
    </section>
  );
}

const TILES = [['wifi', 'IoT'], ['cpu', 'AI'], ['phone', 'Ilova'], ['camera', 'Kamera']];

export function About() {
  return (
    <section id="about" className="sec">
      <div className="wrap two">
        <div className="rv">
          <span className="badge">Biz haqimizda</span>
          <h2>Groway nima?</h2>
          <p className="lead">
            Groway — issiqxona uchun <b>AI boshqaruv tizimi</b>. Barcha uskunalar bitta boshqaruv blokiga ulanadi, siz esa ularni <b>telefondagi ilova</b> orqali boshqarasiz.
          </p>
          <p className="lead">Biz issiqxonani quramiz, uskunalarni o'rnatamiz, tizimni ishga tushiramiz va ishlatishni o'rgatamiz. Loyihadan servisgacha — bitta jamoa.</p>
        </div>
        <div className="tiles rv">
          {TILES.map(([n, t], k) => <div key={t} className={k % 3 === 0 ? 'hl' : ''}><Ic n={n} s={26} /><span>{t}</span></div>)}
        </div>
      </div>
    </section>
  );
}

const MODULES = [
  ['cloud', '#38bdf8', 'Ob-havo stansiyasi', "Tomdagi stansiya tashqi ob-havoni o'lchab, tizimga yuboradi.", ['Tashqi harorat', 'Shamol tezligi', "Yomg'ir va qor"]],
  ['window', '#22c55e', 'Oynalar va mato qavati', 'Ikki qavat yon oynalar va issiqlik saqlaydigan mato motor bilan ochiladi-yopiladi.', ['1-qavat va 2-qavat oynasi', 'Mato qavati', 'Bir tugma bilan']],
  ['wind', '#2dd4bf', 'Ventilyatsiya va sovutish', 'Issiq havo chiqariladi, nam panel orqali salqin havo kiradi.', ['Katta chiqaruvchi ventilyatorlar', 'Nam sovutish paneli', 'Havo aylantirish']],
  ['flame', '#fb923c', 'Isitish', 'Isitkichlar siz belgilagan haroratni kechayu kunduz ushlab turadi.', ['Devor isitkichlari', 'Kerakli harorat', 'Tungi avtomatik rejim']],
  ['thermo', '#a78bfa', 'Sensorlar va ogohlantirish', "Ko'rsatkich me'yordan chiqsa, telefoningizga darhol xabar keladi.", ['Havo harorati va namligi', 'Tuproq namligi va pH', 'Darhol xabarnoma']],
  ['camera', '#f472b6', 'Kamera', "Issiqxona ichini istalgan joydan jonli ko'rasiz.", ['Jonli efir', 'Arxiv yozuvlari', 'Telefonda va planshetda']],
];

export function Features() {
  return (
    <section id="features" className="sec glow">
      <div className="wrap">
        <Head badge="Imkoniyatlar" title="Bitta tizim — 6 ta yo'nalish" sub="Har bir uskuna Groway boshqaruv blokiga ulanadi va ilovada ko'rinadi." />
        <div className="mods">
          {MODULES.map(([n, c, h, p, li]) => (
            <article key={h} className="mod rv" style={{ '--c': c }}>
              <span className="ic"><Ic n={n} s={22} /></span>
              <h3>{h}</h3>
              <p>{p}</p>
              <ul>{li.map(x => <li key={x}>{x}</li>)}</ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const PHOTOS = [
  ['build', 'Qurilgan issiqxona'], ['equip', 'Eshik va ventilyatorlar'], ['pad', 'Sovutish paneli'],
  ['heater', 'Isitkich'], ['weather', 'Ob-havo stansiyasi'], ['app', 'Ilovada boshqaruv'],
];

export function Gallery() {
  return (
    <section id="gallery" className="sec">
      <div className="wrap">
        <Head badge="Suratlar" title="Haqiqiy loyihadan" sub="Biz qurgan va ishga tushirgan issiqxona." />
        <div className="gal">
          {PHOTOS.map(([src, cap]) => (
            <figure key={src} className="rv"><Img src={src} alt={cap} width="720" height="405" /><figcaption>{cap}</figcaption></figure>
          ))}
        </div>
      </div>
    </section>
  );
}

const STEPS = [
  ["Maydonni ko'ramiz", "Yer o'lchami, ekin va iqlimga qarab loyiha tayyorlaymiz."],
  ['Issiqxonani quramiz', 'Karkas, plyonka, ikki qavat oynalar va mato qavati.'],
  ["Uskunalarni o'rnatamiz", 'Ventilyatsiya, isitish, sensorlar, kamera va boshqaruv bloki.'],
  ['Telefondan boshqarasiz', "Ilovani o'rnatib, ishlatishni o'rgatamiz."],
];

export function How() {
  return (
    <section id="how" className="sec glow">
      <div className="wrap">
        <Head badge="Qanday ishlaydi" title="To'rt qadamda tayyor" />
        <ol className="how">
          {STEPS.map(([h, p], k) => (
            <li key={h} className="rv"><span className="num">0{k + 1}</span><h3>{h}</h3><p>{p}</p></li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="sec glow">
      <div className="wrap">
        <Head badge="Aloqa" title={<>Keling, <span className="grad">aqlli issiqxona</span> quramiz</>} sub="Qo'ng'iroq qiling — yeringizni ko'rib, aniq loyiha va smeta tayyorlaymiz." />
        <div className="contact rv">
          <div className="box">
            <h3>Bog'lanish</h3>
            <a className="row" href={TEL}><span className="ic"><Ic n="phone" s={18} /></span><span><small>Telefon</small>{CFG.phone}</span></a>
            {CFG.telegram && <a className="row" href={CFG.telegram} target="_blank" rel="noopener"><span className="ic"><Ic n="arrow" s={18} /></span><span><small>Telegram</small>Yozish</span></a>}
            <div className="row"><span className="ic"><Ic n="cpu" s={18} /></span><span><small>Hamkorlar</small>UzGrow · MECON.UZ</span></div>
          </div>
          <div className="box call">
            <p>Savolingiz bormi? Bitta qo'ng'iroq yetarli.</p>
            <a className="big" href={TEL}>{CFG.phone}</a>
            <a className="btn" href={TEL}>Qo'ng'iroq qilish <Ic n="arrow" s={18} /></a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="wrap foot">
        <div><Logo /><p>Issiqxona uchun AI boshqaruv tizimi.</p></div>
        <div><h4>Bo'limlar</h4>{LINKS.map(([h, t]) => <a key={h} href={h}>{t}</a>)}</div>
        <div><h4>Aloqa</h4><a href={TEL}>{CFG.phone}</a><span>UzGrow · MECON.UZ</span></div>
      </div>
      <div className="wrap copy">© 2026 Groway. Barcha huquqlar himoyalangan.</div>
    </footer>
  );
}
