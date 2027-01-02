# 🌸 MegumiBot API

> [!IMPORTANT]
> A MegumiBot API é a API oficial da **MegumiBot**, feita para deixar o bot mais rápido, organizado e fácil de atualizar. Nela ficam os comandos, as rotas e as funções que o bot usa no WhatsApp, sem precisar ficar mexendo no código principal toda hora.

> [!NOTE]
> Com a API separada, dá pra atualizar comandos, corrigir erros e adicionar funções novas sem precisar desligar o bot inteiro. É só atualizar aqui no GitHub que o Render atualiza sozinho.

## 🤖 Sobre a MegumiBot

A MegumiBot é um bot de WhatsApp feito para grupos e conversas privadas, com comandos de menu, figurinhas, downloads, brincadeiras, administração de grupo, anti-link, boas-vindas e muito mais.

Ela foi feita para ser simples de usar, rápida nas respostas e fácil de personalizar, com prefixo, nome e foto do teu jeito.

> [!TIP]
> Dá pra personalizar o prefixo, o nome e a foto do bot sem precisar mexer em todo o código.

> [!CAUTION]
> Não garantimos o funcionamento perfeito no Termux. O aplicativo pode fechar sozinho, apresentar instabilidade e limitações do Android. O celular precisa ficar ligado, com Internet e com o Termux ativo o tempo todo.
> Recomendamos usar o Termux apenas para testes e migrar depois para uma hospedagem de qualidade, como o Render, para ficar online 24h.

> [!WARNING]
> Não compartilhe sua key de acesso nem os arquivos da sessão do bot com ninguém. Quem tiver acesso pode usar a API no teu lugar, entrar no número do teu bot e causar bloqueio.

## 🔑 Key de acesso

A API está pública no GitHub e pode ser baixada normalmente, porém para utilizar todas as funções é necessário possuir uma key válida.

[`🔑 Adquirir uma key`](https://github.com/ReinanDev123/Megumiapi)

## 📱 COMO CONECTAR

> [!TIP]
> Antes de começar, certifique-se de ter o **Termux** atualizado, Internet estável e um número de WhatsApp separado só para o bot. Não use teu número principal e não feche o Termux enquanto estiver ligado.

### 1. REQUISITOS

- Termux atualizado
- Node.js instalado
- Git instalado
- Um número de WhatsApp para o bot
- Uma key de acesso válida da MegumiBot API
- Internet estável

### 2. INICIAR A API PELO TERMUX

    git clone https://github.com/ReinanDev123/Megumiapi.git
    cd Megumiapi
    npm install
    npm start

> [!NOTE]
> Se aparecer que o servidor iniciou na porta `3000`, deu tudo certo. Agora é só conectar o bot usando o link da API e a sua key.

### 3. INICIAR O BOT PELO TERMUX

    pkg update && pkg upgrade -y
    pkg install nodejs git -y
    git clone https://github.com/ReinanDev123/MegumiBot.git
    cd MegumiBot
    npm install
    npm start

> [!IMPORTANT]
> Quando o bot iniciar, vai aparecer um código de pareamento ou QR Code. É só conectar no WhatsApp em Aparelhos conectados e esperar ficar online.

> [!CAUTION]
> Se você fechar o Termux, bloquear a tela por muito tempo ou ficar sem Internet, a API e o bot vão cair e parar de responder até você iniciar de novo.  
