# Portfólio — Weslley Messias

React + Vite, CSS puro (um arquivo .css por componente), arquitetura MVC adaptada.

## Rodar

```bash
npm install
npm run dev
```

## Arquitetura

```
src/
  models/       dados estáticos (profileData, projects, skills)
  controllers/  hooks que leem/processam os models (useProfile, useProjects, useSkills, useNavbar, useContactForm)
  views/        componentes de apresentação (Header, Hero, About, Skills, Projects, Contact, Footer) — .jsx + .css
  styles/       reset + variáveis globais + animações
```

Regra: **views não importam models**. Toda leitura de dado passa por um controller (hook).

## Onde editar seus dados

- `src/models/profileData.js` — nome, título, bio, e-mail, LinkedIn, GitHub, CV
- `src/models/projects.js` — os 3 projetos (nome, descrição, techs, links, thumbnail)
- `src/models/skills.js` — tecnologias e nível

Thumbnails dos projetos: coloque as imagens em `public/projects/` e aponte o campo `image`.

## Formulário de contato

`useContactForm` valida e simula o envio. Para enviar de verdade, troque o `submit` por uma chamada ao seu endpoint (Formspree, EmailJS ou sua própria API).
