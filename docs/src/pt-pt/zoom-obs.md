# Zoom e OBS Studio {#zoom-obs}

O M³ pode mostrar a multimédia a quem assiste pelo Zoom ao mesmo tempo que a mostra na televisão. A forma de o fazer depende do que o seu salão utiliza.

## De qual precisa? {#which}

- **Só o Zoom, no Windows**: utilize o [Gestor de Reuniões do Zoom](#zoom-manager). Partilha a imagem e o som, e trata do Zoom antes, durante e depois da reunião.
- **Só o Zoom, num Mac**: utilize o [Gestor de Reuniões do Zoom](#zoom-manager) para partilhar a multimédia e tratar do Zoom antes, durante e depois da reunião, ou o [atalho de partilha](#zoom-shortcut).
- **Só o Zoom, no Linux**: utilize o [atalho de partilha](#zoom-shortcut).
- **O OBS Studio envia o vídeo do salão para o Zoom**: [ligue o M³ ao OBS Studio](#obs). O M³ muda as cenas por si, mas não transmite o som.
- **OBS Studio, mas os vídeos não são fluidos ou não têm som no Zoom**: utilize os dois. [O OBS Studio mostra as imagens e o Zoom partilha os vídeos](#both).

Se não houver ninguém no Salão do Reino, talvez não precise de nada disto: veja [Quando todos estão no Zoom](/everyone-on-zoom).

## Gestor de Reuniões do Zoom {#zoom-manager}

No Windows e no macOS, o M³ pode usar os botões do Zoom por si: abrir a reunião, ligar o microfone e a câmara, silenciar todos quando a reunião começa, permitir depois que voltem a ligar o som, partilhar a multimédia e avisá-lo das mãos levantadas. Só é possível organizar as janelas no Windows. Na primeira vez que o Zoom partilha som num Mac, pode pedir a palavra-passe de administrador do Mac, para instalar o seu dispositivo de áudio. É uma funcionalidade nova, ainda em versão beta.

1. Abra a reunião da sua congregação no Zoom, como anfitrião.
2. Nas definições, em `app:integrations`, ative a opção [`app:zoomMeetingManagerEnable`](/settings-guide#zoom-meeting-manager-enable).
3. Siga o assistente. O assistente experimenta tudo consigo e depois pergunta o que o M³ deve fazer.

Antes de cada reunião, o M³ pode verificar se tudo continua a funcionar. Se algo não funcionar, diz-lhe o que é e deixa o Zoom ao seu cuidado. Enquanto o M³ estiver a usar os botões do Zoom, não mexa no rato: são só alguns segundos.

Depois de o Zoom ser atualizado ou de a língua do Zoom ser alterada, o M³ pode pedir-lhe que volte a seguir o assistente.

## Partilhar com um atalho {#zoom-shortcut}

Em qualquer sistema, o M³ pode acionar o atalho do Zoom para iniciar e parar a partilha:

1. Nas definições do Zoom, em **Keyboard shortcuts**, procure o atalho que inicia e para a partilha de ecrã. Ative a opção **Global shortcut** para esse atalho.
2. Nas definições do M³, em `app:integrations`, ative a opção [`app:zoomEnable`](/settings-guide#enable-zoom) e introduza o mesmo atalho.
3. Reproduza um vídeo. Da primeira vez, o Zoom pergunta o que partilhar: escolha o ecrã ou a janela que mostra a multimédia e ative **Share sound**.

Num Mac, o macOS também tem de permitir que o M³ prima teclas noutros programas. Se não acontecer nada no Zoom, abra as **Definições do Sistema** e depois **Privacidade e segurança**:

- **macOS 27.3 e posteriores**: abra **System & App Protection Override**, clique em **+**, adicione o Meeting Media Manager, clique em **Choose Apps** e escolha o Zoom.
- **macOS 27.0 a 27.2**: abra **Device Control and Data Access** e ative o Meeting Media Manager.
- **macOS 26 e anteriores**: abra **Acessibilidade** e ative o Meeting Media Manager.

Depois, encerre o M³ e abra-o novamente.

Durante a reunião, deixe que seja o M³ a parar a partilha. Se a parar no próprio Zoom, o M³ não sabe, e o item seguinte faz o contrário do que espera.

## OBS Studio {#obs}

1. No OBS Studio, abra **Tools** e depois **WebSocket Server Settings**. Ative o servidor e copie a porta e a palavra-passe. Não há nada para instalar: faz parte do OBS Studio desde a versão 28.
2. No OBS Studio, tenha pelo menos duas cenas: uma que mostre o palco e outra que capture a janela de multimédia do M³.
3. Nas definições do M³, em `app:integrations`, ative a opção [`app:obsEnable`](/settings-guide#enable-obs). Introduza a porta e a palavra-passe.
4. Escolha as cenas. O M³ passa para a cena de multimédia quando algo é reproduzido e depois volta ao palco.

Para mostrar uma imagem primeiro no salão, e no Zoom só quando decidir, ative a opção [`app:obsPostponeImages`](/settings-guide#obs-advanced-options).

## O som dos vídeos {#sound}

- **Quando o Zoom partilha a multimédia**, partilha também o som, desde que **Share sound** esteja ativado na janela de partilha do Zoom.
- **Quando o OBS Studio mostra a multimédia**, o Zoom recebe uma imagem sem som, como a de qualquer câmara. O som tem de entrar pelo microfone do Zoom: normalmente, é a mesa de som do salão que o envia para lá.

Se quem está no Zoom ouve a música mal ou aos cortes, é porque o Zoom a trata como ruído. Nas definições do Zoom, em **Audio**, escolha **Original sound for musicians**. O Zoom memoriza esta escolha.

Se ouvirem o som a dobrar ou com eco, ative a opção [`app:zoomMeetingManagerMuteHostMicDuringMedia`](/settings-guide#zoom-meeting-manager-mute-host-mic-during-media) ou silencie o microfone do salão no Zoom durante os vídeos.

## Os dois em conjunto {#both}

Com o M³ ligado ao OBS Studio e configurado para partilhar no Zoom, ative a opção [`app:obsSplitMediaWithZoom`](/settings-guide#obs-split-media-with-zoom). Assim, o OBS Studio mostra as imagens e o Zoom partilha os vídeos com o respetivo som.

## Quando alguém no Zoom tem uma parte {#remote-part}

A janela do Zoom fica à espera na televisão, por trás da janela de multimédia. Ao ocultar a janela de multimédia, a do Zoom fica visível.

1. Antes da reunião, o M³ pergunta se alguém vai apresentar uma parte a partir do Zoom. Responda que sim e escolha as partes.
2. O M³ põe a janela do Zoom em ecrã inteiro na televisão.
3. Quando a parte começar, clique em `app:zoom-on-tv-show` ao lado do respetivo título na lista de multimédia. No discurso público ou no Estudo de A Sentinela, o botão fica ao lado do título da secção. A televisão mostra o Zoom, e uma barra laranja ao fundo da janela do M³ indica-o.
4. Quando terminar, clique em `app:show-media-display`, ao lado do título ou na barra.

Se reproduzir uma imagem ou um vídeo da parte, a televisão mostra-o e depois volta ao Zoom. Se reproduzir um cântico ou multimédia de outra parte, a parte a partir do Zoom é dada como terminada.

[Experimente no navegador](/zoom-display-setup-demo) para ver como funciona.

Depois de configurar o Zoom no M³, todas as partes têm este botão, mesmo sem multimédia, por isso também o pode usar para uma parte que não escolheu. Se ninguém apresenta partes a partir do Zoom na sua congregação, desative `app:zoomDisplaySetupHelp`: assim, os botões só aparecem nos dias em que escolheu partes. Para escolher as partes de qualquer dia, escolha `app:extra-media` e depois `app:zoom-parts`.

Se souber à última hora que um orador vai estar no Zoom e a janela do Zoom ainda não estiver na televisão, escolha `app:extra-media` e depois `app:zoom-display-setup-run-again`.

Isto funciona melhor com duas janelas do Zoom. Nas definições do Zoom, defina **Meeting window view** como **Dual window**.

## Mãos levantadas {#raised-hands}

Com o Gestor de Reuniões do Zoom, o M³ pode indicar-lhe quem levanta a mão, permitir que ligue o som dessa pessoa com um clique e, depois, silenciá-la e baixar-lhe a mão. Ative a opção [`app:zoomMeetingManagerHandAlert`](/settings-guide#zoom-meeting-manager-hand-alert). Os nomes também podem aparecer no [temporizador e no tablet](/timer) do palco.

O M³ lê as mãos levantadas na lista de participantes do Zoom, por isso mantenha a janela do Zoom e essa lista abertas. A janela pode ficar atrás do M³. Se minimizar o Zoom ou fechar a lista, o M³ deixa-os assim e avisa-o de que não consegue ver as mãos levantadas.
