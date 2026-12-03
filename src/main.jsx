import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { invitation } from './data/invitation';
import './styles.css';

const { names, start, timeZone, ceremony, party, gallery, cover, audio } = invitation;
const title = names.join(' y ');
const initials = names.map((name) => name[0]);
const timeFormat = new Intl.DateTimeFormat('es-AR', {
  timeZone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
});
const dateFormat = new Intl.DateTimeFormat('es-AR', { timeZone, dateStyle: 'long' });

function Monogram() {
  return <span className="monogram" aria-hidden="true">{initials[0]}<i>&amp;</i>{initials[1]}</span>;
}

function Opening({ revealing, onReveal, onOpen, onStart }) {
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const video = useRef(null);
  const startupTimer = useRef(null);
  const image = `${import.meta.env.BASE_URL}images/sobre1.jpeg`;
  const clip = `${import.meta.env.BASE_URL}images/sobre1.mp4`;

  useEffect(() => () => clearTimeout(startupTimer.current), []);

  function reveal() {
    clearTimeout(startupTimer.current);
    onReveal();
  }

  function open() {
    if (started) return;
    onStart();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onOpen();
      return;
    }
    setStarted(true);
    if (video.current.error) {
      reveal();
      return;
    }
    startupTimer.current = setTimeout(reveal, 4000);
    video.current.play().catch(reveal);
  }

  function finishOpening(event) {
    if (event.target === event.currentTarget && event.animationName === 'envelope-exit') {
      onOpen();
    }
  }

  return (
    <main className="opening">
      <button
        type="button"
        className={`envelope${revealing ? ' envelope--revealing' : ''}`}
        aria-label="Abrir invitación"
        disabled={started}
        onClick={open}
        onAnimationEnd={finishOpening}
      >
        <span className="envelope__scene" aria-hidden="true">
          <img className="envelope__photo" src={image} width="900" height="1600" alt="" fetchPriority="high" />
          <video
            ref={video}
            className={`envelope__video${playing ? ' envelope__video--playing' : ''}`}
            src={clip}
            muted
            playsInline
            preload="auto"
            onPlaying={() => {
              clearTimeout(startupTimer.current);
              setPlaying(true);
            }}
            onTimeUpdate={({ currentTarget: { duration, currentTime } }) => {
              if (started && Number.isFinite(duration) && duration - currentTime <= .9) reveal();
            }}
            onEnded={reveal}
            onError={() => { if (started) reveal(); }}
          />
        </span>
      </button>
    </main>
  );
}

function Cover({ arrowRef, onContinue }) {
  return (
    <header className="cover">
      <h1 className="cover__heading">
        <img
          className="cover__image"
          src={cover}
          width="900"
          height="1600"
          alt={`Entrada al casamiento de ${title}, 26 de febrero de 2027`}
          fetchPriority="high"
        />
      </h1>
      <button
        ref={arrowRef}
        className="cover__arrow"
        type="button"
        aria-label="Ir a la siguiente sección"
        onClick={onContinue}
      />
    </header>
  );
}

const countdownUnits = [
  ['Días', 86400], ['Horas', 3600], ['Minutos', 60], ['Segundos', 1],
];

function Countdown() {
  const deadline = Date.parse(start);
  const [now, setNow] = useState(Date.now);

  useEffect(() => {
    if (Date.now() >= deadline) return undefined;
    const timer = setInterval(() => {
      const current = Date.now();
      setNow(current);
      if (current >= deadline) clearInterval(timer);
    }, 1000);
    return () => clearInterval(timer);
  }, [deadline]);

  let remaining = Math.max(0, Math.ceil((deadline - now) / 1000));
  if (!remaining) return <p className="countdown__ended">¡Llegó el día!</p>;

  return (
    <dl className="countdown">
      {countdownUnits.map(([label, seconds]) => {
        const value = Math.floor(remaining / seconds);
        remaining %= seconds;
        return (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{String(value).padStart(2, '0')}</dd>
          </div>
        );
      })}
    </dl>
  );
}

function AnimatedIcon({ kind }) {
  const icon = useRef(null);

  useEffect(() => {
    const element = icon.current;
    if (!('IntersectionObserver' in window)) {
      element.classList.add('section-icon--visible');
      return undefined;
    }
    const observer = new IntersectionObserver(([entry]) => {
      element.classList.toggle('section-icon--visible', entry.intersectionRatio >= 0.5);
    }, { threshold: 0.5 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <span ref={icon} className={`section-icon section-icon--${kind}`} aria-hidden="true">
      <span className="section-icon__first" />
      <span className="section-icon__second" />
      <span className="section-icon__third">{kind === 'balloons' ? '♡' : ''}</span>
    </span>
  );
}

function EventSection({ id, title, event, icon }) {
  const { at, venue, address, mapUrl } = event;

  return (
    <section className="event section" aria-labelledby={id}>
      <AnimatedIcon kind={icon} />
      <h2 id={id}>{title}</h2>
      <p className="event__venue">{venue}</p>
      <p className="event__address">{address}</p>
      <time className="event__time" dateTime={at}>{timeFormat.format(new Date(at))} hs</time>
      <a className="button" href={mapUrl} target="_blank" rel="noopener noreferrer" aria-label={`Cómo llegar a ${venue}`}>
        Cómo llegar
      </a>
    </section>
  );
}

function Gallery() {
  const dialog = useRef(null);
  const swipe = useRef(null);
  const [selected, setSelected] = useState(null);
  if (!gallery.length) return null;

  const photo = gallery[selected];
  const canNavigate = gallery.length > 1;

  function open(index) {
    setSelected(index);
    dialog.current.showModal();
  }

  function move(offset) {
    setSelected((index) => (index + offset + gallery.length) % gallery.length);
  }

  function handleNavigationKey(event) {
    if (!canNavigate || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    move(event.key === 'ArrowLeft' ? -1 : 1);
  }

  function startSwipe(event) {
    if (!canNavigate || event.pointerType !== 'touch' || !event.isPrimary) return;
    swipe.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function endSwipe(event) {
    const start = swipe.current;
    if (start?.id !== event.pointerId) return;
    swipe.current = null;
    const horizontal = event.clientX - start.x;
    const vertical = event.clientY - start.y;
    if (Math.abs(horizontal) >= 40 && Math.abs(horizontal) > Math.abs(vertical)) {
      move(horizontal < 0 ? 1 : -1);
    }
  }

  return (
    <section className="gallery section" aria-labelledby="gallery-title">
      <h2 id="gallery-title">Galería</h2>
      <div className="gallery__grid">
        {gallery.map((photo, index) => (
          <button key={photo.src} type="button" className="gallery__thumbnail"
            onClick={() => open(index)} aria-label={`Ampliar foto: ${photo.alt}`}>
            <img src={photo.src} alt="" loading="lazy" />
          </button>
        ))}
      </div>
      <dialog ref={dialog} className="lightbox" aria-label="Galería de fotos"
        onKeyDown={handleNavigationKey}
        onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
        <div className="lightbox__content">
          <button type="button" className="lightbox__button lightbox__close" aria-label="Cerrar galería"
            onClick={() => dialog.current.close()}>×</button>
          <div className="lightbox__stage" onPointerDown={startSwipe} onPointerUp={endSwipe}
            onLostPointerCapture={(event) => { if (swipe.current?.id === event.pointerId) swipe.current = null; }}>
            {photo && <img src={photo.src} alt={photo.alt} draggable={false} />}
          </div>
          {canNavigate && (
            <div className="lightbox__controls">
              <button type="button" className="lightbox__button" aria-label="Foto anterior"
                onClick={() => move(-1)}>‹</button>
              <span role="status">{selected === null ? '' : `${selected + 1} de ${gallery.length}`}</span>
              <button type="button" className="lightbox__button" aria-label="Foto siguiente"
                onClick={() => move(1)}>›</button>
            </div>
          )}
        </div>
      </dialog>
    </section>
  );
}

function Details() {
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);

  async function copyAlias() {
    try {
      await navigator.clipboard.writeText(invitation.giftAlias);
      setCopied(true);
      setCopyFailed(false);
    } catch {
      setCopyFailed(true);
    }
  }

  return (
    <section className="details section" aria-labelledby="details-title">
      <h2 id="details-title">Detalles de la boda</h2>
      <div className="details__list">
        <details className="details__item">
          <summary>Dress code</summary>
          <div className="details__body"><p>{invitation.dressCode}</p></div>
        </details>
        {invitation.childrenNotice && (
          <details className="details__item">
            <summary>Niños</summary>
            <div className="details__body"><p>{invitation.childrenNotice}</p></div>
          </details>
        )}
        {invitation.giftAlias && (
          <details className="details__item">
            <summary>Regalo</summary>
            <div className="details__body">
              <p>Si querés hacernos un regalo, podés usar este alias.</p>
              <p className="gift-alias">{invitation.giftAlias}</p>
              <button className="button button--outline" type="button" onClick={copyAlias}>Copiar alias</button>
              <p role="status" className="feedback">{copyFailed ? 'Podés seleccionar el alias y copiarlo manualmente.' : copied ? 'Alias copiado.' : ''}</p>
            </div>
          </details>
        )}
      </div>
    </section>
  );
}

function Attendance() {
  const [status, setStatus] = useState('');
  const [sending, setSending] = useState(false);
  const demo = !invitation.rsvpUrl;

  async function submit(event) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form));
    payload.name = payload.name.trim();
    if (!payload.name) {
      form.elements.name.focus();
      setStatus('Ingresá tu nombre para continuar.');
      return;
    }

    if (demo) {
      setStatus('Respuesta de prueba completada.');
      form.reset();
      return;
    }

    setSending(true);
    setStatus('');
    try {
      const response = await fetch(invitation.rsvpUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error('Respuesta inválida');
      form.reset();
      setStatus('Recibimos tu respuesta. ¡Gracias!');
    } catch {
      setStatus('No pudimos enviar tu respuesta. Intentá de nuevo.');
    } finally {
      setSending(false);
    }
  }

  return (
    <section className="attendance section" aria-labelledby="rsvp-title">
      <AnimatedIcon kind="envelope" />
      <h2 id="rsvp-title">Confirmación de asistencia</h2>
      <p className="attendance__message">Completá un formulario por cada invitado y contanos si tiene alguna restricción alimentaria.</p>
      <details className="attendance__disclosure">
        <summary className="button">Confirmar mi asistencia</summary>
        {demo && <p className="form-note">Formulario de prueba.</p>}
        <form onSubmit={submit}>
          <label>Nombre y apellido <input name="name" autoComplete="name" required maxLength={120} /></label>
          <label>¿Vas a venir?
            <select name="attendance" defaultValue="" required>
              <option value="" disabled>Elegí una opción</option>
              <option value="si">Sí, voy a asistir</option>
              <option value="no">No voy a poder asistir</option>
            </select>
          </label>
          <label>Restricciones alimentarias <span>(opcional)</span>
            <textarea name="diet" rows={2} maxLength={400} />
          </label>
          <button className="button" type="submit" disabled={sending}>{sending ? 'Enviando…' : 'Enviar respuesta'}</button>
          {status && <p className="feedback" role="status">{status}</p>}
        </form>
      </details>
    </section>
  );
}

function App() {
  const [phase, setPhase] = useState('closed');
  const [playing, setPlaying] = useState(false);
  const player = useRef(null);
  const coverArrow = useRef(null);
  const intro = useRef(null);
  const opened = phase === 'open';

  useEffect(() => {
    if (opened) coverArrow.current.focus({ preventScroll: true });
  }, [opened]);

  function revealInvitation() {
    setPhase((current) => current === 'closed' ? 'revealing' : current);
  }

  function finishInvitation() {
    setPhase('open');
    window.scrollTo(0, 0);
  }

  function continueInvitation() {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    intro.current.focus({ preventScroll: true });
    intro.current.scrollIntoView({ behavior: reduceMotion ? 'instant' : 'smooth', block: 'start' });
  }

  function toggleMusic() {
    if (player.current.paused) player.current.play().catch(() => setPlaying(false));
    else player.current.pause();
  }

  return (
    <>
      {audio && <audio ref={player} src={audio} loop preload="none"
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />}
      {!opened && (
        <Opening
          revealing={phase === 'revealing'}
          onReveal={revealInvitation}
          onOpen={finishInvitation}
          onStart={() => player.current?.play().catch(() => {})}
        />
      )}
      {phase !== 'closed' && (
        <main inert={!opened}>
          <Cover arrowRef={coverArrow} onContinue={continueInvitation} />
          {audio && <button className="music button" type="button" onClick={toggleMusic} aria-pressed={playing}>
            {playing ? 'Pausar música' : 'Reproducir música'}
          </button>}
          <section ref={intro} tabIndex={-1} className="intro section" aria-labelledby="countdown-title">
            <time className="intro__date" dateTime={start}>{dateFormat.format(new Date(start))}</time>
            <p className="intro__message">{invitation.message}</p>
            <h2 id="countdown-title">Falta cada vez menos</h2>
            <Countdown />
          </section>
          <div className="event-list">
            <div className="event-list__inner">
              <EventSection id="ceremony-title" title="Ceremonia" event={ceremony} icon="rings" />
              <EventSection id="party-title" title="Fiesta" event={party} icon="balloons" />
            </div>
          </div>
          <Gallery />
          <Details />
          <Attendance />
          <footer className="closing section">
            <Monogram />
            <p className="closing__message">{invitation.closing}</p>
            <p>{title}</p>
          </footer>
        </main>
      )}
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
