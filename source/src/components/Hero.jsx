import React from 'react';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__content">
          <p className="hero__eyebrow">Spaces for your next chapter</p>
          <h1 id="hero-title" className="hero__title">Find a place to feel at home.</h1>
          <p className="hero__copy">
            Explore thoughtfully designed homes. Register interest to plan your next step.
          </p>
          <a className="button" href="#properties">Explore properties</a>
        </div>
        <img
          className="hero__image"
          src="/images/hero.webp"
          alt="Illustration of a contemporary single-storey home with a dark roof, large windows and landscaped garden"
          width="960"
          height="600"
        />
      </div>
    </section>
  );
}
