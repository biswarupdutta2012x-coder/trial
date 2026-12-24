import type { CSSProperties } from 'react';
import { business } from '../config';
import { ArrowRight, ArrowUpRight } from './Icons';

export function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero__media">
        <img
          src="/images/hero.webp"
          srcSet="/images/hero-800.webp 800w, /images/hero.webp 1392w"
          sizes="100vw"
          width={1392}
          height={752}
          alt="A master barber shaping a client’s hair inside a dark, warmly lit barber atelier."
          fetchPriority="high"
          decoding="async"
        />
      </div>
      <div className="hero__scrim" aria-hidden="true" />

      <div className="container hero__inner">
        <p className="hero__eyebrow hero-entrance" style={{ '--d': '120ms' } as CSSProperties}>
          <span className="hero__eyebrow-line" aria-hidden="true" />
          Barber Atelier
          <span className="hero__dot" aria-hidden="true">
            ·
          </span>
          {business.city}
        </p>

        <h1 id="hero-title" className="hero__title">
          <span className="hero__line hero-entrance" style={{ '--d': '240ms' } as CSSProperties}>
            Your Style.
          </span>
          <span
            className="hero__line hero__line--accent hero-entrance"
            style={{ '--d': '370ms' } as CSSProperties}
          >
            Your Statement.
          </span>
        </h1>

        <p className="hero__lead hero-entrance" style={{ '--d': '520ms' } as CSSProperties}>
          Precision grooming, exceptional craftsmanship and a style that speaks for itself.
        </p>

        <div className="hero__actions hero-entrance" style={{ '--d': '660ms' } as CSSProperties}>
          <a href="#booking" className="btn btn--gold btn--lg">
            Book Your Appointment
            <ArrowUpRight size={18} />
          </a>
          <a href="#services" className="btn btn--ghost btn--lg">
            Explore Our Services
            <ArrowRight size={18} />
          </a>
        </div>
      </div>

      <div className="container hero__rail hero-entrance" style={{ '--d': '860ms' } as CSSProperties}>
        <a href="#about" className="hero__scroll" aria-label="Scroll to the about section">
          <span className="hero__scroll-line" aria-hidden="true" />
          <span>Scroll to discover</span>
        </a>
        <ul className="hero__tags" aria-label="Specialities">
          <li>Precision Haircuts</li>
          <li>Beard Sculpting</li>
          <li>Grooming Rituals</li>
        </ul>
      </div>

      <span className="hero__side" aria-hidden="true">
        Craft · Precision · Character
      </span>
    </section>
  );
}
