# 🌸 MegumiBot API

> [!IMPORTANT]
> A MegumiBot API é a API oficial da **MegumiBot**, feita para deixar o bot mais rápido, organizado e fácil de atualizar. Nela ficam os comandos, as rotas e as funções que o bot usa no WhatsApp, sem precisar ficar mexendo no código principal toda hora.

> [!NOTE]
> Com a API separada, dá pra atualizar comandos, corrigir erros e adicionar funções novas sem precisar desligar o bot inteiro. É só atualizar aqui no GitHub que o Render atualiza sozinho.

## 🤖 Sobre a MegumiBot

A MegumiBot é um bot de WhatsApp feito para grupos e conversas privadas, com comandos de menu, figurinhas, downloads, brincadeiras, administração de grupo e muito mais.

Ela foi feita para ser simples de usar, rápida nas respostas e fácil de personalizar, com prefixo, nome e foto do teu jeito.

> [!CAUTION]
> Não garantimos o funcionamento perfeito no Termux. O aplicativo pode fechar sozinho, apresentar instabilidade e limitações do Android. O celular precisa ficar ligado, com Internet e com o Termux ativo o tempo todo.
> Recomendamos usar o Termux apenas para testes e migrar depois para uma hospedagem de qualidade, como o Render.

> [!WARNING]
> Não compartilhe sua key de acesso com ninguém. Quem tiver sua key pode usar a API no teu lugar e causar bloqueio da sua conta.

## 🔑 Key de acesso

A API está pública no GitHub e pode ser baixada normalmente, porém para utilizar todas as funções é necessário possuir uma key válida.

[`🔑 Adquirir uma key`](https://github.com/ReinanDev123/Megumiapi)

## 📱 COMO CONECTAR

> [!TIP]
> Antes de começar, certifique-se de ter o **Termux** atualizado e uma conexão estável com a Internet. Não feche o Termux enquanto a API estiver ligada.

### 1. REQUISITOS

- Termux atualizado
- Node.js instalado
- Git instalado
- Uma key de acesso válida da MegumiBot API
- Internet estável

### 2. INICIAR PELO TERMUX

Clone o repositório:

    git clone https://github.com/ReinanDev123/Megumiapi.git
    cd Megumiapi

Instale as dependências:

    npm install

Inicie a API:

    npm start

> [!NOTE]
> Se aparecer que o servidor iniciou na porta `3000`, deu tudo certo. Agora é só conectar o bot usando o link da API e a sua key.

> [!CAUTION]
> Se você fechar o Termux, bloquear a tela por muito tempo ou ficar sem Internet, a API vai cair e o bot vai parar de responder até você iniciar de novo.
