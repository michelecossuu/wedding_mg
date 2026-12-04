/* page-home.jsx — Home: foto incorniciata con cornice floreale e bagliore del sole, intro, countdown, CTA */
(() => {
  const { useState, useEffect } = React;
  const C = window.CONTENT;
  const TARGET = new Date(C.config.weddingDate).getTime();

  // Cornice floreale (acquerelli della designer, assets/fiori/). Posizioni e larghezze in % del riquadro
  // della foto (top/bottom sull'altezza, left/right/width sulla larghezza); rot in gradi, attorno al centro.
  const FLOWERS = [
    // mazzo in alto a sinistra
    { f: 'ortensia-lilla', style: { left: '-9%', top: '-12%', width: '30%' }, rot: -8 },
    { f: 'peonia-teal', style: { left: '14%', top: '-7%', width: '12%' }, rot: -12 },
    { f: 'glicine-teal', style: { left: '-7%', top: '18%', width: '6%' }, rot: -8 },
    { f: 'rosa-teal', style: { left: '-6.5%', top: '-11%', width: '10%' }, rot: 10 },
    { f: 'fiorellini-lilla', style: { left: '24%', top: '-5%', width: '7%' } },
    // mazzo in basso a destra
    { f: 'ortensia-teal', style: { right: '-9%', bottom: '-14%', width: '30%' }, rot: 6 },
    { f: 'peonia-lilla', style: { right: '14%', bottom: '-9%', width: '12%' }, rot: 10 },
    { f: 'laterale-teal', style: { right: '-5%', bottom: '30%', width: '6%' }, rot: -20 },
    { f: 'stella-teal-2', style: { right: '24%', bottom: '-6%', width: '7%' }, rot: 30 },
    { f: 'rosa-lilla', style: { right: '-6%', bottom: '-12%', width: '7%' } }
  ];

  function Hero({ t }) {
    const [img, setImg] = useState(null);
    // Fiori caricati (o falliti): quando ci sono tutti compaiono insieme con una dissolvenza
    const [ready, setReady] = useState(0);
    const done = () => setReady(n => n + 1);
    const hero = C.config.hero;
    return (
      <section className={'hero' + (ready >= FLOWERS.length ? ' hero--flowers' : '')}>
        <div className="hero-mat">
          <div className="hero-photo">
            <picture>
              <source srcSet={hero.src} type="image/webp" />
              <img
                ref={setImg}
                className="hero-img"
                src={hero.fallback}
                alt={t.heroAlt}
                fetchpriority="high"
                style={{ objectPosition: hero.position }}
              />
            </picture>
            <SunGlow img={img} />
          </div>
        </div>
        {FLOWERS.map(({ f, style, rot }, i) => (
          <img
            key={i}
            className="hero-flower"
            src={'assets/fiori/' + f + '.webp'}
            alt=""
            aria-hidden="true"
            decoding="async"
            onLoad={done}
            onError={done}
            style={rot ? { ...style, transform: 'rotate(' + rot + 'deg)' } : style}
          />
        ))}
      </section>
    );
  }

  function Countdown({ t }) {
    const [now, setNow] = useState(() => Date.now());
    useEffect(() => {
      const id = setInterval(() => setNow(Date.now()), 1000);
      return () => clearInterval(id);
    }, []);
    const diff = Math.max(0, TARGET - now);
    const parts = [
      Math.floor(diff / 864e5),
      Math.floor(diff / 36e5) % 24,
      Math.floor(diff / 6e4) % 60,
      Math.floor(diff / 1e3) % 60
    ];
    return (
      <>
        <p className="countdown-title">{t.countdownTitle}</p>
        <div className="countdown">
          {parts.map((v, i) => (
            <div className="countdown-cell" key={i}>
              <div className="countdown-value">{String(v)}</div>
              <div className="countdown-label">{t.countdown[i]}</div>
            </div>
          ))}
        </div>
      </>
    );
  }

  function PageHome({ t }) {
    return (
      <section className="page">
        <p className="home-intro">{t.homeIntro}</p>
        <div className="save">
          <span className="save-date">{t.saveDate}</span>
        </div>
        <Countdown t={t} />
        <a className="cta" href={pageHref('rsvp')}>{t.cta}</a>
      </section>
    );
  }

  Object.assign(window, { Hero, PageHome });
})();
