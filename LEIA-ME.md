# Nethery — Mesa Automatizada (pacote para hospedar)

Mesa de RPG de **Nethery: The Legend of Hero** que funciona inteira no navegador — computador, iPhone e Android.
Não precisa de servidor nem de banco de dados: cada pessoa guarda as próprias fichas no navegador dela.

## Arquivos

| Arquivo | Para quê |
|---|---|
| `index.html` | A mesa completa (regras, fichas, combate, criaturas, fluxograma). |
| `manifest.webmanifest` + `icon-*.png` | Ícone **LH** e instalação na tela inicial do celular. |
| `sw.js` | Deixa a mesa abrir sem internet depois da primeira visita. |
| `screenshot-*.jpg` | Imagens mostradas na janela de instalação do Android. |

## Como publicar (escolha um)

**Netlify Drop (mais fácil):** acesse app.netlify.com/drop e arraste esta pasta inteira. Você recebe um endereço na hora.

**GitHub Pages:** crie um repositório, envie os arquivos desta pasta, abra *Settings › Pages* e escolha a branch `main` (pasta raiz). O site fica em `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.

**Qualquer hospedagem de site estático** (Vercel, Cloudflare Pages, hospedagem própria): envie os arquivos para a mesma pasta. Precisa ser **https** para instalar no celular e funcionar offline.

## Links

- **Início:** `https://seu-site/` — na primeira visita mostra a escolha entre mestre e jogador (página *Links de acesso*).
- **Mestre:** `https://seu-site/#mestre` — mesa de combate, NPCs aliados e inimigos, monstros, controle de recursos e importação de fichas.
- **Jogadores:** `https://seu-site/#jogador` — cada jogador cria e edita só a própria ficha (em qualquer nível) e envia ao mestre.

O link de jogador também aparece em **Personagens › Fichas dos jogadores › Copiar link**.

## Como as fichas chegam ao mestre

### Mesa online (automático)

1. O mestre abre **Personagens › Mesa online › Criar a sala da mesa** e copia o **link dos jogadores**.
2. Cada jogador abre esse link: a tela mostra **Conectado à mesa do mestre**.
3. Toda ficha que o jogador cria ou altera (pelo livro, criação livre, edição, subida de nível, loja) vai sozinha para a sala.
4. A mesa do mestre recebe na hora, confere pelas regras do livro e insere o personagem em **Heróis**.
5. Para abrir a mesma sala em outro aparelho do mestre, use o **link do mestre**.

O banco é o Firebase Realtime Database do projeto `nethery-mesa` (conta Google do mestre). Só quem tem o código da sala lê ou escreve nela.

### Interações durante a sessão

| Do mestre para o jogador | Do jogador para o mestre |
|---|---|
| VIT, Mana, Stamina e FDV atuais, status e incapacitação | Ficha nova ou alterada (livro, livre, loja, equipamento) |
| XP e Gold$ dados na ficha ou em "Distribuir XP" (entram uma vez só) | Subida de nível passo a passo, conferida pelo fluxograma do livro |
| Rodada, fase, ordem de iniciativa e "é a sua vez" | Testes, FDV e rolagens livres (aparecem no registro com 🎲) |
| Aviso escrito pelo mestre | |

Um segundo aparelho do mestre recebe tudo, mas só manda aos jogadores o que for alterado nele.

### Sem internet ou sem sala (manual)

1. O jogador abre o link `#jogador`, cria o personagem e toca em **Copiar link** (ou **Copiar código** / **Baixar arquivo**).
2. Manda para o mestre por WhatsApp, Discord, e-mail…
3. O mestre abre o link (ou cola o código em **Personagens › Importar por código ou arquivo**).
4. A mesa do mestre **reconstrói a ficha a partir das escolhas** e confere tudo pelas regras do livro; ficha adulterada é recusada.

O avatar vai junto só pelo arquivo `.json`.

## Instalar como aplicativo

Depois de publicado, abra o endereço e vá em **Instalar aplicativo** (menu lateral ou *Mais*). A tela reconhece o aparelho e guia a instalação:

- **Android (Chrome):** botão **Instalar o app** na própria tela (ou menu ⋮ › *Instalar app* / *Adicionar à tela inicial*).
- **iPhone (Safari):** botão Compartilhar › *Adicionar à Tela de Início* › *Adicionar*.
- **Computador (Chrome ou Edge):** ícone de instalar na barra de endereço ou menu › *Instalar Nethery*.

O app abre em tela cheia com o ícone **LH**, funciona sem internet e se atualiza sozinho quando você publica uma versão nova (basta substituir o `index.html` e o `sw.js`).
Na mesma tela há **Convide os jogadores**: copia ou compartilha (WhatsApp, Discord…) o link `#jogador`.

## Cópia de segurança

Os dados ficam no navegador de cada aparelho. Use **Mesa e backup › Exportar** (mestre) ou **Ajustes › Baixar cópia** (jogador) de vez em quando.

### Modelos de raça e linhagem

Os 29 pares de modelos (masculino e feminino, Padrão de cada raça e cada linhagem, das imagens de referência do mestre, em alta resolução de 1080 px de altura, nas pastas `figs/` (1080 px) e `figs4k/` (2160 px, 4K, visualizador em tela cheia) — suba as duas pastas junto com o `index.html`) aparecem na criação (raça, linhagem, categoria e classe), na criação livre, na ficha com os espaços de equipamento, na lista de Personagens e em Minhas fichas. Devil usa a figura desenhada pela descrição do livro.
