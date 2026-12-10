import { useCallback, useEffect, useRef, useState } from 'react';
import { DEMO, NAME, NIGHT, OFF, VERB } from './config.js';
import { cl, lerp, RM, ss } from './util.js';
import { Build, Contact, Features, Footer, Hero, Nav, Night } from './sections.jsx';
import PhoneApp from './PhoneApp.jsx';
import Configurator from './Configurator.jsx';

const n1 = v => v.toFixed(1).replace('.', ',');

export default function App() {
  const canvas = useRef(null);
  // `live` is read every frame by the loop and the 3D scene; React state mirrors it for rendering
  const live = useRef({ T: { ...OFF }, S: { ...OFF }, C: { len: 30, crop: 'tomato', pkg: 'full' }, setp: 24, touched: false }).current;
  const [tg, setTg] = useState(OFF);
  const [log, setLog] = useState("Groway o'zi kuzatyapti");
  const [cfg, setCfg] = useState(live.C);
  const [setp, setSetp] = useState(24);
  const [r, setR] = useState({ wT: '12°', wS: "Shamol 2 m/s · yomg'ir yo'q", rT: '22,0°', rH: '58%', rS: '41%', ok: true, cam: '' });
  const [step, setStep] = useState(-1);
  const [ready, setReady] = useState(false);
  const [toast, setToast] = useState('');

  const setT = useCallback((k, on, quiet) => {
    on = on ? 1 : 0;
    if (live.T[k] === on) return;
    live.T[k] = on;
    setTg({ ...live.T });
    if (!quiet) setLog(k === 'cam' ? (on ? 'Kamera 1: jonli efir ochildi' : 'Kamera yopildi') : `${NAME[k]}: ${VERB[k][on]} buyrug'i yuborildi`);
  }, [live]);
  const toggle = k => { live.touched = true; setT(k, !live.T[k]); };
  const changeSetp = v => { live.touched = true; live.setp = v; setSetp(v); setT('heat', 1); };
  const changeCfg = (k, v) => { live.C = { ...live.C, [k]: v }; setCfg(live.C); };
  const showToast = useCallback(t => { setToast(t); clearTimeout(showToast.h); showToast.h = setTimeout(() => setToast(''), 2600); }, []);

  // reveal panels as they scroll in
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('in')), { threshold: 0.15 });
    document.querySelectorAll('.rv:not(#top .rv)').forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => { if (ready) document.getElementById('intro')?.classList.add('out'); }, [ready]);

  // one animation loop: scroll → camera progress, demo, sensor simulation, 3D frame
  useEffect(() => {
    let secs = [], raf, gl = null, alive = true;
    let last = performance.now(), tCur = 0, qCur = 0, demoT = 1.2, demoI = 0, inT = 22, hum = 58, soil = 41, lastSec = -1, stepOn = -1, prev = '';
    const measure = () => { secs = [...document.querySelectorAll('[data-k]')].map(el => ({ el, top: el.getBoundingClientRect().top + scrollY, h: el.offsetHeight })); };
    measure();
    addEventListener('resize', measure); addEventListener('load', measure); document.fonts?.ready.then(measure);

    const frame = now => {
      const dt = Math.min(0.1, (now - last) / 1000); last = now;
      const vh = innerHeight, y = scrollY, mid = y + vh * 0.5;
      let i = 0; for (let j = 0; j < secs.length; j++) if (secs[j].top <= mid) i = j;
      const s = secs[i], loc = cl((mid - s.top) / s.h);
      const tTar = i + (i < secs.length - 1 ? ss(cl((loc - 0.62) / 0.38)) : 0);
      const B = secs[1], q = cl((y - B.top) / (B.h - vh));
      const k = RM ? 1 : 1 - Math.exp(-dt * 3);
      tCur += (tTar - tCur) * k; qCur += (q - qCur) * k;
      const st = Math.min(3, Math.floor(q * 4.4));
      if (st !== stepOn) { stepOn = st; setStep(st); }
      // the demo plays itself until the visitor touches a switch
      if (i === 2 && !live.touched) { demoT += dt; if (demoT > 2) { demoT = 0; setT(...DEMO[demoI]); demoI = (demoI + 1) % DEMO.length; } }
      if (i !== lastSec) {
        if (i === 3) { ['w1', 'w2', 'fan', 'cam'].forEach(x => setT(x, 0, 1)); setT('mato', 0, 1); setT('heat', 1, 1); setLog('Qoida: sovuq — oynalar yopildi, isitkich yoqildi'); }
        else if (lastSec === 2 && live.T.cam) setT('cam', 0);
        lastSec = i;
      }
      const { T, S } = live;
      for (const x in S) S[x] += (T[x] - S[x]) * Math.min(1, dt * 1.6);
      const fl = Math.min(NIGHT.length - 1, Math.floor(tCur));
      const N = lerp(NIGHT[fl], NIGHT[Math.min(NIGHT.length - 1, fl + 1)], ss(tCur - fl));
      const out = lerp(11.8, -8, N), wopen = (S.w1 + S.w2) / 2;
      const base = lerp(23, out + 6, wopen * 0.7) + (1 - S.mato) * 3 - S.fan * 4 - N * 4;
      inT += ((T.heat ? Math.max(live.setp, base) : base) - inT) * dt * 0.5;
      hum += (64 - S.fan * 14 - wopen * 10 - inT * 0.3 + (1 - S.mato) * 4 - hum) * dt * 0.6;
      soil += (41 - S.fan * 2 - soil) * dt * 0.2;
      const next = {
        wT: Math.round(out) + '°', wS: N > 0.6 ? 'Shamol 4 m/s · qor' : "Shamol 2 m/s · yomg'ir yo'q",
        rT: n1(inT) + '°', rH: Math.round(hum) + '%', rS: Math.round(soil) + '%', ok: inT >= 20 && inT <= 30,
        cam: T.cam ? new Date().toTimeString().slice(0, 8) : '',
      };
      const key = JSON.stringify(next);
      if (key !== prev) { prev = key; setR(next); } // re-render only when a shown value changes
      const f = secs[4].el.getBoundingClientRect();
      if (gl && !(f.top <= 0 && f.bottom >= vh)) gl.frame(dt, now / 1000, tCur, qCur, N);
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    const done = () => alive && setReady(true);
    const to = setTimeout(done, 6000);
    // three.js loads as a separate chunk, so text and controls work before the 3D arrives
    import('./scene.js')
      .then(m => { if (!alive) return; try { gl = m.createScene(canvas.current, live); } catch (e) { console.error(e); } setTimeout(done, gl ? 250 : 0); })
      .catch(e => { console.warn('3D unavailable', e); done(); });

    return () => {
      alive = false; cancelAnimationFrame(raf); clearTimeout(to);
      removeEventListener('resize', measure); removeEventListener('load', measure);
      gl?.dispose();
    };
  }, [live, setT]);

  return (
    <>
      <canvas id="scene" ref={canvas} className={ready ? 'on' : ''} aria-hidden="true" />
      <div className="vig" />
      <div id="camui" className={tg.cam ? 'on' : ''} aria-hidden="true"><span>JONLI · Kamera 1 · {r.cam}</span></div>
      <div className={'lb t' + (ready ? ' go' : '')} /><div className={'lb b' + (ready ? ' go' : '')} />
      <Nav />
      <main>
        <Hero ready={ready} />
        <Build step={step} />
        <PhoneApp tg={tg} onToggle={toggle} setp={setp} onSetp={changeSetp} r={r} log={log} />
        <Night />
        <Features />
        <Configurator cfg={cfg} onChange={changeCfg} onToast={showToast} />
        <Contact />
      </main>
      <Footer />
      <div id="toast" role="status" className={toast ? 'on' : ''}>{toast}</div>
    </>
  );
}
