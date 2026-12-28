# Resolver um problema {#fix-a-problem}

Procure abaixo o que está a acontecer. Durante uma reunião, comece pelo primeiro passo de cada lista: é o mais rápido.

## Falta multimédia {#media-missing}

1. Clique no botão com uma nuvem, na parte inferior da janela, e depois em `app:refresh-all-meeting-media`.
2. Se tiver o ficheiro, arraste-o para a lista ou escolha `app:locate-missing-media` no menu do item.
3. Verifique a ligação do computador à Internet.
4. Nas definições, verifique a [`app:lang`](/settings-guide#meeting-language) e os dias das reuniões. Se for frequente a multimédia não estar disponível na sua língua, escolha uma [`app:langFallback`](/settings-guide#fallback-language).

A multimédia das semanas seguintes pode ainda não ter sido publicada. O M³ volta a procurá-la sempre que é aberto.

**Se um item que esperava não estiver na lista**, pode estar oculto: escolha `app:extra-media` e depois `app:show-hidden-media`. Durante a visita do superintendente de circuito, alguns itens são deixados de fora de propósito. A multimédia do discurso público [tem de ser adicionada por si](/add-media#public-talk).

## A televisão não mostra nada, ou mostra a coisa errada {#tv}

1. Clique no botão com um ecrã, na parte inferior da janela. Se vir `app:show-media-display`, clique aí.
2. **A multimédia aparece no ecrã errado**: escolha o outro ecrã no mesmo local.
3. **Não é possível escolher um ecrã**: o computador só deteta um. Verifique o cabo e se a televisão está ligada, e depois configure o computador para **expandir** o ambiente de trabalho. No Windows, prima **Windows+P**.
4. **A televisão mostra o ambiente de trabalho do computador**: a janela de multimédia está oculta ou não está em ecrã inteiro. Escolha `app:full-screen`.
5. **A televisão está preta ou a piscar**: escolha outro modo em [`app:graphicsMode`](/settings-guide#disable-hardware-acceleration) e reinicie o M³.
6. **Só fica preta quando apresenta o site, num Mac**: [volte a dar a permissão ao M³](/set-up#mac).

## Sem som no salão {#hall-sound}

1. Verifique o volume do computador e da mesa de som.
2. Nas definições de som do computador, escolha a saída que vai para a mesa de som. Ligar uma televisão muda muitas vezes essa saída.
3. Reinicie o M³ depois de mudar a saída.

## Quem está no Zoom não vê a multimédia {#zoom-picture}

- **Com o Gestor de Reuniões do Zoom**: clique no respetivo botão, na parte inferior da janela, e depois em `app:zoom-check-test-again`. O M³ indica o que está mal.
- **Com o atalho de partilha**: pare a partilha no Zoom, pare a multimédia no M³ e volte a reproduzi-la. O atalho tem de ser o mesmo nos dois, e a opção **Global shortcut** tem de estar ativada no Zoom. Num Mac, [o macOS também tem de permitir que o M³ prima teclas](/zoom-obs#zoom-shortcut).
- **Com o OBS Studio**: verifique se a câmara do Zoom é a **OBS Virtual Camera** e se foi iniciada no OBS Studio.

## Quem está no Zoom não ouve a multimédia {#zoom-sound}

1. Se for o Zoom a partilhar a multimédia, pare a partilha, volte a iniciá-la e ative **Share sound**.
2. Se for o OBS Studio a mostrar a multimédia, o som tem de vir do microfone do Zoom. [Veja porquê e o que fazer](/zoom-obs#sound).
3. Se ouvirem o som mal ou aos cortes, escolha **Original sound for musicians** nas definições do Zoom, em **Audio**.

## O M³ não consegue ligar-se ao OBS Studio {#obs}

1. Abra o OBS Studio. Se o M³ não se ligar dentro de alguns segundos, clique no botão do OBS Studio, na parte inferior da janela do M³: será feita uma nova tentativa.
2. No OBS Studio, abra **Tools** e depois **WebSocket Server Settings**. O servidor tem de estar ativado.
3. Compare a porta e a palavra-passe com as que estão [nas definições do M³](/settings-guide#settings-guide-obs-integration).
4. Se as cenas não mudarem, volte a escolhê-las nas definições do M³. Podem ter mudado de nome ou sido eliminadas.

## Um vídeo ou um ficheiro de áudio não é reproduzido {#wont-play}

Alguns ficheiros de telemóveis têm um formato que nem todos os computadores conseguem reproduzir. Escolha `app:convert-media-to-play` no menu do item.

Se o ficheiro estiver numa pasta na nuvem, pode ainda não estar no computador. No OneDrive, na Dropbox, no iCloud Drive ou no Google Drive, disponibilize-o offline.

## O M³ não abre depois de uma atualização {#update}

Provavelmente, a atualização ficou a meio, por exemplo porque o computador foi desligado. As suas definições continuam lá.

1. [Descarregue o M³](/download) novamente.
2. Execute o instalador. Isto repara o M³ e mantém as suas definições.

**Não desinstale primeiro o M³**: isso elimina as definições.

Se o computador não tiver acesso à Internet, normalmente o instalador ainda lá está. No Windows, prima **Windows+R**, introduza `%LOCALAPPDATA%\meeting-media-manager-updater\pending` e execute o instalador que está na pasta que se abre.

## Um antivírus bloqueia o M³ {#antivirus}

Por vezes, um antivírus remove os ficheiros de que o M³ precisa para controlar o Zoom ou interrompe a atualização. Autorize o M³ no antivírus e depois instale-o novamente por cima da versão que tem.

## O M³ está lento {#slow}

1. Feche os programas de que não precisa, sobretudo o navegador.
2. Deixe os downloads terminarem antes da reunião: abra o M³ mais cedo.
3. Escolha um valor mais baixo em [`app:maxRes`](/settings-guide#maximum-resolution).
4. Verifique se o disco não está cheio. Nas definições, `app:remove-unused-cache` liberta algum espaço.
5. Desative a opção [`app:enableMediaPreview`](/settings-guide#enable-media-preview).

## Esqueceu-se do PIN das definições {#pin}

Só deve fazer isto quem tem autorização para alterar as definições do M³.

1. Introduza um PIN errado três vezes e depois escolha `app:settings-pin-forgot`. O M³ mostra uma pasta deste computador. Deixe essa janela aberta.
2. Vá a essa pasta e abra o ficheiro `M3 settings PIN reset code.txt`.
3. Introduza no M³ o código que lá está.

O M³ remove o PIN e elimina o ficheiro. Pode definir um novo PIN em `app:advanced`.

## Outro problema {#report}

1. Clique no logótipo do M³, no canto superior esquerdo, e depois em `app:debug-package`. O pacote mostra aos programadores o que o M³ estava a fazer, sem nada que o identifique a si ou à sua congregação. Pode vê-lo antes de o enviar. Depois, o M³ dá-lhe um código curto.
2. Clique em `app:debug-package-report-on-github`. Descreva o que aconteceu e o que esperava.

Também pode [ler o que outros já perguntaram](https://github.com/sircharlo/meeting-media-manager/discussions).
