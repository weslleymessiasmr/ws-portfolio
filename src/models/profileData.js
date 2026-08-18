export const profileData = {
  name: "Weslley Messias",
  firstName: "Weslley",
  lastName: "Messias",
  role: "Desenvolvedor Fullstack",
  tagline: "Transformando ideias em código, um projeto de cada vez",
  status: "aberto a oportunidades",
  bio: "Desenvolvedor em formação, apaixonado por criar soluções fullstack, já com 3 projetos práticos desenvolvidos, sempre em busca de aprendizado constante.",
  bioExtra:
    "Comecei pelo front-end — HTML, CSS e JavaScript — e fui descendo a pilha até o back-end e o banco de dados. Hoje meu foco é entregar aplicações completas, do layout à API, e melhorar um pouco a cada projeto.",
  focus: "React + Node.js, integração com banco de dados e deploy com Docker.",
  projectCount: 3,
  cvUrl: "/cv-weslley-messias.pdf",
  social: {
    email: "programandoophp@gmail.com",
    linkedin: "https://www.linkedin.com/in/weslley-m-santos",
    github: "https://github.com/weslleymessiasmr"
  },
  nav: [
    { label: "Início", href: "#inicio" },
    { label: "Sobre", href: "#sobre" },
    { label: "Projetos", href: "#projetos" },
    { label: "Skills", href: "#skills" },
    { label: "Contato", href: "#contato" }
  ],
  terminal: [
    { prompt: true, text: "whoami" },
    { accent: true, text: "desenvolvedor_em_formacao" },
    { prompt: true, text: "cat stack.json", spaced: true },
    { muted: true, text: '{ "front": ["React", "JavaScript", "CSS"],' },
    { muted: true, text: '  "back": ["Node.js", "Express"],' },
    { muted: true, text: '  "data": ["MongoDB", "PostgreSQL"] }' },
    { prompt: true, text: "git log --oneline | wc -l", spaced: true },
    { accent: true, text: "3 projetos práticos" }
  ]
};

export default profileData;
