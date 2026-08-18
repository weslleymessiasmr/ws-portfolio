import { useCallback, useState } from "react";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const EMPTY = { nome: "", email: "", mensagem: "" };

export function useContactForm() {
  const [values, setValues] = useState(EMPTY);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const handleChange = useCallback(event => {
    const { name, value } = event.target;
    setValues(v => ({ ...v, [name]: value }));
    setError("");
  }, []);

  const reset = useCallback(() => {
    setValues(EMPTY);
    setError("");
    setSent(false);
  }, []);

  const handleSubmit = useCallback(
    event => {
      event.preventDefault();
      if (!values.nome.trim() || !values.email.trim() || !values.mensagem.trim()) {
        return setError("Preencha todos os campos.");
      }
      if (!EMAIL_RE.test(values.email)) {
        return setError("Informe um e-mail válido.");
      }
      // Troque por uma chamada ao seu endpoint (Formspree, EmailJS, API própria).
      setSent(true);
      setError("");
    },
    [values]
  );

  return { values, error, sent, handleChange, handleSubmit, reset };
}

export default useContactForm;
