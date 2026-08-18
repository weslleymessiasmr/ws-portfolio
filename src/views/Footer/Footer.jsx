import useProfile from "../../controllers/useProfile.js";
import "./Footer.css";

export default function Footer() {
  const { name, year, socialLinks } = useProfile();

  return (
    <footer className="footer">
      <div className="shell footer__inner">
        <div className="footer__copy">© {year} {name}</div>

        <div className="footer__links">
          {socialLinks.map(link => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="footer__link"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="footer__credit">Feito com 💜 por {name}</div>
      </div>
    </footer>
  );
}
