import { useState, useEffect } from 'react';

const EVENT_DATE = new Date('2026-04-12T17:00:00');

function getTimeLeft() {
  const diff = EVENT_DATE - new Date();
  if (diff <= 0) return null;
  return {
    days:    Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours:   Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function pad(n) {
  return String(n).padStart(2, '0');
}

function Hero() {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft);

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleRsvpClick = () => {
    document.getElementById('registration').scrollIntoView({ behavior: 'smooth' });
  };

  const handleFacebookShare = () => {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent('Mata ki Chowki — April 12th at Durga Mandir, 5 PM. In loving memory of Sh. Hari Krishna Bhansali. All are welcome. Jai Mata Di 🙏');
    window.open(
      `https://www.facebook.com/sharer/sharer.php?u=${url}&quote=${text}`,
      '_blank',
      'width=600,height=500,noopener,noreferrer'
    );
  };

  return (
    <section className="hero">
      <div className="hero__inner">
        <div className="hero__badge">A Devotional Gathering · All Are Welcome</div>
        <h1 className="hero__title">
          Mata ki<br />
          <span>Chowki</span>
        </h1>
        <p className="hero__tagline">
          In loving memory of Sh. Hari Krishna Bhansali — a cherished soul, devoted father, and an inspiration to all who knew him.
        </p>
        <div className="hero__meta">
          <div className="hero__meta-item">
            <span className="hero__meta-icon">📅</span>
            April 12th, 2026
          </div>
          <a
            className="hero__meta-item hero__meta-item--link"
            href="https://www.google.com/maps/search/?api=1&query=4240+NJ-27+Princeton+NJ+08540"
            target="_blank"
            rel="noopener noreferrer"
            title="Open in Google Maps"
          >
            <span className="hero__meta-icon">📍</span>
            Durga Mandir, Princeton NJ
          </a>
          <div className="hero__meta-item">
            <span className="hero__meta-icon">🕔</span>
            5:00 PM onwards
          </div>
        </div>

        <div className="countdown">
          {timeLeft ? (
            <>
              <div className="countdown__unit">
                <div className="countdown__num">{pad(timeLeft.days)}</div>
                <div className="countdown__label">Days</div>
              </div>
              <div className="countdown__sep">:</div>
              <div className="countdown__unit">
                <div className="countdown__num">{pad(timeLeft.hours)}</div>
                <div className="countdown__label">Hours</div>
              </div>
              <div className="countdown__sep">:</div>
              <div className="countdown__unit">
                <div className="countdown__num">{pad(timeLeft.minutes)}</div>
                <div className="countdown__label">Minutes</div>
              </div>
              <div className="countdown__sep">:</div>
              <div className="countdown__unit">
                <div className="countdown__num">{pad(timeLeft.seconds)}</div>
                <div className="countdown__label">Seconds</div>
              </div>
            </>
          ) : (
            <div className="countdown__started">Event Started!</div>
          )}
        </div>

        <p className="hero__address">
          📌 4240 NJ-27, Princeton, NJ 08540
        </p>

        <div className="hero__actions">
          <button className="btn btn-primary" onClick={handleRsvpClick}>
            RSVP to Attend
          </button>
          <a
            className="btn btn-maps"
            href="https://www.google.com/maps/search/?api=1&query=4240+NJ-27+Princeton+NJ+08540"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg className="btn-maps__icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5S13.38 11.5 12 11.5z"/>
            </svg>
            Get Directions
          </a>
          <button className="btn btn-facebook" onClick={handleFacebookShare}>
            <svg className="btn-facebook__icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.97h-1.513c-1.491 0-1.956.93-1.956 1.886v2.269h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z"/>
            </svg>
            Share on Facebook
          </button>
        </div>
      </div>
    </section>
  );
}

export default Hero;
