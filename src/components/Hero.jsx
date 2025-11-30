import React from "react";

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero__bg" aria-hidden>
        <svg className="hero__pattern" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="hex" width="36" height="31" patternUnits="userSpaceOnUse">
              <path d="M9 0l9 5.2v10.4L9 20.8 0 15.6V5.2z" fill="currentColor" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="currentColor" className="hero__color-1" />
          <rect width="100%" height="100%" fill="url(#hex)" className="hero__color-2" />
        </svg>
      </div>

      <div className="container hero__inner">
        <div className="hero__content">
          <h1 className="hero__title">Semo Swarm Soccer Club</h1>
          <p className="hero__lead">
            Building players, teams, and community in Southeast Missouri. Licensed coaches, age-appropriate programs, and a culture of joy and grit.
          </p>
          <div className="hero__actions">
            <a href="#tryouts" className="button button--primary">Explore Tryouts</a>
            <a href="#programs" className="button button--ghost">View Programs</a>
          </div>

          <dl className="hero-stats">
            <div className="hero-stats__item">
              <dt className="hero-stats__k">Players</dt><dd className="hero-stats__v">75+</dd>
            </div>
            <div className="hero-stats__item">
              <dt className="hero-stats__k">Licensed Coaches</dt><dd className="hero-stats__v">10+</dd>
            </div>
            <div className="hero-stats__item">
              <dt className="hero-stats__k">Fields</dt><dd className="hero-stats__v">6</dd>
            </div>
          </dl>
        </div>

        <div className="hero__media">
          <div className="media-card">
            <img
              src="https://images.unsplash.com/photo-1603297631959-3c9b71b6b16a?q=80&w=1200&auto=format&fit=crop"
              alt="Swarm players in action"
              className="media-card__img"
            />
          </div>
          <div className="hero__badge">
            <p className="hero__badge-title">Fall Tryouts Open</p>
            <p className="hero__badge-sub">Register today to secure your session slot.</p>
          </div>
        </div>
      </div>
    </section>
  );
}