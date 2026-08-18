import useContactForm from "../../controllers/useContactForm.js";
import useProfile from "../../controllers/useProfile.js";
import useReveal from "../../controllers/useReveal.js";
import "./Contact.css";

export default function Contact() {
  const { socialLinks } = useProfile();
  const { values, error, sent, handleChange, handleSubmit, reset } = useContactForm();
  const ref = useReveal();

  return (
    <section id="contato" className="section contact">
      <span className="contact__glow" aria-hidden="true" />

      <div className="shell reveal contact__inner" ref={ref}>
        <div className="section__label">04 — Contato</div>

        <div className="contact__grid">
          <div>
            <h2 className="section__title">Vamos construir algo juntos</h2>
            <p className="contact__text">
              Estou aberto a estágios, projetos freelance e oportunidades júnior. Me escreva pelo formulário ou pelos canais abaixo.
            </p>

            <div className="contact__links">
              {socialLinks.map(link => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="contact__social"
                >
                  <span className="contact__social-label">
                    <span className="contact__social-glyph">{link.glyph}</span>
                    {link.label}
                  </span>
                  <span className="contact__social-value">{link.value}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="glass contact__panel">
            {sent ? (
              <div className="contact__sent">
                <div className="contact__sent-title">Mensagem enviada</div>
                <p className="contact__sent-text">Obrigado pelo contato. Responderei em breve.</p>
                <button type="button" className="contact__reset" onClick={reset}>Enviar outra</button>
              </div>
            ) : (
              <form className="contact__form" onSubmit={handleSubmit} noValidate>
                <label className="contact__field">
                  Nome
                  <input type="text" name="nome" value={values.nome} onChange={handleChange} placeholder="Seu nome" />
                </label>
                <label className="contact__field">
                  E-mail
                  <input type="email" name="email" value={values.email} onChange={handleChange} placeholder="voce@email.com" />
                </label>
                <label className="contact__field">
                  Mensagem
                  <textarea name="mensagem" rows="4" value={values.mensagem} onChange={handleChange} placeholder="Como posso ajudar?" />
                </label>

                {error && <div className="contact__error">{error}</div>}

                <button type="submit" className="btn btn--primary">Enviar mensagem</button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
