import React from "react";
import LogoMark from "./LogoMark.jsx";
import { nav } from "../data/nav.js";

export default function Header() {
  const toggle = () => document.getElementById("mobile-menu")?.classList.toggle("nav--open");
  const close = () => document.getElementById("mobile-menu")?.classList.remove("nav--open");

  return (
    <header className="header">
      <div className="container header__inner">
        <a href="#home" className="brand">
          <LogoMark />
          <div className="brand__text">
            <span className="brand__kicker">Semo Swarm</span>
            <span className="brand__title">Soccer Club</span>
          </div>
        </a>

        <nav className="nav nav--desktop">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="nav__link">{n.label}</a>
          ))}
          <a href="#tryouts" className="button button--primary">Register for Tryouts</a>
        </nav>

        <button className="header__menu-button" onClick={toggle} aria-label="Open menu">☰</button>
      </div>

      <div id="mobile-menu" className="nav nav--mobile">
        {nav.map((n) => (
          <a key={n.href} href={n.href} className="nav__link" onClick={close}>{n.label}</a>
        ))}
        <a href="#tryouts" className="button button--primary button--block" onClick={close}>Register for Tryouts</a>
      </div>
    </header>
  );
}