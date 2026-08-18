import useNavbar from "../../controllers/useNavbar.js";
import useProfile from "../../controllers/useProfile.js";
import "./Header.css";

export default function Header() {
  const { links, isNarrow, menuOpen, toggleMenu, closeMenu } = useNavbar();
  const { firstName, lastName, cvUrl } = useProfile();

  return (
    <header className="header">
      <div className="shell header__bar">
        <a href="#inicio" className="header__logo">
          {firstName} <span>{lastName}</span>
        </a>

        {!isNarrow && (
          <nav className="header__nav">
            {links.map(link => (
              <a key={link.href} href={link.href} className="header__link">
                {link.label}
              </a>
            ))}
            <a href={cvUrl} download className="btn btn--primary header__cta">
              Baixar CV
            </a>
          </nav>
        )}

        {isNarrow && (
          <button type="button" className="header__burger" aria-label="Abrir menu" aria-expanded={menuOpen} onClick={toggleMenu}>
            ≡
          </button>
        )}
      </div>

      {menuOpen && (
        <div className="header__drawer">
          {links.map(link => (
            <a key={link.href} href={link.href} className="header__drawer-link" onClick={closeMenu}>
              {link.label}
            </a>
          ))}
          <a href={cvUrl} download className="btn btn--primary" onClick={closeMenu}>
            Baixar CV
          </a>
        </div>
      )}
    </header>
  );
}
