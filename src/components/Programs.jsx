import React from "react";
import { programs } from "../data/programs.js";

export default function Programs() {
  return (
    <section id="programs" className="programs">
      <div className="container">
        <div className="section-head">
          <h2 className="section-title">Programs</h2>
          <a href="#contact" className="link">Contact Director</a>
        </div>
        <div className="cards">
          {programs.map((p) => (
            <div key={p.title} className="card programs__card">
              <div className="programs__icon" aria-hidden />
              <h3 className="card__title">{p.title}</h3>
              <p className="card__body">{p.copy}</p>
              <a href="#tryouts" className="link link--arrow">Learn more</a>
              </div>
          ))}
        </div>
      </div>
    </section>
  );
}