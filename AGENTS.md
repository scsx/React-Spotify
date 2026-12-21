# React Spotify

## Contexto

Aplicação pessoal para explorar música e gerir informação da biblioteca Spotify, complementada com dados de Last.fm, Genius e Discogs.

O repositório está organizado em:

- `frontend/`: aplicação React.
- `api/`: backend Express.
- `design/` e `previews/`: recursos de apoio visual.

Não é um projecto Next.js nem usa Nx.

## Tecnologias

### Frontend

- React 18 e TypeScript.
- Vite 5.
- React Router 6.
- Tailwind CSS 3.
- Componentes shadcn/ui e Radix UI.
- Lucide e React Icons.
- Axios para pedidos HTTP.
- React Context para estado partilhado.
- Dexie para IndexedDB.
- Web Workers para processamento em background.
- Alias `@` para `frontend/src`.

### Backend

- Node.js e Express 4.
- JavaScript com CommonJS.
- Axios para integração com APIs externas.
- dotenv para configuração de ambiente.
- express-session e connect-loki para sessões.
- Ficheiros JSON para persistência dos jobs da biblioteca.
- Nodemon para desenvolvimento.

### Ferramentas

- Os scripts da raiz usam npm.
- Concurrently para executar frontend e API em conjunto.
- ESLint e Prettier.
- Existem package-lock.json e um pnpm-lock.yaml no frontend. Não mudar de gestor nem regenerar lockfiles sem autorização.

As versões exactas e os comandos disponíveis devem ser confirmados nos package.json.

## Estrutura do código

### Frontend

- `frontend/src/App.tsx`: rotas e estrutura principal.
- `frontend/src/pages/`: páginas.
- `frontend/src/components/`: componentes.
- `frontend/src/components/ui/`: componentes base shadcn/ui.
- `frontend/src/contexts/`: contextos.
- `frontend/src/hooks/`: hooks.
- `frontend/src/services/`: integrações e pedidos HTTP.
- `frontend/src/types/`: tipos.
- `frontend/src/lib/`: utilitários, constantes e configuração IndexedDB.
- `frontend/src/workers/`: Web Workers.

### Backend

- `api/src/index.js`: configuração e arranque do servidor.
- `api/src/routes/`: rotas de autenticação e APIs.
- `api/src/services/`: serviços, incluindo sincronização da biblioteca.
- `api/src/storage/`: persistência.
- `api/src/utils/`: utilitários e middleware.
- `api/data/library/`: dados persistidos dos jobs.
- `api/certs/`: certificados HTTPS locais.

## Ambiente local

O desenvolvimento está configurado para Windows, com HTTPS local através de certificados mkcert.

- Domínio: `spotify-clone.local`.
- Frontend: `https://spotify-clone.local:5173`.
- Backend: `https://spotify-clone.local:3001`, por defeito.
- O ficheiro hosts deve associar `spotify-clone.local` a `127.0.0.1`.
- Vite lê certificados de `api/certs`.
- Vite encaminha `/api` e `/auth` para o backend.
- O backend usa cookies de sessão e configuração dependente de variáveis de ambiente.

Consultar `frontend/vite.config.ts` e `api/src/index.js` antes de alterar portas, domínio, certificados, proxy, CORS ou cookies.

Não aplicar regras de execução WSL provenientes de outros projectos.

## Comandos existentes

Os seguintes scripts estão definidos no package.json da raiz:

- `npm run dev`: frontend e API em desenvolvimento.
- `npm run dev:frontend`: apenas frontend.
- `npm run dev:api`: API com Nodemon.
- `npm run start:api`: API com Node.
- `npm run dev:stable`: frontend em desenvolvimento e API com Node.
- `npm run format`: formatação com escrita.
- `npm run format:check`: verificação de formatação.

No frontend:

- `npm run build`: TypeScript e build Vite.
- `npm run lint`: ESLint.
- `npm run preview`: preview do build.

Confirmar o directório e os efeitos do script antes de executar. A existência de um script não concede autorização para o executar.

## Integrações e autenticação

- Spotify: autenticação e acesso a utilizador, artistas, álbuns, faixas, playlists e biblioteca.
- Last.fm: informação musical complementar.
- Genius: informação associada a letras.
- Discogs: informação musical complementar.

A documentação descreve uma migração de Implicit Grant para Authorization Code com PKCE. Consultar a implementação actual antes de afirmar qual o fluxo efectivamente usado.

- Não reintroduzir Implicit Grant com base em notas antigas.
- Preservar a separação entre frontend e backend.
- Não expor segredos de APIs no frontend.
- Antes de alterar autenticação, analisar rotas, middleware, sessões e tratamento dos pedidos no frontend.
- Respeitar paginação, throttling e tratamento de rate limits existentes.
- Não assumir que os serviços externos devolvem sempre imagens, géneros ou dados completos.

## Biblioteca offline

A documentação descreve este fluxo:

1. O frontend inicia um job de sincronização no backend.
2. O backend obtém playlists e faixas.
3. O frontend acompanha o progresso através da API.
4. Quando termina, obtém os resultados.
5. Os resultados são guardados no IndexedDB através de Dexie.

Ficheiros relevantes:

- `api/src/routes/spotify/library.js`.
- `api/src/services/librarySync.js`.
- `api/src/storage/libraryStore.js`.
- `frontend/src/lib/index-db.ts`.
- Hooks e páginas relacionados com a biblioteca.

A implementação consultada persiste jobs em ficheiros JSON. Não confundir esta persistência com o armazenamento das sessões em Loki.

Não assumir que jobs sobrevivem a reinícios do servidor nem que a sincronização evita todos os rate limits sem confirmar o código.

Não apagar dados de biblioteca ou sessões sem autorização explícita.

## Interface

- Reutilizar os componentes e padrões existentes.
- Não acrescentar cores, sombras, arredondamentos, animações ou outros estilos decorativos sem pedido.
- Não substituir a biblioteca de componentes nem introduzir outro sistema de estilos sem autorização.
- Preservar o comportamento responsivo e os temas existentes.
- Os desenhos e referências visuais não definem, por si só, regras de negócio.

## Casos-limite

Quando relevantes para a tarefa, considerar:

- Conteúdo indisponível no Spotify.
- Imagens ausentes ou com poucos tamanhos disponíveis.
- Nomes muito longos, incluindo palavras únicas.
- Artistas sem géneros, biografia, álbuns ou singles.
- Artistas com centenas de álbuns.
- Faixas com vários artistas ou subtítulos.
- Resultados incompletos por paginação.
- Diferenças entre identificadores de faixas devolvidos em contextos distintos.
- Playlists grandes e pedidos sujeitos a rate limits.

Não inventar o comportamento esperado; consultar a implementação e os requisitos disponíveis.

## Testes e verificações

- A documentação menciona Jest e React Testing Library, mas os package.json consultados não definem scripts de testes nem essas dependências.
- Não assumir que existe uma suite configurada.
- Antes de propor testes, verificar o estado actual do repositório.
- Não instalar frameworks nem alterar dependências ou configuração sem autorização.
- Build, lint e verificação de formatação são verificações distintas de testes.
- Não afirmar que uma verificação passou sem resultados de execução.

## Documentação e fontes

Documentação do projecto:

https://app.notion.com/p/scsx/React-Spotify-2024-2026-32b1c5e02cb7420f90e66c1b7f3f1526

- A página indicada pode ser consultada em modo de leitura para tarefas deste projecto sem pedir autorização e vai ser referida como notas/as minhas notas.
- Não alargar automaticamente a consulta a outras páginas privadas.
- A documentação mistura decisões, histórico, exemplos e funcionalidades planeadas.
- Confirmar o comportamento actual no código.
- Identificar divergências entre documentação e implementação sem as resolver silenciosamente.
- Os TODOs não constituem autorização para implementar ou apagar conteúdo.
- O README do frontend é um template Vite, não documentação funcional completa.
- Vercel aparece como intenção de deployment, mas o vercel.json consultado está vazio e o arranque de produção da API está por implementar.
- Não assumir que o deployment está operacional.

## Segurança e alterações

- Nunca copiar passwords, tokens, segredos ou chaves privadas para código, documentação, respostas ou commits.
- Não guardar segredos neste AGENTS.md.
- Não copiar blocos .env históricos do Notion sem validar nomes e configuração, mantendo os valores secretos fora da resposta.
- Não ler chaves privadas ou outros segredos sem necessidade concreta para a tarefa.
- Não alterar autenticação, infraestrutura, certificados, dependências ou configuração fora do âmbito autorizado.
- Preservar a linguagem de cada área: TypeScript no frontend e JavaScript CommonJS no backend.
- Seguir os padrões existentes e fazer a menor alteração necessária.