# Backend - Aplicação de Chat em Grupo

Este repositório contém o código-fonte do backend para uma aplicação de chat em grupo. Desenvolvido com Node.js e Express, este serviço é responsável por toda a lógica de negócio.

A arquitetura segue o padrão **MVC (Model-View-Controller)**, garantindo uma estrutura organizada, escalável e de fácil manutenção. O frontend, a ser desenvolvido em **React**, consumirá a API e os eventos de WebSocket expostos por este backend.

- **Models**: Representam a estrutura dos dados (usuários, mensagens, salas).
- **Views**: A camada de visualização será o frontend em React (NÃO está presente neste repositório).
- **Controllers**: Recebem as requisições HTTP, interagem com os Models e enviam a resposta.

## ✨ Funcionalidades

- **Autenticação de Usuários**: Sistema de registro e login com tokens JWT.
- **Mensagens em Tempo Real**: Envio e recebimento de mensagens instantaneamente usando WebSockets (Socket.io).
- **Histórico de Mensagens**: Persistência e recuperação de mensagens antigas.

## 🚀 Tecnologias Utilizadas

- **[Node.js](https://nodejs.org/)**: Ambiente de execução JavaScript no servidor.
- **[Express.js](https://expressjs.com/)**: Framework para construção da API REST.
- **[Dotenv](https://github.com/motdotla/dotenv)**: Para gerenciamento de variáveis de ambiente.
- **[Nodemon](https://nodemon.io/)**: Para reiniciar o servidor automaticamente durante o desenvolvimento.

## ⚙️ Instalação e Configuração

Siga os passos abaixo para executar o projeto em seu ambiente local.
