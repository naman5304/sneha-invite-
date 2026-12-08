import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX, Play, Pause, MapPin, ExternalLink } from 'lucide-react';
import { weddingConfig } from './config/weddingConfig';
import { CoverAmbientLayer, CeremonyAmbientLayer, HeartSwatch } from './components/AmbientLayer';
import { PetalSparkleCanvas } from './components/PetalSparkleCanvas';

function useInView(ref, defaultVisible = false) {
  const [inView, setInView] = useState(defaultVisible);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    const checkVisible = () => {
      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight || 840;
      if (rect.top < vh * 0.88 && rect.bottom > vh * 0.12) {
        setInView(true);
      }
    };
    checkVisible();
    const tid = setTimeout(checkVisible, 100);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { threshold: 0.1 }
    );
    observer.observe(node);

    const scroller = node.closest('.scroll-story');
    scroller?.addEventListener('scroll', checkVisible, { passive: true });
    window.addEventListener('hashchange', checkVisible);

    return () => {
      clearTimeout(tid);
      observer.disconnect();
      scroller?.removeEventListener('scroll', checkVisible);
      window.removeEventListener('hashchange', checkVisible);
    };
  }, [ref]);

  return inView;
}

function getCountdownRemaining(targetIso) {
  const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
  return {
    days: String(Math.floor(diff / (1000 * 60 * 60 * 24))).padStart(2, '0'),
    hours: String(Math.floor((diff / (1000 * 60 * 60)) % 24)).padStart(2, '0'),
    minutes: String(Math.floor((diff / (1000 * 60)) % 60)).padStart(2, '0'),
    seconds: String(Math.floor((diff / 1000) % 60)).padStart(2, '0'),
  };
}

function DiamondDivider() {
  return (
    <div className="prism-divider" aria-hidden="true">
      <span className="line" />
      <span className="gem" />
      <span className="line" />
    </div>
  );
}

function AttireSuggestionsBox({ dressCode }) {
  return (
    <div className="attire-card anim-item d5">
      <div className="attire-heading">{weddingConfig.attireHeading}</div>
      <div className="attire-cols">
        <div className="attire-col">
          <div className="attire-role">{weddingConfig.womenLabel}</div>
          <div className="attire-text">{dressCode.women}</div>
        </div>
        <div className="attire-col">
          <div className="attire-role">{weddingConfig.menLabel}</div>
          <div className="attire-text">{dressCode.men}</div>
        </div>
      </div>
      <div className="attire-hearts" aria-label="रंग संयोजन">
        {dressCode.swatches.map((hex, idx) => (
          <HeartSwatch key={idx} color={hex} />
        ))}
      </div>
    </div>
  );
}

/** 3D Gatefold Cover Curtain — swings open and disappears cleanly on click */
function CoverGateOverlay({ isOpening, onOpen }) {
  const { couple } = weddingConfig;

  return (
    <div
      className={`cover-overlay ${isOpening ? 'is-opening' : ''}`}
      onClick={onOpen}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') onOpen();
      }}
      aria-label="स्नेहा एवं उत्कर्ष विवाह आमंत्रण खोलें"
    >
      <div className="cover-door-left" />
      <div className="cover-door-right" />
      <div className="open-flash" />
      <CoverAmbientLayer />

      <div className="cover-front-ui">
        <div className="cover-center-stack">
          <div className="cover-monogram-crest" aria-label="स्नेहा एवं उत्कर्ष प्रतीक">
            <span className="s">{couple.monogramLeft}</span>
            <span className="amp">·</span>
            <span className="u">{couple.monogramRight}</span>
          </div>

          <div className="cover-eyebrow">{couple.coverEyebrow}</div>

          <h1 className="cover-arch-names">
            <span className="name-pink">{couple.bride}</span>
            <span className="amp"> एवं </span>
            <span className="name-turq">{couple.groom}</span>
          </h1>

          <DiamondDivider />

          <div className="cover-dates-stack" aria-label="शुभ विवाह एवं प्रीतिभोज तिथियां">
            {couple.coverDateLines.map((line, i) => (
              <div key={i} className="cover-date-row">
                {line}
              </div>
            ))}
          </div>
          <div className="cover-subline">{couple.coverSubtitle}</div>

          <button
            type="button"
            className="tap-open-pill"
            onClick={(e) => {
              e.stopPropagation();
              onOpen();
            }}
          >
            {couple.openCtaLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

function NavkarSection() {
  const ref = useRef(null);
  const inView = useInView(ref, true);
  const { couple, navkarMantra } = weddingConfig;

  return (
    <section
      id="sec-navkar"
      ref={ref}
      className={`event-section sec-navkar ${inView ? 'in-view' : ''}`}
      aria-label="नवकार मंत्र"
    >
      <img src="/assets/parents_scene.jpg" alt="" className="section-bg" />

      <div className="section-content">
        <div className="navkar-solo-wrap anim-item d1">
          <h2 className="navkar-solo-title">{navkarMantra.heading}</h2>
          <DiamondDivider />
          <div className="navkar-solo-verse">
            {navkarMantra.lines.map((line, i) => (
              <div key={i}>{line}</div>
            ))}
          </div>
        </div>
      </div>

      <div className="scroll-hint">{couple.scrollHint}</div>
    </section>
  );
}

function ParentsSection() {
  const ref = useRef(null);
  const inView = useInView(ref);
  const { couple, divyaAashish, parentsInvite } = weddingConfig;

  return (
    <section
      id="sec-parents"
      ref={ref}
      className={`event-section sec-parents ${inView ? 'in-view' : ''}`}
      aria-label="दिव्य आशीष एवं पारिवारिक निमंत्रण"
    >
      <img src="/assets/parents_scene.jpg" alt="" className="section-bg" />

      <div className="section-content">
        <div className="divya-aashish-block anim-item d1" aria-label="दिव्य आशीष">
          <div className="divya-aashish-title">{divyaAashish.heading}</div>
          <div className="divya-aashish-lines">
            {divyaAashish.lines.map((line, i) => (
              <div key={i}>{line}</div>
            ))}
          </div>
        </div>

        <DiamondDivider />

        <p className="parents-prose anim-item d2">
          <strong>{parentsInvite.brideParents}</strong>
          <br />
          {parentsInvite.inviteLine}
        </p>

        <h2 className="parents-featured anim-item d3">{couple.bride}</h2>
        <p className="parents-lineage anim-item d3">({parentsInvite.brideGrandparents})</p>

        <span className="parents-with anim-item d3">{parentsInvite.connectorWord}</span>

        <h2 className="parents-featured anim-item d4">{couple.groomFullName}</h2>
        <div className="parents-cred anim-item d4">({couple.groomQualification})</div>

        <p className="parents-prose anim-item d5">
          <strong>{parentsInvite.groomParents}</strong>
        </p>
        <p className="parents-lineage anim-item d5">({parentsInvite.groomGrandparents})</p>

        <DiamondDivider />
        <p className="parents-closing anim-item d6">{parentsInvite.closingBlessing}</p>
      </div>

      <div className="scroll-hint">{couple.scrollHint}</div>
    </section>
  );
}

function CountdownSection() {
  const ref = useRef(null);
  const inView = useInView(ref);
  const [timeLeft, setTimeLeft] = useState(() =>
    getCountdownRemaining(weddingConfig.weddingTargetIso)
  );
  const { countdown, couple } = weddingConfig;

  useEffect(() => {
    const id = setInterval(() => {
      setTimeLeft(getCountdownRemaining(weddingConfig.weddingTargetIso));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="sec-countdown"
      ref={ref}
      className={`event-section sec-countdown ${inView ? 'in-view' : ''}`}
      aria-label="शुभ घड़ी की प्रतीक्षा"
    >
      <img src={countdown.backgroundImage} alt="" className="section-bg" />

      <div className="section-content">
        <div className="prog-eyebrow anim-item d1">{countdown.eyebrow}</div>
        <h2 className="prog-title anim-item d2">{countdown.title}</h2>
        <p className="prog-tagline anim-item d2">{countdown.subtitle}</p>

        <div className="countdown-grid anim-item d3" aria-live="polite">
          <div className="cd-box">
            <div className="cd-value">{timeLeft.days}</div>
            <div className="cd-label">{countdown.labels.days}</div>
          </div>
          <div className="cd-box">
            <div className="cd-value">{timeLeft.hours}</div>
            <div className="cd-label">{countdown.labels.hours}</div>
          </div>
          <div className="cd-box">
            <div className="cd-value">{timeLeft.minutes}</div>
            <div className="cd-label">{countdown.labels.minutes}</div>
          </div>
          <div className="cd-box">
            <div className="cd-value">{timeLeft.seconds}</div>
            <div className="cd-label">{countdown.labels.seconds}</div>
          </div>
        </div>

        <DiamondDivider />

        <div className="cd-itinerary-list anim-item d4">
          {countdown.highlights.map((h) => (
            <div key={h.name} className="cd-itinerary-pill">
              <span className="left">{h.name}</span>
              <span className="right">{h.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="scroll-hint">{couple.scrollHint}</div>
    </section>
  );
}

function CeremonySection({ event }) {
  const ref = useRef(null);
  const inView = useInView(ref);

  const secClass =
    event.sceneType === 'paath-ref'
      ? 'sec-paath-ref'
      : event.sceneType === 'ballroom'
      ? 'sec-ballroom'
      : event.sceneType === 'emerald'
      ? 'sec-emerald'
      : 'sec-mandap';

  const isPanel = event.cardMode === 'panel-turquoise' || event.cardMode === 'panel-emerald';
  const panelClass =
    event.cardMode === 'panel-turquoise'
      ? 'floating-ceremony-panel panel-turquoise'
      : 'floating-ceremony-panel panel-emerald';

  const innerContent = (
    <>
      <div className="prog-eyebrow anim-item d1">{event.eyebrow}</div>
      <h2 className="prog-title anim-item d2">{event.title}</h2>
      <div className="prog-datetime anim-item d3">{event.dateDisplay}</div>
      <div className="prog-time-badge anim-item d3">{event.timeDisplay}</div>
      <p className="prog-tagline anim-item d4">{event.subtitle}</p>
      <DiamondDivider />
      <AttireSuggestionsBox dressCode={event.dressCode} />
    </>
  );

  return (
    <section
      id={`sec-${event.id}`}
      ref={ref}
      className={`event-section ${secClass} ${inView ? 'in-view' : ''}`}
      aria-label={event.title}
    >
      <img src={event.backgroundImage} alt="" className="section-bg" />
      <CeremonyAmbientLayer sceneType={event.sceneType} />

      <div className="section-content">
        {isPanel ? (
          <div className={panelClass}>{innerContent}</div>
        ) : (
          innerContent
        )}
      </div>

      <div className="scroll-hint">{weddingConfig.couple.scrollHint}</div>
    </section>
  );
}

function MapLocationSection() {
  const ref = useRef(null);
  const inView = useInView(ref);
  const { mapPage, couple } = weddingConfig;

  return (
    <section
      id="sec-map"
      ref={ref}
      className={`event-section sec-map ${inView ? 'in-view' : ''}`}
      aria-label="विवाह स्थल मानचित्र"
    >
      <img src={mapPage.backgroundImage} alt="" className="section-bg" />

      <div className="section-content">
        <div className="prog-eyebrow anim-item d1">{mapPage.eyebrow}</div>
        <h2 className="prog-title anim-item d2">{mapPage.title}</h2>
        <p className="prog-tagline anim-item d3">{mapPage.subtitle}</p>

        <a
          href={mapPage.url}
          target="_blank"
          rel="noopener noreferrer"
          className="map-layout-card anim-item d4"
          aria-label="गूगल मैप्स में विवाह स्थल खोलें"
        >
          <div className="map-svg-wrap">
            <svg viewBox="0 0 360 248" width="100%" height="100%" aria-hidden="true">
              <rect width="360" height="248" fill="#e6f7f4" />
              <path d="M0 0 H125 V75 C95 85 50 92 0 70 Z" fill="#cbeedb" />
              <path d="M230 148 Q295 130 360 155 V248 H215 Z" fill="#c7ecda" />
              <ellipse cx="92" cy="186" rx="48" ry="28" fill="#d3f1e1" />
              <rect x="242" y="24" width="96" height="62" rx="14" fill="#fbe0eb" opacity="0.88" />
              <path d="M0 132 Q85 110 155 138 T360 120 V142 Q265 160 155 158 T0 154 Z" fill="#8be0df" opacity="0.72" />
              <path d="M0 58 Q145 78 360 52" fill="none" stroke="#ffffff" strokeWidth="11" />
              <path d="M0 198 Q185 178 360 205" fill="none" stroke="#ffffff" strokeWidth="10" />
              <path d="M74 0 L92 248" fill="none" stroke="#ffffff" strokeWidth="9" />
              <path d="M198 0 Q204 125 186 248" fill="none" stroke="#ffffff" strokeWidth="12" />
              <path d="M294 0 L280 248" fill="none" stroke="#ffffff" strokeWidth="8" />
              <path d="M198 0 Q204 125 186 248" fill="none" stroke="#9ad6d6" strokeWidth="1.5" strokeDasharray="6 5" />
              <path d="M0 58 Q145 78 360 52" fill="none" stroke="#f0a8c3" strokeWidth="1.5" strokeDasharray="6 5" />
              <circle cx="198" cy="64" r="14" fill="#e6f7f4" stroke="#ffffff" strokeWidth="5" />
              <circle cx="198" cy="64" r="6" fill="#32b8bf" />
              <path d="M78 216 L90 192 L188 188 L196 108" fill="none" stroke="#138a96" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="6 4" />
              <rect x="160" y="92" width="74" height="32" rx="7" fill="#fdf2f7" stroke="#c94474" strokeWidth="1.4" />
              <text x="197" y="116" textAnchor="middle" fill="#176168" fontSize="9.5" fontWeight="700" fontFamily="Noto Sans Devanagari, sans-serif">
                {mapPage.venueBadge}
              </text>
              <g transform="translate(30, 30)">
                <circle cx="0" cy="0" r="14" fill="rgba(255,255,255,0.9)" stroke="#138a96" strokeWidth="1" />
                <polygon points="0,-10 3,0 0,3 -3,0" fill="#c94474" />
                <polygon points="0,10 3,0 0,-3 -3,0" fill="#138a96" />
                <text x="0" y="-12" textAnchor="middle" fontSize="6.5" fontWeight="700" fill="#176168" fontFamily="Noto Sans Devanagari, sans-serif">उ</text>
              </g>
              <g transform="translate(197, 94)">
                <circle cx="0" cy="0" r="14" fill="#c94474" className="map-pin-pulse" />
                <path d="M0 -34 C-11 -34 -18 -26 -18 -16 C-18 -4 0 8 0 8 C0 8 18 -4 18 -16 C18 -26 11 -34 0 -34 Z" fill="#c94474" stroke="#ffffff" strokeWidth="2.2" />
                <circle cx="0" cy="-17" r="6" fill="#ffffff" />
                <circle cx="0" cy="-17" r="2.8" fill="#138a96" />
              </g>
            </svg>
          </div>
          <div className="map-card-footer">
            <span className="map-footer-label">{mapPage.venueName}</span>
            <span className="map-footer-cta">
              <MapPin size={11} />
              <span>{mapPage.openCta}</span>
              <ExternalLink size={10} />
            </span>
          </div>
        </a>
      </div>

      <div className="scroll-hint">{couple.scrollHint}</div>
    </section>
  );
}

function FinaleSection({ onReplayCover }) {
  const ref = useRef(null);
  const inView = useInView(ref);
  const { closing, events, credit } = weddingConfig;

  return (
    <section
      id="sec-finale"
      ref={ref}
      className={`event-section sec-finale ${inView ? 'in-view' : ''}`}
      aria-label="समापन एवं पारिवारिक विवरण"
    >
      <div className="finale-frame" />

      <svg className="finale-corners-svg" viewBox="0 0 440 850" fill="none" aria-hidden="true">
        <path d="M26 78 C26 42, 42 26, 78 26 C56 38, 38 56, 26 78 Z" stroke="#11828e" strokeWidth="1.4" fill="rgba(245,198,216,0.22)" />
        <circle cx="34" cy="34" r="3" fill="#c94474" />
        <path d="M414 78 C414 42, 398 26, 362 26 C384 38, 402 56, 414 78 Z" stroke="#11828e" strokeWidth="1.4" fill="rgba(245,198,216,0.22)" />
        <circle cx="406" cy="34" r="3" fill="#c94474" />
        <path d="M26 772 C26 808, 42 824, 78 824 C56 812, 38 794, 26 772 Z" stroke="#11828e" strokeWidth="1.4" fill="rgba(245,198,216,0.22)" />
        <circle cx="34" cy="816" r="3" fill="#c94474" />
        <path d="M414 772 C414 808, 398 824, 362 824 C384 812, 402 794, 414 772 Z" stroke="#11828e" strokeWidth="1.4" fill="rgba(245,198,216,0.22)" />
        <circle cx="406" cy="816" r="3" fill="#c94474" />
      </svg>

      <div className="finale-content">
        <div className="prog-eyebrow anim-item d1">{closing.eyebrow}</div>
        <h2 className="finale-title anim-item d2">{closing.warmNote}</h2>
        <div className="finale-families anim-item d2">{closing.familyHeading}</div>
        <DiamondDivider />
        <div className="finale-couple anim-item d3">{closing.signOffNames}</div>

        <div className="finale-summary-grid anim-item d4">
          {events.map((ev) => (
            <div key={ev.id} className="finale-mini-pill">
              <div className="finale-row-name">{ev.title}</div>
              <div className="finale-row-time">{ev.summaryShort}</div>
            </div>
          ))}
        </div>

        <div className="finale-peehar-card anim-item d5" aria-label="पीहर पक्ष एवं समस्त परिवारजन">
          <span className="peehar-label">{closing.peeharPaksha.label} </span>
          <span className="peehar-names">{closing.peeharPaksha.names}</span>
        </div>

        <div className="finale-blessings anim-item d6">{closing.blessingsNote}</div>

        <button type="button" className="btn-replay anim-item d6" onClick={onReplayCover}>
          {closing.replayCta}
        </button>

        <div className="footer-credit anim-item d6">
          <span>{credit.prefix} </span>
          <a
            href={credit.url}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-credit-link"
          >
            {credit.handle}
          </a>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const audioRef = useRef(null);
  const storyRef = useRef(null);
  const [hasOpened, setHasOpened] = useState(
    () => typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('open') === '1'
  );
  const [isOpeningDoor, setIsOpeningDoor] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [autoTour, setAutoTour] = useState(false);

  const startMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      await audio.play();
      setMusicOn(true);
    } catch {
      setMusicOn(false);
    }
  };

  const handleOpen = async () => {
    if (isOpeningDoor || hasOpened) return;
    await startMusic();
    setIsOpeningDoor(true);
    setTimeout(() => {
      setHasOpened(true);
      setIsOpeningDoor(false);
    }, 1050);
  };

  const handleReplayCover = () => {
    setAutoTour(false);
    setHasOpened(false);
    setIsOpeningDoor(false);
  };

  const toggleMusic = async (e) => {
    e.stopPropagation();
    const audio = audioRef.current;
    if (!audio) return;
    if (musicOn) {
      audio.pause();
      setMusicOn(false);
    } else {
      await startMusic();
    }
  };

  const toggleAutoTour = async (e) => {
    e.stopPropagation();
    if (!musicOn) await startMusic();
    setAutoTour((prev) => !prev);
  };

  useEffect(() => {
    if (!hasOpened) return;
    const hash = window.location.hash.replace(/^#/, '').trim();
    if (!hash) return;
    const el = document.getElementById(hash);
    if (el) {
      el.scrollIntoView({ behavior: 'auto', block: 'start' });
      storyRef.current?.dispatchEvent(new Event('scroll'));
    }
  }, [hasOpened]);

  useEffect(() => {
    const container = storyRef.current;
    if (!autoTour || !container) return undefined;

    let rafId;
    let lastTime = performance.now();

    const step = (now) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;
      if (container.scrollTop + container.clientHeight >= container.scrollHeight - 2) {
        setAutoTour(false);
        return;
      }
      container.scrollTop += dt * 76;
      rafId = requestAnimationFrame(step);
    };

    const stopOnUser = () => setAutoTour(false);
    container.addEventListener('wheel', stopOnUser, { passive: true });
    container.addEventListener('touchstart', stopOnUser, { passive: true });
    rafId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(rafId);
      container.removeEventListener('wheel', stopOnUser);
      container.removeEventListener('touchstart', stopOnUser);
    };
  }, [autoTour]);

  return (
    <div className="app-viewport">
      <div className="phone-shell">
        <audio ref={audioRef} src={weddingConfig.audio.src} loop preload="auto" />
        <PetalSparkleCanvas />

        <button
          type="button"
          className="audio-fab"
          onClick={toggleMusic}
          aria-label={musicOn ? 'संगीत बंद करें' : 'संगीत चलाएं'}
        >
          {musicOn ? <Volume2 size={16} /> : <VolumeX size={16} />}
        </button>

        {hasOpened && (
          <button
            type="button"
            className={`tour-fab ${autoTour ? 'active' : ''}`}
            onClick={toggleAutoTour}
          >
            {autoTour ? <Pause size={12} /> : <Play size={12} />}
            <span>{autoTour ? weddingConfig.couple.tourPauseLabel : weddingConfig.couple.tourPlayLabel}</span>
          </button>
        )}

        {!hasOpened && (
          <CoverGateOverlay isOpening={isOpeningDoor} onOpen={handleOpen} />
        )}

        {hasOpened && (
          <main ref={storyRef} className="scroll-story">
            <NavkarSection />
            <ParentsSection />
            <CountdownSection />
            {weddingConfig.events.map((event) => (
              <CeremonySection key={event.id} event={event} />
            ))}
            <MapLocationSection />
            <FinaleSection onReplayCover={handleReplayCover} />
          </main>
        )}
      </div>
    </div>
  );
}
