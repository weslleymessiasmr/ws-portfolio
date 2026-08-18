import useSkills from "../../controllers/useSkills.js";
import useReveal from "../../controllers/useReveal.js";
import "./Skills.css";

export default function Skills() {
  const groups = useSkills();
  const ref = useReveal();

  return (
    <section id="skills" className="section">
      <div className="shell reveal" ref={ref}>
        <div className="section__label">02 — Skills</div>

        <div className="skills__head">
          <h2 className="section__title">Tecnologias</h2>
          <div className="skills__legend">nível autoavaliado</div>
        </div>

        <div className="skills__groups">
          {groups.map(group => (
            <div key={group.label}>
              <div className="skills__group-label">{group.label}</div>
              <div className="skills__grid">
                {group.items.map(skill => (
                  <div key={skill.name} className="skill">
                    <div className="skill__head">
                      <span className="skill__name">{skill.name}</span>
                      <span className="skill__percent">{skill.percent}</span>
                    </div>
                    <div className="skill__track">
                      <div className="skill__bar" style={{ width: skill.percent }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
