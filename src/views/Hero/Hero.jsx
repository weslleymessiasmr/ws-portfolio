import useProfile from "../../controllers/useProfile.js";
import "./Hero.css";

export default function Hero() {
  const { firstName, lastName, role, tagline, status, terminal } = useProfile();

  return (
    <section id="inicio" className="hero">
      <span className="hero__glow hero__glow--one" aria-hidden="true" />
      <span className="hero__glow hero__glow--two" aria-hidden="true" />

      <div className="shell hero__grid">
        <div>
          <div className="hero__status">
            <span className="hero__dot" />
            {status}
          </div>

          <h1 className="hero__name">
            {firstName}
            <br />
            {lastName}
          </h1>
          <p className="hero__role">{role}</p>
          <p className="hero__tagline">{tagline}</p>

          <div className="hero__actions">
            <a href="#projetos" className="btn btn--primary">Ver Projetos</a>
            <a href="#contato" className="btn btn--ghost">Contato</a>
          </div>
        </div>

        <div className="terminal glass">
          <div className="terminal__bar">
            <span className="terminal__dot" />
            <span className="terminal__dot" />
            <span className="terminal__dot terminal__dot--live" />
            <span className="terminal__title">weslley — zsh</span>
          </div>
          <div className="terminal__body">
            {terminal.map((line, i) => (
              <div key={i} className={line.spaced ? "terminal__line terminal__line--spaced" : "terminal__line"}>
                {line.prompt && <span className="terminal__prompt">$</span>}
                <span className={line.accent ? "terminal__accent" : line.muted ? "terminal__muted" : undefined}>{line.text}</span>
              </div>
            ))}
            <div className="terminal__line terminal__line--spaced">
              <span className="terminal__prompt">$</span>
              <span className="terminal__cursor" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
