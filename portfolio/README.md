# Meu Portfólio

Portfólio feito em React que mostra meus projetos do GitHub.

## Tecnologias
- React e Vite
- Tailwind CSS
- React Router
- API do GitHub

## Escopo
- Páginas: Início, Sobre e Projetos
- Lista de repositórios vinda da API
- Tema claro e escuro salvo no localStorage

## Estrutura de pastas
- components: peças reutilizáveis
- pages: telas do site
- services: busca de dados na API
- contexts: tema do site
- hooks: lógica reutilizável

## Como rodar
1. npm install
2. npm run dev

## Reflexão
Qual a importância de separar pages, components e services?

Separar deixa o projeto organizado. As páginas cuidam das telas, os componentes
são peças que podem ser usadas várias vezes e os services cuidam da busca de
dados. Assim, quando o projeto cresce, fica mais fácil achar e corrigir as
coisas: se a API mudar, mexo no service sem precisar alterar o visual.