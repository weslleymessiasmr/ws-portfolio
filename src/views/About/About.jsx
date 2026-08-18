import useProfile from "../../controllers/useProfile.js";
import useReveal from "../../controllers/useReveal.js";
import "./About.css";

export default function About() {
  const { bio, bioExtra, focus, projectCount } = useProfile();
  const ref = useReveal();

  return (
    <section id="sobre" className="section">
      <div className="shell reveal" ref={ref}>
        <div className="section__label">01 — Sobre mim</div>
        <div className="about__grid">
          <div>
            <h2 className="section__title">Em transição para fullstack, construindo na prática</h2>
            <p className="about__text">{bio}</p>
            <p className="about__text">{bioExtra}</p>
          </div>

          <div className="about__cards">
            <div className="about__stat">
              <div className="about__stat-number">{String(projectCount).padStart(2, "0")}</div>
              <div className="about__stat-label">projetos desenvolvidos</div>
              <div className="about__stat-hint">marco atual de evolução</div>
            </div>
            <div className="about__focus">
              <div className="about__focus-title">Foco agora</div>
              <div className="about__focus-text">{focus}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
