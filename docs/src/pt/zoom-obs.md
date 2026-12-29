# Zoom e OBS Studio {#zoom-obs}

O M³ pode mostrar a mídia para quem assiste pelo Zoom ao mesmo tempo que na TV. O modo de fazer isso depende do que o seu salão usa.

## De qual deles você precisa? {#which}

- **Só o Zoom, no Windows**: use o [Gerenciador de Reuniões do Zoom](#zoom-manager). Ele compartilha a imagem e o som, e cuida do Zoom antes, durante e depois da reunião.
- **Só o Zoom, no Mac**: use o [Gerenciador de Reuniões do Zoom](#zoom-manager) para compartilhar a mídia e cuidar do Zoom antes, durante e depois da reunião, ou o [atalho de compartilhamento](#zoom-shortcut).
- **Só o Zoom, no Linux**: use o [atalho de compartilhamento](#zoom-shortcut).
- **O OBS Studio envia o vídeo do salão para o Zoom**: [conecte o M³ ao OBS Studio](#obs). Ele muda as cenas para você, mas não transmite o som.
- **OBS Studio, mas os vídeos ficam travando ou sem som no Zoom**: use os dois. [O OBS Studio mostra as imagens e o Zoom compartilha os vídeos](#both).

Se não houver ninguém no Salão do Reino, talvez você não precise de nada disso: veja [Quando todos estão no Zoom](/everyone-on-zoom).

## Gerenciador de Reuniões do Zoom {#zoom-manager}

No Windows e no macOS, o M³ pode usar os botões do Zoom para você: abrir a reunião, ligar o microfone e a câmera, desativar o áudio de todos quando a reunião começa, permitir depois que voltem a ativar o áudio, compartilhar a mídia e avisar você sobre as mãos levantadas. Só é possível organizar as janelas no Windows. Na primeira vez que o Zoom compartilha som em um Mac, ele pode pedir a senha de administrador do Mac para instalar o dispositivo de áudio dele. É um recurso novo, ainda em fase beta.

1. Abra a reunião da sua congregação no Zoom, como anfitrião.
2. Nas configurações, em `app:integrations`, ative a opção [`app:zoomMeetingManagerEnable`](/settings-guide#zoom-meeting-manager-enable).
3. Siga o assistente. Ele testa tudo com você e depois pergunta o que o M³ deve fazer.

Antes de cada reunião, o M³ pode verificar se tudo ainda funciona. Se algo não funcionar, ele diz o que é e deixa o Zoom por sua conta. Enquanto o M³ estiver usando os botões do Zoom, não mexa no mouse: são só alguns segundos.

Depois que o Zoom for atualizado ou mudar de idioma, o M³ pode pedir que você siga o assistente de novo.

## Compartilhar com um atalho {#zoom-shortcut}

Em qualquer sistema, o M³ pode acionar o atalho do Zoom que inicia e para o compartilhamento:

1. Nas configurações do Zoom, em **Atalhos de teclado**, encontre o atalho que inicia e para o compartilhamento de tela. Ative a opção **Atalho global** para ele.
2. Nas configurações do M³, em `app:integrations`, ative a opção [`app:zoomEnable`](/settings-guide#enable-zoom) e informe o mesmo atalho.
3. Reproduza um vídeo. Na primeira vez, o Zoom pergunta o que compartilhar: escolha a tela ou a janela que mostra a mídia e ative **Compartilhar som**.

No Mac, o macOS também precisa permitir que o M³ pressione teclas em outros programas. Se nada acontecer no Zoom, abra os **Ajustes do Sistema** e depois **Privacidade e Segurança**:

- **macOS 27.3 e posteriores**: abra **System & App Protection Override**, clique em **+**, adicione o Meeting Media Manager, clique em **Choose Apps** e escolha o Zoom.
- **macOS 27.0 a 27.2**: abra **Device Control and Data Access** e ative o Meeting Media Manager.
- **macOS 26 e anteriores**: abra **Acessibilidade** e ative o Meeting Media Manager.

Depois, feche o M³ e abra-o de novo.

Durante a reunião, deixe que o M³ pare o compartilhamento. Se você mesmo parar pelo Zoom, o M³ não fica sabendo, e o próximo item faz o contrário do que você espera.

## OBS Studio {#obs}

1. No OBS Studio, abra **Ferramentas** e depois **Configurações do Servidor de WebSocket**. Ative o servidor e copie a porta e a senha dele. Não é preciso instalar nada: ele faz parte do OBS Studio desde a versão 28.
2. No OBS Studio, tenha pelo menos duas cenas: uma que mostra o palco e outra que captura a janela de mídia do M³.
3. Nas configurações do M³, em `app:integrations`, ative a opção [`app:obsEnable`](/settings-guide#enable-obs). Informe a porta e a senha.
4. Escolha as cenas. O M³ passa para a cena de mídia quando algo é reproduzido e depois volta para o palco.

Para mostrar uma imagem primeiro no salão, e no Zoom só quando você decidir, ative a opção [`app:obsPostponeImages`](/settings-guide#obs-advanced-options).

## O som dos vídeos {#sound}

- **Quando o Zoom compartilha a mídia**, ele também compartilha o som, desde que **Compartilhar som** esteja ativado na janela de compartilhamento do Zoom.
- **Quando o OBS Studio mostra a mídia**, o Zoom recebe a imagem sem som, como de qualquer câmera. O som precisa entrar pelo microfone do Zoom: em geral, é a mesa de som do salão que o envia para lá.

Se a música chega ruim ou cortada para quem está no Zoom, é porque o Zoom a trata como ruído. Nas configurações do Zoom, em **Áudio**, escolha **Som original para músicos**. O Zoom se lembra dessa escolha.

Se o som chegar duplicado ou com eco, ative a opção [`app:zoomMeetingManagerMuteHostMicDuringMedia`](/settings-guide#zoom-meeting-manager-mute-host-mic-during-media) ou desative o microfone do salão no Zoom durante os vídeos.

## Os dois juntos {#both}

Com o M³ conectado ao OBS Studio e configurado para compartilhar no Zoom, ative a opção [`app:obsSplitMediaWithZoom`](/settings-guide#obs-split-media-with-zoom). Assim, o OBS Studio mostra as imagens, e o Zoom compartilha os vídeos com o som.

## Quando alguém no Zoom tem uma parte {#remote-part}

A janela do Zoom fica esperando na TV, atrás da janela de mídia. Quando a janela de mídia é ocultada, ela aparece.

1. Antes da reunião, o M³ pergunta se alguém vai apresentar uma parte pelo Zoom. Responda que sim e escolha as partes.
2. O M³ coloca a janela do Zoom em tela cheia na TV.
3. Quando a parte começar, clique em `app:zoom-on-tv-show` ao lado do título dela na lista de mídias. No discurso público ou no Estudo de A Sentinela, o botão fica ao lado do título da seção. A TV mostra o Zoom, e uma barra laranja na parte de baixo da janela do M³ indica isso.
4. Quando ela terminar, clique em `app:show-media-display`, ao lado do título ou na barra.

Se você reproduzir uma imagem ou um vídeo da parte, a TV mostra essa mídia e depois volta para o Zoom. Se você reproduzir um cântico ou uma mídia de outra parte, a parte pelo Zoom é considerada encerrada.

[Experimente no navegador](/zoom-display-setup-demo) para ver como funciona.

Depois que o Zoom é configurado no M³, todas as partes têm esse botão, mesmo sem mídias. Assim, você também pode usá-lo para uma parte que não escolheu. Se ninguém apresenta partes pelo Zoom na sua congregação, desative `app:zoomDisplaySetupHelp`: assim, os botões só aparecem nos dias em que você escolheu partes. Para escolher as partes de qualquer dia, escolha `app:extra-media` e depois `app:zoom-parts`.

Se você descobrir na última hora que um orador vai participar pelo Zoom e a janela do Zoom ainda não estiver na TV, escolha `app:extra-media` e depois `app:zoom-display-setup-run-again`.

Isso funciona melhor com duas janelas do Zoom. Nas configurações do Zoom, defina **Meeting window view** como **Dual window**.

## Mãos levantadas {#raised-hands}

Com o Gerenciador de Reuniões do Zoom, o M³ pode avisar quem levantou a mão, permitir que você ative o áudio da pessoa com um clique e, depois, desativar o áudio e abaixar a mão dela. Ative a opção [`app:zoomMeetingManagerHandAlert`](/settings-guide#zoom-meeting-manager-hand-alert). Os nomes também podem aparecer no [temporizador e no tablet](/timer) do palco.

O M³ lê as mãos levantadas na lista de participantes do Zoom, por isso mantenha a janela do Zoom e essa lista abertas. A janela pode ficar atrás do M³. Se você minimizar o Zoom ou fechar a lista, o M³ os deixa assim e avisa que não consegue ver as mãos levantadas.
