# 🌊 Tô de Férias Turismo Maragogi

![CI](https://github.com/JardsonFlorentino/to-de-ferias/actions/workflows/ci.yml/badge.svg)

![Tô de Férias Turismo Maragogi](public/preview-to-de-ferias.webp)

Plataforma web comercial desenvolvida para a agência **Tô de Férias Turismo Maragogi** (Maragogi — AL), focada em experiência mobile, consulta de marés em tempo real, catálogo de passeios e conversão direta pelo WhatsApp.

---

## 🌐 Aplicação Online

**🔗 Site:** [https://www.todeferiasturismomaragogi.com.br/](https://www.todeferiasturismomaragogi.com.br/)

---

## 🚀 Principais Funcionalidades

- **Tábua de Marés interativa:** widget da maré do dia, calendário mensal e curva de maré em **SVG** (`TideCurveSvg`) integrada à barra superior ao vivo (`LiveTopBar`).
- **Catálogo de passeios de lancha e buggy:** cards comparativos, galeria de fotos e vídeos em carrossel e páginas dedicadas.
- **Multi-idioma:** seletor de idioma para atendimento a turistas nacionais e internacionais.
- **SEO técnico & performance:** metadados dinâmicos por rota (`Seo.tsx`), imagens otimizadas e bundle leve com Vite.
- **Conversão & conformidade:** botão flutuante do WhatsApp, CTAs estratégicos e banner de consentimento de cookies.

---

## 🛠️ Stack Tecnológica

- **Front-end:** React 19 · TypeScript · Vite 8 · Tailwind CSS 4
- **Roteamento & Ícones:** React Router 7 · Lucide React
- **Qualidade & CI:** TypeScript typecheck + build automatizado via GitHub Actions

---

## 💻 Como rodar localmente

```bash
# 1. Instalar dependências
npm install

# 2. Subir ambiente de desenvolvimento
npm run dev

# 3. Validar tipagem e gerar build de produção
npm run typecheck
npm run build
```

---

## 👤 Autor

Desenvolvido por **Jardson Florentino** — [Portfólio](https://www.jardsonflorentino.com.br/) · [LinkedIn](https://www.linkedin.com/in/jardsonflorentino/) · [GitHub](https://github.com/JardsonFlorentino)
