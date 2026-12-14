# Lucas Xavier — umprogramador.com.br

Portfólio bilíngue de arquitetura de software e inteligência artificial. Next.js App Router, React, TypeScript e Tailwind CSS. Conteúdo estático tipado, sem CMS ou backend de conteúdo.

## Executar

Node.js 22.18+ (validado com Node.js 24.21) e npm.

```sh
npm ci
npm run dev
```

Abra `http://localhost:3000`. Português é o padrão; o seletor salva a preferência por um ano. URLs diretas: `/pt-br` e `/en-us`.

```sh
npm run check         # lint, TypeScript, integridade editorial e PDFs
npm run build         # build de produção, com TypeScript obrigatório
npm run test:e2e      # inicia o build local na porta 3100 e testa no Chrome
npm run start        # servir o build na porta 3000
```

## Currículos

Os quatro PDFs em `public/resumes/` estão incluídos no projeto. Para regenerá-los após editar os dados:

```sh
npm run resumes:generate
npm run resumes:validate
```

O gerador usa Chrome instalado no macOS ou Chromium do Playwright em outros ambientes. Para outro caminho, defina `CHROME_PATH`. Se necessário, instale o navegador com `npx playwright install chromium`. Nenhum serviço pago ou API de geração de PDF é usado.

`content/resumes.ts` define os dois focos. Perfil, experiências, projetos, competências e formação vêm dos mesmos módulos usados pelo site. O manifesto registra um hash desses dados; a validação falha se os PDFs estiverem desatualizados. O script também confere páginas, extração de texto, links, empregadores, cargos, datas e certificações.

## Editar conteúdo

- `content/profile.ts`: apresentação, contatos e descrição SEO.
- `content/experience.ts`: histórico e cargos oficiais, em ambos os idiomas.
- `content/projects.ts`: projetos autorizados; rotas e sitemap derivados desses dados.
- `content/expertise.ts`: competências, evidências e aprofundamentos.
- `content/education.ts`: formação, certificações e cursos em categorias distintas.
- `content/ui.ts`: traduções da interface.
- `content/resumes.ts`: posicionamentos dos currículos.
- `content/case-studies.ts`: somente artigos completos e aprovados.
- `content/private/`: rascunhos, revisão de HÓRUS e registros de auditoria; nunca importar na aplicação.

Não inserir segredos ou dados operacionais em nenhum arquivo. A pasta `private` não é servida pelo site, mas integra o código-fonte: se o repositório for público, a proteção de acesso ao repositório deve ser considerada separadamente.

## Publicar um estudo de caso

1. Complete os dois idiomas de um rascunho em `content/private/case-study-drafts.json` com evidências e resultados reais.
2. Revise autorização, confidencialidade, título, slug, resumo, contexto, desafio, arquitetura, decisões, trade-offs, tecnologias, resultados, aprendizados, data e SEO.
3. Adicione o conteúdo completo ao array de `content/case-studies.ts`, usando o tipo `CaseStudy` e o status `published`.
4. Execute as validações. O filtro `isPublishable` impede artigos incompletos; navegação, seção, rotas, sitemap e `TechArticle` usam apenas a coleção publicada.

Os oito temas iniciais continuam como rascunhos privados. HÓRUS não faz parte da coleção de projetos públicos.

## Medições locais

Com o build pronto, em um terminal:

```sh
npm run start -- --hostname 127.0.0.1 --port 3100
```

Em outro:

```sh
node scripts/measure-performance.mjs
node scripts/check-links.mjs
```

Os relatórios gerados ficam em `docs/qa/` e são ignorados pelo Git. As métricas efetivamente medidas e as pendências editoriais constam em [docs/PROFESSIONAL_REBRANDING_REPORT.md](docs/PROFESSIONAL_REBRANDING_REPORT.md).

O Vercel Analytics foi preservado. Fora da infraestrutura configurada do Vercel, o endpoint `/_vercel/insights/script.js` pode responder 404; não é substituído por uma resposta fictícia nos testes.

Não há comando de publicação automática neste fluxo.
