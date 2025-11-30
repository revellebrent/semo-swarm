import React from "react";
import { teams } from "../data/teams.js";

export default function Teams() {
  return (
    <section id="teams" className="teams">
      <div className="container">
        <div className="section-head">
          <h2 className="section-title">Teams</h2>
          <a href="#contact" className="link">Coach with the Swarm</a>
        </div>
        <div className="cards">
          {teams.map((t) => (
            <div key={t.name} className="card teams__card">
              <div className="teams__row">
                <h3 className="card__title">{t.name}</h3>
                <span className="badge">Head Coach</span>
              </div>
              <p className="card__meta">{t.coach}</p>
              <div className="media-card media-card--fit">
                <img
                  src="https://images.unsplash.com/photo-1599661046289-31340be4b3b6?q=80&w=800&auto=format&fit=crop"
                  alt={t.name}
                  className="media-card__img"
                />
              </div>
              </div>
          ))}
        </div>
      </div>
    </section>
  );
}