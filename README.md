# Teto & Troco (antes MEI no Azul, renomeado em 2026-12-30 por escolha do Felipe)

**Site: [https://tetoetroco.github.io/](https://tetoetroco.github.io/)** · [Calculadora do MEI](https://tetoetroco.github.io/calculadora-mei.html) · [Feed Atom](https://tetoetroco.github.io/feed.xml)

Blog de finanças/gestão para MEI e autônomo, reaproveitando o design tecnológico moderno de `../blog-teste/` (hero, cards, dark/light, responsivo, sem dependências externas).

## Conteúdo
- `index.html` — home + 5 artigos
- `posts/das-mei-2026-valor-vencimento.html` — DAS 2026 (R$ 82,05–87,05, dia 20)
- `posts/limite-mei-2026-2027-o-que-fazer-se-passar.html` — limite R$ 81 mil (2026) → R$ 110 mil (2027, LC 238/2026), DASN-SIMEI 31/05
- `posts/precificacao-mei-como-calcular-preco.html` — fórmula, taxas no divisor, ponto de equilíbrio
- `posts/fluxo-de-caixa-mei-planilha-simples.html` — saldo, previsto × realizado, pró-labore
- `posts/taxa-maquininha-mei-como-comparar.html` — MDR, antecipação, Pix PJ, custo total do mix
- `sobre.html`, `contato.html`, `aviso-afiliados.html`, `privacidade.html`, `404.html`, `robots.txt` — disclaimer e #publi em todas as páginas (rodapé + boxes)

Fontes oficiais citadas: gov.br/Portal do Empreendedor, Receita Federal (PGMEI/DASN-SIMEI), Sebrae, Banco Central (MDR). Nenhum link de afiliado real inserido.

## Critério do teste
Publicar só após aprovação do Felipe. Rodar 60–90 dias, 2–3 posts/semana, medindo acessos (visitas, origem, posts mais lidos). Permanecer se o orgânico crescer; trocar de nicho se seguir perto de zero com publicação consistente.

## Antes de publicar
- [ ] Aprovação do Felipe (nome, visual, textos)
- [x] Política de privacidade (sem coleta; tema salvo no aparelho)
- [ ] Contato real (canal oficial ainda não definido — página avisa que entra no lançamento)
- [x] Sitemap + canonical/OG URL + feed Atom + IndexNow (2026-12-30)
- [ ] Google Search Console + Bing Webmaster Tools (verificação na conta do Felipe) e Analytics
- [ ] Revisar valores do ano vigente (DAS/limite) na fonte oficial

## QA 2026-12-30 (varredura pré-publicação)
Corrigidos: logo (background-clip vazando para o ícone), menu mobile sem quebra, grade estourando em telas <340px, tabelas sem rolagem no celular, disclaimer no dark automático, barra de leitura na home/divisão por zero, flash de tema, contraste de links/botão, foco visível, âncora sob o header fixo, favicon/OG/Twitter/JSON-LD, título da home, tempos de leitura inflados, MDR (era 1,06%/2,09% "3º tri"; correto 1,06% débito e 2,11% crédito no 1º semestre de 2026), limite proporcional 2027 exato (R$ 9.166,67), sinal de migração desatualizado (até 2 empregados a partir de 2027), fonte da LC 238/2026 no Planalto, margem de contribuição × lucro na precificação, página de privacidade/404/robots criadas.
Validação: 11 HTML, links internos e âncoras OK, tags balanceadas, 1 h1/página, JSON-LD válido, contas conferidas, JS sem erro de sintaxe. Não publicado.

## Calculadora + performance mobile (2026-12-30)
- Nova página calculadora-mei.html: DAS 2026 (multa 0,33%/dia teto 20%, sem juros Selic), precificação custo/(1-margem-taxa), limite R$ 81 mil com barra e alertas. Destaque na home + menu em todas as páginas.
- Performance: removido backdrop-filter, sombras/gradientes decorativos cortados no mobile, content-visibility nos cards, app.js com defer e barra de leitura via transform+rAF. Sem dependências externas.
- Links/âncoras testados: nenhum quebrado. Aguardando aprovação para publicar (subir calculadora-mei.html + index/assets/páginas alteradas ao repo mei-no-azul).

## Renomeação 2026-12-30
- Nome/logo/títulos/sobre: Teto & Troco (teto = limite de faturamento; troco = sobra no caixa). Posts e calculadora mantidos.
- Publicado no repo atual felipeguidtna78-rgb/mei-no-azul (URL ainda com nome pessoal). Próximo passo, só com o Felipe: criar organização GitHub `tetoetroco`, transferir/criar repo nela, selecionar no app Muse, ativar Pages -> https://tetoetroco.github.io/<repo>/ sem nome pessoal. Não criar conta/org sem ele.

## Divulgação/SEO (2026-12-30)
Sem redes sociais e sem spam: sitemap com lastmod no robots.txt, feed Atom, llms.txt, og:image, dados estruturados (WebSite/Organization/WebApplication), 404 noindex e IndexNow para Bing/Yandex/Naver/Seznam/Yep. Ping de sitemap do Google/Bing foi descontinuado; Google exige Search Console na conta do dono.
