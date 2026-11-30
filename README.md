# INSPIRA GENTE — Programa

Código-fonte do site oficial do **Programa Inspira Gente**, com páginas estáticas, funções serverless e recursos visuais.

- Site oficial: https://inspiragente.vercel.app/
- Repositório: https://github.com/andreschuindt/inspiragente
- Projeto Vercel existente: `inspiragente` (equipe `schuindt`)
- Branch de referência: `main`

## Estrutura

| Caminho | Responsabilidade |
| --- | --- |
| `index.html` | Página principal e metadados para compartilhamento |
| `api/media.js` | Função serverless de mediação de imagens remotas |
| `api/og.js` | Função serverless que gera um banner JPEG |
| `assets/` | Logo, banner de comunidade, imagem OG principal e imagens locais de leitura, comunidade e apresentação |
| `favicon.svg`, `favicon-512.png`, `og.svg` | Identidade visual |
| `privacidade.html`, `termos.html` | Páginas legais |
| `robots.txt`, `sitemap.xml` | Arquivos de indexação |
| `package.json` | Dependência `sharp` usada pela função OG |
| `codigo-fonte-programainspira.zip` | Arquivo histórico de origem (anterior à última atualização visual) |

## Histórico e procedência

Os 16 arquivos-base foram recuperados da implantação oficial da Vercel em 30 de novembro de 2026 e comparados por SHA-1. O arquivo OG principal foi preservado na versão promocional vigente naquela implantação. O pacote ZIP histórico é anterior à versão atualmente publicada e, portanto, não deve substituir os arquivos atuais sem comparação.

## Desenvolvimento e implantação

O projeto é HTML estático com funções Node.js em `api/`; não requer um build frontend específico. Requer Node.js compatível com `package.json` e a dependência `sharp`.

A Vercel já compilou com sucesso o commit-fonte do GitHub em ambiente de prévia. Para atualizações **automáticas** por `git push`, a ligação do repositório ao **projeto existente** deve estar ativa em **Vercel → Projeto inspiragente → Settings → Git**. Não crie outro projeto nem migre o domínio.

O GitHub Actions (`.github/workflows/validar-codigo.yml`) valida a estrutura, os metadados e a sintaxe das funções a cada push/PR. É um teste de integridade; não substitui a conexão de deploy da Vercel.

## Identidade e links

O nome institucional é **Programa Inspira Gente**. Todos os links institucionais apontam para https://inspiragente.vercel.app/. As imagens antes carregadas a partir do site legado foram copiadas e são servidas localmente em `assets/`. A função `/api/media` permanece disponível como redirecionamento por compatibilidade. Links externos da Greenn, WhatsApp e meios de pagamento mantêm seus destinos próprios.

## Segurança

Não publique arquivos `.env`, tokens ou dados de terceiros no repositório. O `.gitignore` impede o envio acidental de configurações locais e dependências. Segredos de produção devem ficar na configuração privada da plataforma.

## Links históricos de checkout

As referências abaixo vieram do README do pacote original; sua vigência comercial deve ser conferida antes de divulgação:

- Mensal: https://payfast.greenn.com.br/redirect/272524
- Semestral: https://payfast.greenn.com.br/redirect/272527
- Anual: https://payfast.greenn.com.br/redirect/272528
