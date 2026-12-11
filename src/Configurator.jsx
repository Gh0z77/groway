import { useState } from 'react';
import { CFG, TEL, CHOICES } from './config.js';

const fmt = n => Math.round(n).toLocaleString('ru-RU');

export default function Configurator() {
  const [cfg, setCfg] = useState({ len: 30, crop: 'tomato', pkg: 'full' });
  const area = CFG.width * cfg.len;
  const opt = (g, title) => (
    <div className="opt"><span>{title}</span>
      <div className="chips">
        {CHOICES[g].map(([v, l]) => <button key={v} aria-pressed={cfg[g] === v} onClick={() => setCfg({ ...cfg, [g]: v })}>{l}</button>)}
      </div>
    </div>
  );
  return (
    <section id="config" className="sec">
      <div className="wrap two">
        <div className="rv">
          <span className="badge">Narx</span>
          <h2>Narxini <span className="grad">hisoblang</span></h2>
          <p className="lead">O'lcham, ekin va jihozlashni tanlang, taxminiy narx shu zahoti chiqadi.</p>
          <dl className="res">
            <div><dt>Maydon</dt><dd>{area} m²</dd></div>
            <div><dt>Ko'chatlar</dt><dd>≈ {fmt(area * CFG.density[cfg.crop])}</dd></div>
            <div><dt>Narx</dt><dd>≈ {fmt((area * CFG.rate[cfg.pkg]) / 1e6)} mln so'm</dd></div>
          </dl>
          <p className="small">Narx taxminiy. Aniq smetani yeringizni ko'rgandan keyin beramiz.</p>
        </div>
        <div className="box cfg rv">
          {opt('len', "O'lchami (eni × uzunligi)")}
          {opt('crop', 'Ekin')}
          {opt('pkg', 'Jihozlash')}
          {CFG.telegram
            ? <a className="btn wide" href={CFG.telegram} target="_blank" rel="noopener">Telegramda so'rov yuborish</a>
            : <a className="btn wide" href={TEL}>Qo'ng'iroq qilish: {CFG.phone}</a>}
        </div>
      </div>
    </section>
  );
}
