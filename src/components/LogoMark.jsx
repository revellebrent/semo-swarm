import React from "react";

export default function LogoMark() {
  return (
    <svg viewBox="0 0 64 64" className="logo-mark" aria-hidden>
      <defs>
        <linearGradient id="swarmGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" />
          <stop offset="100%" />
        </linearGradient>
      </defs>
      <path className="logo-mark__hex" d="M32 4l14 8v16l-14 8-14-8V12z" />
      <circle className="logo-mark__dot" cx="32" cy="24" r="7" />
      <path className="logo-mark__stripe" d="M20 20h24" />
      <path className="logo-mark__stripe" d="M20 28h24" />
    </svg>
  );
}