import { TILES } from './config.js';

// The control section: a copy of the Groway app screen. Pressing a tile drives the 3D greenhouse.
export default function PhoneApp({ tg, onToggle, setp, onSetp, r, log }) {
  return (
    <section id="control" className="tall" data-k>
      <div className="sticky"><div className="wrap ctl">
        <div className="txt rv">
          <h2>Bir tugma — butun issiqxona</h2>
          <p className="lead">Oynalar, mato qavati, ventilyator va isitkich bitta ekranda. Tugmani bosing: issiqxona shu zahoti javob beradi, ko'rsatkichlar jonli o'zgaradi. Kamerani yoqib, ichini jonli ko'ring.</p>
        </div>
        <div className="phone rv"><div className="app">
          <div className="app-h"><div><small>Xayrli kun!</small><b>Issiqxona №1</b></div><span className="live">Onlayn</span></div>
          <div className="wx"><b>{r.wT}</b><span>Tashqarida · ob-havo stansiyasi<br /><span>{r.wS}</span></span></div>
          <div className="reads">
            <div><small>Harorat <span className={'tag' + (r.ok ? '' : ' bad')}>{r.ok ? 'Yaxshi' : 'Xavf'}</span></small><b>{r.rT}</b></div>
            <div><small>Namlik</small><b>{r.rH}</b></div>
            <div><small>Tuproq</small><b>{r.rS}</b></div>
          </div>
          <div className="log">{log}</div>
          <div className="tgs">
            {TILES.map(([k, name, sub]) => (
              <button key={k} className="tg" aria-pressed={!!tg[k]} onClick={() => onToggle(k)}>
                <b>{name}</b><small>{sub}</small><i />
              </button>
            ))}
          </div>
          <label className="rng">
            <span>Kerakli harorat <output>{setp}°</output></span>
            <input type="range" min="14" max="30" value={setp} onChange={e => onSetp(+e.target.value)} />
          </label>
        </div></div>
      </div></div>
    </section>
  );
}
