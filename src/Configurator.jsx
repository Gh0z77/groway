import { CFG, TEL, CHOICES } from './config.js';
import { fmt } from './util.js';

const label = (g, v) => CHOICES[g].find(c => c[0] === v)[1];

export default function Configurator({ cfg, onChange, onToast }) {
  const area = CFG.width * cfg.len;
  const send = () => {
    const t = `Salom! Issiqxona kerak: ${label('len', cfg.len)}, ekin: ${label('crop', cfg.crop)}, jihozlash: ${label('pkg', cfg.pkg)}.`;
    navigator.clipboard?.writeText(t).then(() => onToast("Tanlovingiz nusxalandi — xabarga qo'ying")).catch(() => {});
  };
  // a plain function, not a component, so chips keep focus when clicked
  const opt = (g, title) => (
    <div className="opt"><span>{title}</span>
      <div className="chips">
        {CHOICES[g].map(([v, l]) => <button key={v} aria-pressed={cfg[g] === v} onClick={() => onChange(g, v)}>{l}</button>)}
      </div>
    </div>
  );
  return (
    <section id="config" data-k style={{ minHeight: '130vh' }}>
      <div className="wrap"><div className="cfg panel rv">
        <h2>Issiqxonangizni yig'ing</h2>
        <p className="mute" style={{ margin: 0 }}>O'lcham va ekinni tanlang: 3D model va hisob darhol o'zgaradi.</p>
        {opt('len', "O'lchami (eni × uzunligi)")}
        {opt('crop', 'Ekin')}
        {opt('pkg', 'Jihozlash')}
        <dl className="res">
          <div><dt>Maydon</dt><dd>{area} m²</dd></div>
          <div><dt>Ko'chatlar</dt><dd>≈ {fmt(area * CFG.density[cfg.crop])}</dd></div>
          <div><dt>Narx</dt><dd>≈ {fmt((area * CFG.rate[cfg.pkg]) / 1e6)} mln so'm</dd></div>
        </dl>
        <p className="small">Narx taxminiy. Aniq smetani yeringizni ko'rgandan keyin beramiz.</p>
        {CFG.telegram
          ? <a className="btn" style={{ width: '100%' }} href={CFG.telegram} target="_blank" rel="noopener" onClick={send}>Telegramda so'rov yuborish</a>
          : <a className="btn" style={{ width: '100%' }} href={TEL}>Qo'ng'iroq qilish: {CFG.phone}</a>}
      </div></div>
    </section>
  );
}
