import React, { useEffect, useRef, useState } from 'react';
import './Header.css';

const links = [
  { label: 'Properties', href: '#properties' },
  { label: 'About', href: '#about' },
  { label: 'Register interest', href: '#register' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        buttonRef.current.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <header className="site-header">
      <div className="container site-header__bar">
        <img
          className="site-header__logo"
          src="/images/logo.webp"
          alt="Digital Estate India"
          width="480"
          height="120"
        />
        <button
          ref={buttonRef}
          type="button"
          className="site-header__toggle"
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          Menu
        </button>
        <nav
          id="primary-navigation"
          className={`site-header__nav${open ? ' site-header__nav--open' : ''}`}
          aria-label="Primary"
        >
          <ul className="site-header__list">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  className="site-header__link"
                  href={link.href}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
