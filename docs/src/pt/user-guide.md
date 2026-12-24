# Manual do usuário {#user-guide}

Este guia completo do usuário irá ajudá-lo a dominar todos os recursos do M³, desde a configuração básica até técnicas avançadas de apresentação de mídia.

## Primeiros passos {#getting-started}

### Baixar e instalar {#download-and-install}

Obtenha a versão mais recente na [página de Download](download). Ela recomenda a melhor versão para o seu dispositivo e mostra a versão mais recente.

### Primeira inicialização {#first-launch}

Ao abrir o M³ pela primeira vez, um assistente de configuração inicial vai guiar você pelas configurações essenciais para a sua congregação:

1. **Escolha o idioma da sua interface** - Determina em que idioma os menus e botões do M³ serão exibidos
2. **Selecione o tipo de perfil** - Escolha "Regular" para uso normal de congregação ou "Outro" para eventos especiais
3. **Configure as informações da congregação** - Digite os dados da sua congregação ou use o recurso de pesquisa automática
4. **Defina a programação das reuniões** - Configure os horários das reuniões do meio de semana e do fim de semana
5. **Recursos opcionais** - Configure a integração com o OBS, os cânticos de fundo e outros recursos avançados

:::tip Dica

Reserve um tempo para essa configuração - mas você sempre poderá alterar essas configurações mais tarde no menu Configurações.

:::

### Visão geral da interface principal {#main-interface}

A interface principal do M³ é formada por várias áreas importantes:

- **Gaveta de navegação** - Acesse diferentes seções e configurações
- **Visualização do calendário** - Navegue pela mídia por data
- **Lista de mídias** - Veja e gerencie a mídia das datas selecionadas
- **Barra de ferramentas** - Acesso rápido às funções mais usadas
- **Barra de status** - Mostra o progresso dos downloads e o status dos cânticos de fundo e da conexão com o OBS Studio

## Gerenciamento de mídia {#user-guide-media-management}

### Entendendo a visualização do calendário {#calendar-view}

Clique na data na parte superior da janela para abrir o calendário. Ele mostra todas as semanas para as quais o M³ prepara mídia, começando pela semana atual:

- **Semanas** - Cada linha é uma semana de segunda-feira a domingo, chamada "Esta semana", "Próxima semana", "Daqui a 2 semanas" e assim por diante, com as suas datas
- **Dias de reunião** - Os dias de reunião ficam coloridos de acordo com o status: verde quando a mídia está pronta, laranja quando ainda não está pronta e vermelho se não foi possível buscá-la. Os dias com mídia que você mesmo adicionou ficam roxos. Uma legenda abaixo do calendário explica as cores
- **Semanas especiais** - Durante a visita do superintendente de circuito e a semana da Celebração, os dias de reunião dessa semana ficam com a cor da semana, e o nome dela aparece abaixo das datas. Uma etiqueta ao lado da data, na parte superior da janela, indica o que muda no dia selecionado
- **Teclado** - Use as teclas de seta para navegar entre os dias e Enter para selecionar um

### Organizando a mídia {#organizing-media}

O M³ organiza automaticamente a mídia por tipo de reunião e por seção:

- **Seções da reunião** - A mídia é agrupada pelas partes da reunião (Discurso público, Tesouros da Palavra de Deus etc.)
- **Seções personalizadas** - Você pode criar seções personalizadas para mídia adicional se não houver reunião programada nesse dia
- **Classificação manual** - Arraste os itens de mídia para a ordem que você precisa, ou redefina a ordem quando necessário
- **Desfazer** - Ative a opção **Desfazer alterações na lista de mídias** nas configurações para desfazer a ação de ocultar, excluir ou mover mídias, com o botão **Desfazer** que o M³ mostra por alguns segundos ou com Ctrl+Z (Cmd+Z no Mac)
- **Reprodução repetida** - Repita um único item de mídia ou repita cada item em uma seção até que a reprodução seja parada manualmente
- **Notas para o operador** - Com a opção **Notas nos itens de mídia** ativada nas Configurações, adicione uma nota curta a um item de mídia pelo menu dele, como a palavra que o orador vai dizer quando for a hora de mostrá-lo. A nota aparece abaixo do nome do item, apenas no M³: a assistência nunca a vê

### Mídia oculta e ausente {#hidden-and-missing-media}

A mídia pode ser ocultada da lista de mídias da reunião sem excluir os arquivos baixados automaticamente. Se alguma mídia for ocultada por engano, use **Mostrar mídia oculta** no dia selecionado, ou desfaça a ação na hora se a opção **Desfazer alterações na lista de mídias** estiver ativada.

Se o M³ informar que há mídia faltando, primeiro verifique se o item deve ficar disponível mais perto da data da reunião. Você também pode adicionar o item que falta manualmente usando o menu **Adicionar mídia** ou arrastando-o para a lista de mídias.

## Apresentação de mídia {#media-presentation}

### Abrindo o reprodutor de mídia {#opening-media-player}

Para apresentar mídia durante uma reunião:

1. Selecione a data e o item de mídia que você quer apresentar
2. Clique no botão de reprodução ou use o atalho de teclado
3. A mídia começará a ser reproduzida na janela de mídia
4. Use os controles para reproduzir, pausar ou navegar pela mídia

### Controles do reprodutor de mídia {#media-player-controls}

O reprodutor de mídia oferece controles completos:

- **Reproduzir/Pausar** - Inicia ou pausa a reprodução da mídia
- **Parar** - Interrompe a reprodução

<!-- - **Previous/Next** - Navigate between media items
- **Volume** - Adjust playback volume -->

<!-- - **Fullscreen** - Toggle fullscreen mode -->

- **Zoom/deslocamento** - Mantenha Ctrl ou Shift pressionado e use a roda do mouse, ou faça o gesto de pinça no touchpad, para aplicar zoom; depois arraste para mover a imagem (em imagens; veja [Zoom e deslocamento](#zoom-pan) para mover em linha reta)
- **Pré-visualização ao vivo** - Quando ativado, mostra uma pré-visualização da janela de mídia do público no aplicativo principal
- **Velocidade de reprodução** - Quando ativada nas configurações, ajuste a velocidade do áudio e do vídeo pelo menu de contexto do item de mídia

### Recursos avançados de apresentação {#advanced-presentation}

#### Início e término personalizados {#custom-timing}

Defina pontos de início e de término personalizados para vídeos e arquivos de áudio, para que só uma parte deles seja reproduzida na tela. Isso é feito na visualização Preparar (veja [Preparar a mídia antes de mostrá-la](#prepare-media)):

1. Clique na duração, no canto superior esquerdo da miniatura do item, ou escolha **Preparar** no menu dele
2. Defina o início e o término: arraste as alças da barra verde, digite os tempos ou vá até o quadro certo e clique em **Começar aqui** ou **Terminar aqui**
3. Feche a visualização. As alterações são aplicadas à medida que você as faz: **Desfazer alterações** restaura o que o item tinha quando a visualização foi aberta, e **Redefinir** reproduz o arquivo inteiro de novo

A duração na miniatura passa então a mostrar os pontos de início e de término.

#### Zoom e deslocamento {#zoom-pan}

Para imagens:

- **Aumentar/diminuir zoom** - Mantenha Ctrl ou Shift pressionado e use a roda do mouse, faça o gesto de pinça no touchpad ou use os controles de zoom na miniatura
- **Deslocar** - Depois de aplicar o zoom, clique e arraste a miniatura para mover a imagem (arraste o restante da linha para reordenar o item)
- **Mover em linha reta** - Para mover uma imagem com zoom exatamente na horizontal ou na vertical, ative uma destas configurações ou as duas, em Interface e atalhos:
  - [**Manter Shift pressionado para mover imagens com zoom em linha reta**](/settings-guide#enable-image-pan-axis-lock): mantenha Shift pressionado enquanto arrasta a miniatura, e a imagem só se move na direção em que você mais a está arrastando
  - [**Mostrar setas nas imagens com zoom**](/settings-guide#show-image-pan-buttons): as setas aparecem no canto superior direito da miniatura quando você passa o mouse sobre ela. Clique em uma delas para mover a imagem um pouco nessa direção, ou mantenha-a pressionada para que a imagem continue se movendo
- **Redefinir zoom** - Clique para voltar ao zoom original

#### Preparar a mídia antes de mostrá-la {#prepare-media}

Um vídeo, arquivo de áudio ou imagem pode ser preparado na janela principal antes que alguém o veja. Escolha **Preparar** no menu dele (o botão **…** ou um clique com o botão direito sobre ele) ou clique na duração na miniatura dele. A visualização que se abre é marcada como **Não está ao vivo** e tem uma moldura verde tracejada: nada nela chega à janela de mídia, e os vídeos são reproduzidos ali sem som.

Para vídeos e arquivos de áudio:

- **Barra de tempo** - Arraste-a para encontrar um momento na mídia
- **Quadro anterior/próximo** - Volte ou avance um quadro de cada vez com os botões de seta ou com as teclas **←** e **→** (mantenha **Shift** pressionado para mover um segundo). Em arquivos de áudio, o avanço ou o retrocesso é de um pouco de cada vez
- **Barra verde** - A parte que é reproduzida na tela. Arraste as alças dela para mover o início ou o término, e a mídia mostra o ponto em que elas estão. Uma alça em foco se move um quadro com **←** e **→** (um segundo com **Shift**)
- **Começar aqui / Terminar aqui** - Defina a posição atual como o ponto em que a mídia começa ou para na tela
- **Campos Início / Término** - Digite um tempo exato, como `1:05.5` (ou `65.5` segundos), e pressione **Enter**. Se o início ficar depois do término, a mídia é reproduzida até o fim do arquivo; se o término ficar antes do início, ela é reproduzida desde o começo. Um tempo impossível para a mídia volta ao valor anterior
- **Duração** - Quanto tempo a mídia é reproduzida na tela. **Redefinir** volta a reproduzir o arquivo inteiro
- **Taxa de quadros** - Até que um vídeo seja reproduzido nesta visualização por um momento, o M³ considera que ele tem 24 quadros por segundo. Reproduza-o brevemente, e os botões de quadro passam a avançar ou voltar exatamente um quadro do próprio vídeo de cada vez

As alterações são aplicadas à medida que você as faz, e a duração na miniatura acompanha. **Desfazer alterações** restaura o início, o término, o zoom e o deslocamento que o item tinha quando a visualização foi aberta. Se um arquivo estiver faltando, ainda é possível definir o início e o término dele, digitando-os ou com a barra verde.

Em imagens, aplique zoom com a roda do mouse, com o gesto de pinça no touchpad ou com os botões de zoom, e arraste a imagem para movê-la. A miniatura da imagem acompanha, assim como a janela de mídia quando a imagem é mostrada. Com as configurações para mover imagens com zoom em linha reta ativadas (veja [Zoom e deslocamento](#zoom-pan)), as setas também aparecem aqui no canto superior direito da imagem com zoom, e manter Shift pressionado enquanto arrasta faz a imagem se mover só na horizontal ou só na vertical.

**Mostrar na tela** fecha a visualização e mostra o item, assim como o botão de reprodução dele. Ele não fica disponível enquanto um vídeo ou arquivo de áudio está sendo reproduzido: pare-o primeiro. O item que está na tela no momento não pode ser preparado, já que as alterações apareceriam na hora.

#### Atalhos de teclado {#user-guide-keyboard-shortcuts}

Configure atalhos de teclado personalizados para ter acesso rápido. Observe que nenhum atalho de teclado vem definido por padrão.

**Controles de mídia integrados** (quando a janela principal está em foco e mostrando a lista de mídias):

- **Tab/Shift+Tab** - Navega entre os itens de mídia
- **Seta para cima/para baixo** - Navega entre os itens de mídia
- **Espaço** - Reproduz/pausa a mídia
- **Esc** - Interrompe a mídia

**Atalhos personalizáveis** (quando ativados nas configurações):

- **Janela de mídia** - Abre/fecha a janela de mídia
- **Mídia anterior/próxima** - Navega entre os itens de mídia
- **Pausar/Retomar** - Controla a reprodução da mídia
- **Parar mídia** - Interrompe a reprodução da mídia
- **Alternar cânticos de fundo** - Controla os cânticos de fundo

**Observação (\*):** Atalho global - disponível mesmo quando o aplicativo não está em foco

## Ferramentas de exibição {#display-tools}

### Janela de mídia {#media-display-window}

A janela de mídia é a janela voltada para o público. Ela pode ser colocada em uma tela externa ou usada em modo janela, dependendo do seu equipamento.

Use o pop-up de exibição para:

- Mostrar ou ocultar a janela de mídia
- Escolher a tela ou o tipo de janela
- Selecionar um plano de fundo personalizado temporário em vez do texto do ano
- Usar uma câmera disponível como plano de fundo. Isso é usado principalmente em congregações de língua de sinais.

Observe que os planos de fundo personalizados são temporários e não são salvos quando o M³ é fechado.

### Temporizador da reunião {#user-guide-meeting-timer}

Quando o temporizador da reunião está ativado, o M³ pode mostrar uma janela de temporizador separada para cronometrar as partes dos oradores. O temporizador pode fazer contagem progressiva ou regressiva, mostrar a hora atual, mostrar uma contagem regressiva antes das reuniões programadas e, opcionalmente, indicar o tempo excedido ou se a reunião está adiantada ou atrasada.

O temporizador é um recurso beta e só deve ser usado quando aprovado localmente.

#### Partes da reunião {#user-guide-timer-parts}

O pop-up do temporizador na barra de ações lista as partes da reunião do dia selecionado. Nas reuniões do meio de semana, escolha quantas partes de Faça Seu Melhor no Ministério e de Nossa Vida Cristã há; os minutos da seção são divididos igualmente, e depois cada parte pode ser ajustada livremente com os botões **+** e **−** ou clicando na parte. Qualquer parte pode ter qualquer número de minutos, inclusive 0 para pulá-la. Um ícone de aviso indica as seções cujas partes não somam o tempo reservado para elas, mas nunca altera nada por conta própria.

Se o número de partes ainda não tiver sido escolhido quando uma parte da reunião do meio de semana for iniciada, o M³ pergunta primeiro, uma vez para cada reunião. A parte é cronometrada a partir do momento em que foi iniciada, mesmo enquanto o M³ pergunta.

Com [**Cronometrar o conselho separadamente**](/settings-guide#timer-separate-counsel) ativado, o minuto de conselho depois da Leitura da Bíblia e de cada parte de Faça Seu Melhor no Ministério aparece abaixo dessa parte e é cronometrado separadamente, para que o presidente veja quanto ainda resta.

**Partes personalizadas** podem ser adicionadas em qualquer dia, para informativos do Corpo Governante, programas especiais ou qualquer outra coisa que não esteja na programação normal. Nos dias sem reunião, o temporizador começa com uma parte personalizada para cada seção de mídia personalizada.

A quantidade de partes, as durações alteradas, as partes personalizadas e os tempos registrados ficam guardados com cada dia; assim, eles continuam lá depois de reiniciar o M³, e os tempos de uma reunião nunca se misturam com os de outra. Os tempos registrados de um dia podem ser apagados de uma só vez com **Redefinir todos os tempos deste dia**, e um relatório de tempo da reunião em PDF pode ser exportado a qualquer momento.

#### Alerta de mão levantada {#user-guide-timer-hand-alert}

Um botão **Alerta de mão levantada** no pop-up do temporizador mostra uma mão grande na tela do temporizador para chamar a atenção do presidente, por exemplo quando alguém no Zoom levantou a mão. Com o [assistente de mãos levantadas do Gerenciador de Reuniões do Zoom](/settings-guide#zoom-meeting-manager-hand-alert), o M³ mostra o alerta automaticamente sempre que alguém levanta a mão no Zoom, com o nome da pessoa, e permite ativar o áudio dela e depois desativar o áudio e abaixar a mão, com um clique para cada ação.

#### Temporizador em um tablet {#user-guide-timer-remote}

A [visualização remota](/settings-guide#remote-view) opcional mostra em um tablet ou celular na tribuna o temporizador, a contagem regressiva para a reunião, as mãos levantadas no Zoom e, em versão beta, as imagens e os vídeos que a janela de mídia mostra, para que o orador veja o tempo restante de forma discreta, enquanto todos os controles continuam no M³. Pareie o dispositivo uma única vez lendo o código QR que o M³ mostra ou digitando o código exibido: o botão da visualização remota na barra de ações abre o pop-up dela, e o M³ o abre sozinho antes das reuniões até que um dispositivo pareado se conecte. Seu layout de foco mostra o tempo em um anel de progresso, com os nomes dos participantes do Zoom que levantaram a mão listados ao lado; uma configuração permite manter esses nomes sempre nessa lista. A página também mantém a tela do tablet ligada enquanto está aberta, para que ela não bloqueie no meio de uma parte.

#### Acesso rápido {#user-guide-timer-quick-access}

Ao passar o mouse sobre o botão do temporizador na barra de ações, aparece a parte que está sendo cronometrada, com os botões Iniciar, Pausar, Parar e Próxima parte. Uma configuração também permite fixar um painel do temporizador no lado direito da janela principal, com a lista completa de partes e os controles do temporizador, sempre à vista. Veja o [Manual de Configurações](/settings-guide#timer-quick-access).

## Cânticos de fundo {#user-guide-background-music}

### Configurando os cânticos de fundo {#background-music-setup}

Os cânticos de fundo tocam automaticamente antes das reuniões e param no momento certo:

1. **Habilitar cânticos** - Ative os cânticos de fundo nas configurações
2. **Início automático** - Os cânticos começam a tocar automaticamente quando o M³ é aberto, se for o momento apropriado
3. **Parada antes da reunião** - Os cânticos param automaticamente antes do horário de início da reunião
4. **Controle manual** - Use o botão dos cânticos de fundo na barra de status para iniciar/parar manualmente
5. **Reiniciar** - Retome os cânticos depois das reuniões com um clique

## Integração com o Zoom {#user-guide-zoom-integration}

O M³ pode se integrar ao Zoom para compartilhar a tela automaticamente:

1. **Ativar a integração** - Ative a integração com o Zoom nas configurações
2. **Configurar o atalho** - Defina o atalho de teclado de compartilhamento de tela que está configurado no Zoom. Verifique se a caixa de seleção "global" está marcada no Zoom.
3. **Controle automático** - O M³ ativa e desativa automaticamente o compartilhamento de tela no Zoom conforme necessário
4. **Intervenção manual** - Você ainda pode controlar manualmente o compartilhamento de tela pelo Zoom, se necessário

### Etapas das partes no Zoom {#zoom-part-steps}

Quem apresenta uma parte pelo Zoom aparece na TV pela janela do Zoom, atrás da janela de mídia. Para cada parte apresentada pelo Zoom, o M³ pode adicionar duas etapas à lista de mídias: **Ocultar janela de mídia**, em que você clica quando a parte começa, para a TV mostrar o Zoom, e **Mostrar janela de mídia**, em que você clica quando a parte termina. Depois que você clica na primeira, a segunda fica marcada como **Próxima**. Para ver como funciona, [experimente a configuração do Zoom](/zoom-display-setup-demo) no seu navegador.

- **Antes da reunião** - Quando o M³ perguntar se alguém vai participar pelo Zoom, responda **Sim** e depois escolha as partes. **Selecionar todas as partes habituais** e **Todas as designações de estudante** escolhem várias partes de uma vez, e **Adicionar outra parte** adiciona uma parte personalizada, como uma entrevista. Antes da reunião do fim de semana, o discurso público já vem escolhido. As partes são numeradas como na apostila: de 1 a 3 para as partes de **Tesouros da Palavra de Deus** e a partir de 4 para as designações de estudante. As partes de **Nossa Vida Cristã** e o **Estudo bíblico de congregação** são numerados quando o número de partes da semana é definido no temporizador da reunião.
- **Quais mídias pertencem a uma parte** - Na reunião do meio de semana, uma seção tem várias partes, por isso o M³ pergunta quais mídias da seção pertencem a cada parte escolhida e coloca as etapas da parte em volta delas. Escolha **Nenhuma destas** para colocar as etapas no fim das mídias da seção. O M³ não pergunta isso para o discurso público, o Estudo de A Sentinela ou os discursos do superintendente de circuito, que têm sua própria seção, nem para o Estudo bíblico de congregação, cujas mídias ele já conhece.
- **Onde elas ficam** - As etapas do discurso público ficam depois do cântico inicial, em volta das mídias do discurso. Arraste uma etapa, ou use as setas dela, para movê-la para qualquer lugar: a etapa **Mostrar janela de mídia** de uma parte sempre fica depois da etapa **Ocultar janela de mídia** da mesma parte.
- **Refazer a configuração** - Para refazer a configuração para a reunião de hoje, por exemplo, quando o orador acaba participando pelo Zoom, escolha **Adicionar mídia** › **Configurar o Zoom para participantes remotos**, ou **Mais opções** › **Configurar o Zoom para participantes remotos** na janela do Gerenciador de Reuniões do Zoom. Ela começa pelas partes.
- **Qualquer dia** - Para mudar as partes da reunião do dia selecionado, escolha **Adicionar mídia** › **Etapas das partes no Zoom**. Desmarcar uma parte remove as duas etapas dela; uma parte marcada recebe as etapas no fim da seção dela. A lixeira de uma etapa também remove as duas etapas da parte.

## Integração com o OBS Studio {#user-guide-obs-integration}

### Configurando a integração com o OBS {#user-guide-obs-setup}

Para usar o M³ com o OBS Studio em reuniões híbridas:

1. **Instale o OBS Studio** - Baixe e instale o OBS Studio
2. **Ative o WebSocket** - Instale o plugin WebSocket no OBS
3. **Configure o M³** - Insira a porta e a senha do OBS nas configurações do M³
4. **Configure as cenas** - Crie cenas para a câmera, a mídia e outros conteúdos
5. **Teste** - Verifique se a reprodução funciona corretamente

### Gerenciamento de cenas do OBS {#obs-scene-management}

O M³ troca automaticamente as cenas do OBS durante as apresentações:

- **Cena da câmera** - Mostra a visão da câmera/tribuna
- **Cena de mídia** - Exibe o conteúdo de mídia
- **Cena de imagem** - Mostra imagens (o compartilhamento pode ser adiado, se essa opção estiver ativada)
- **Troca automática** - As cenas mudam de acordo com o tipo de mídia e as configurações
- **Controles de gravação** - Se ativados, o M³ pode iniciar e parar a gravação do OBS pelo pop-up do OBS

### Recursos avançados do OBS {#advanced-obs}

#### Não compartilhar imagens automaticamente {#user-guide-postpone-images}

Ative esta opção para adiar o compartilhamento de imagens no OBS até que você o acione manualmente:

1. Ative "Não compartilhar imagens automaticamente" nas configurações do OBS
2. As imagens só serão compartilhadas quando você clicar no botão **Mostrar imagem para os participantes do Zoom** na imagem que estiver sendo exibida. Isso é útil para mostrar as imagens primeiro ao público presente.

#### Comportamento da troca de cenas {#user-guide-scene-switching}

Configure como o M³ lida com as mudanças de cena:

- **Trocar após a mídia** - Volta automaticamente para a cena anterior
- **Lembrar a cena anterior** - Restaura a cena que estava ativa antes da mídia

### Configuração de áudio para reuniões híbridas {#audio-configuration}

Ao usar o M³ com o OBS Studio em reuniões híbridas (presencial + Zoom), você precisa configurar o áudio para garantir que os participantes da reunião consigam ouvir a mídia:

#### Configurações de áudio do Zoom {#zoom-audio-settings}

**Antes de cada reunião, você precisa ativar o Som original no Zoom:**

1. **Abra o Zoom** e vá em Configurações
2. **Navegue até Áudio** → **Avançado**
3. **Ative "Mostrar opção na reunião para 'Ativar som original'"**
4. **Marque "Desativar cancelamento de eco"** (primeira caixa de seleção)
5. **Marque "Desativar supressão de ruído"** (segunda caixa de seleção)
6. **Desmarque "Desativar modo de música de alta fidelidade"** (terceira caixa de seleção)
7. **Antes de começar cada reunião**, clique no botão "Som original" nos controles da reunião

**Alternativa: Compartilhar som do computador**
Se o Som original não funcionar bem na sua configuração:

1. **Antes de reproduzir mídia**, vá até a guia **Avançado** nas opções de compartilhamento de tela do Zoom
2. **Marque "Compartilhar som do computador"**
3. **Observação**: Esta opção precisa ser ativada toda vez que você iniciar uma nova sessão do Zoom

**Melhor alternativa**: Considere usar a integração do M³ com o Zoom em vez do OBS Studio, pois ela usa o compartilhamento de tela nativo do Zoom, que lida com o áudio de forma mais simples e não exige uma configuração de áudio complexa.

#### Por que a configuração de áudio é necessária {#why-audio-config}

O M³ reproduz a mídia com som no seu computador, mas esse áudio **não é transmitido automaticamente** pelo fluxo de vídeo para o OBS Studio. É o mesmo comportamento que você teria com qualquer outro reprodutor de mídia.

**O problema de áudio não tem relação com o M³** - é uma limitação do modo como a transmissão de vídeo do OBS Studio funciona com o Zoom. O fluxo de vídeo funciona como uma câmera virtual sem som, assim como uma webcam, por isso você precisa configurar explicitamente o Zoom para capturar o áudio do computador. Isso pressupõe que seu computador tenha duas placas de som; se não for o caso, provavelmente você não conseguirá usar a integração com o OBS Studio.

**Solução alternativa**: Considere usar a integração com o Zoom, pois ela usa o compartilhamento de tela e de áudio nativo do Zoom, que lida com o áudio de forma mais simples.

#### Solução de problemas de áudio {#audio-troubleshooting}

**Problemas comuns:**

- **Sem áudio no Zoom**: Verifique se o Som original está ativado e configurado corretamente
- **Baixa qualidade de áudio**: Verifique se as três caixas de seleção do Som original estão configuradas corretamente
- **O áudio não funciona depois de reiniciar o Zoom**: As configurações do Som original precisam ser reativadas a cada nova sessão do Zoom

**Boas práticas:**

- Teste a configuração de áudio e o compartilhamento antes das reuniões
- Crie uma lista de verificação para a configuração de áudio
- Considere usar "Compartilhar som do computador" como opção de reserva
- **Considere usar a integração com o Zoom em vez do OBS Studio** para lidar com o áudio de forma mais simples
- Garanta que todos os operadores de áudio e vídeo conheçam essas configurações

## Importação e gerenciamento de mídia {#media-import}

### Importando mídia personalizada {#importing-custom-media}

Adicione seus próprios arquivos de mídia ao M³:

1. **Importação de arquivos** - Use o botão de importação para adicionar vídeos, imagens ou arquivos de áudio
2. **Arrastar e soltar** - Arraste os arquivos diretamente para o M³
3. **Pasta compartilhada** - Adicione mídia automaticamente de uma pasta sincronizada pelo Dropbox, OneDrive, iCloud Drive ou Google Drive
4. **Arquivos JWPUB e listas de reprodução** - Importe publicações e listas de reprodução
5. **Mídia dos discursos públicos (S-34 / S-34mp)** - Importe a mídia dos discursos públicos usando os arquivos JWPUB S‑34 ou S‑34mp
6. **Vídeos do site oficial** - Procure por vídeos e adicione-os à data selecionada
7. **Mídia da Bíblia de estudo e da Bíblia em língua de sinais** - Adicione imagens, vídeos, mapas, referências históricas ou vídeos da Bíblia em língua de sinais para as passagens selecionadas

### Gerenciando a mídia importada {#managing-imported-media}

- **Organizar por data** - Atribua a mídia importada a datas específicas
- **Seções personalizadas** - Crie seções personalizadas para organizar a mídia
- **Editar propriedades** - Altere títulos, descrições e tempos
- **Remover mídia** - Exclua os itens de mídia indesejados

### Importação da Bíblia em áudio {#audio-bible-import}

Importe gravações em áudio de versículos da Bíblia:

1. Clique no botão "Gravações de áudio da Bíblia"
2. Selecione o livro e o capítulo da Bíblia
3. Escolher versículos específicos ou faixas de versículos
4. Baixe os arquivos de áudio
5. Use-os

### Importação e exportação das configurações do perfil {#profile-settings-import-export}

As configurações de cada perfil podem ser exportadas para um arquivo JSON nas Configurações. Importar um arquivo de configurações de perfil substitui as configurações do perfil atual, o que é útil ao mover uma configuração para outro computador ou restaurar uma configuração conhecida.

## Pasta compartilhada e exportação {#user-guide-folder-monitoring}

### Configurando uma pasta compartilhada {#folder-monitoring-setup}

Adicione mídia de uma pasta sincronizada por um aplicativo de armazenamento em nuvem, como Dropbox, OneDrive, iCloud Drive ou Google Drive:

1. **Ative o recurso** - Responda "Sim" quando o assistente de configuração inicial perguntar sobre aplicativos de armazenamento em nuvem, ou vá em **Configurações** > **Integrações** > **Pasta compartilhada** e ative **Adicionar mídia de uma pasta compartilhada**
2. **Escolha a pasta** - Selecione uma pasta dentro do aplicativo de armazenamento em nuvem, de preferência uma nova, usada só para isso
3. **Pastas com data** - O M³ cria dentro dela uma pasta para cada reunião futura, com a data da reunião no formato ano-mês-dia, seguida do dia da semana (por exemplo, `2026-03-25 Quarta-feira`)
4. **Adicione arquivos** - Coloque fotos, vídeos, arquivos de áudio ou listas de reprodução do JW Library na pasta de uma reunião, e eles serão adicionados automaticamente à lista de mídias dessa reunião. Para outro dia, crie uma pasta com o nome no mesmo formato
5. **Pastas antigas** - Quando uma semana termina, o M³ exclui as pastas dessa semana e os arquivos dentro delas, para todos que usam a pasta compartilhada. Desative **Excluir pastas de reuniões passadas** para mantê-las

### Exportação de mídia {#user-guide-media-export}

Exporte automaticamente a mídia para pastas organizadas:

1. **Habilitar a exportação automática** - Ative a exportação de mídia nas configurações
2. **Selecionar a pasta de exportação** - Escolha onde salvar os arquivos exportados
3. **Organização automática** - Os arquivos são organizados por data e por seção
4. **Opções de formato** - Converta os arquivos para MP4 para ter mais compatibilidade

## Apresentação de site {#website-presentation}

### Apresentando o site oficial {#presenting-the-website}

Compartilhe o site oficial em telas externas:

1. **Abrir o modo de site** - Clique no botão de apresentação de site
2. **Tela externa** - O site é aberto em uma nova janela
3. **Navegação** - Use os controles do navegador para navegar

### Controles do site {#website-controls}

- **Abrir site** - Abre uma janela separada com o site
- **Iniciar espelhamento** - Mostra a janela do site na janela de mídia para o público
- **Parar espelhamento** - Para de mostrar o site e volta ao texto do ano ou ao plano de fundo da janela de mídia
- **Navegação** - Controles de navegação padrão do navegador
- **Atualizar** - Recarrega a página atual
- **Fechar** - Sai do modo de apresentação de site
- **Retorno automático** - Se desejar, volta automaticamente à lista de mídias ao parar o espelhamento do site

## Gravações de reuniões {#meeting-recordings}

O M³ pode ajudar a controlar a gravação da reunião, mas não tem um gravador integrado.

- **Gravação do OBS** - Se os controles de gravação do OBS estiverem ativados, use o pop-up do OBS para iniciar e parar a gravação do OBS
- **Aplicativo de gravação externo** - Configure atalhos de teclado para um aplicativo de gravação separado e use o pop-up de gravações de reuniões para enviar esses atalhos
- **Pasta de gravações** - Configure uma pasta de gravações para mostrar um botão de acesso rápido que abre a pasta onde as gravações são salvas

## Recursos avançados {#user-guide-advanced-features}

### Várias congregações {#user-guide-multiple-congregations}

Gerencie várias congregações ou grupos:

1. **Criar perfis** - Configure perfis separados para congregações diferentes
2. **Alternar perfis** - Use o seletor de congregação para alternar entre os perfis
3. **Configurações separadas** - Cada perfil tem suas próprias configurações e mídias
4. **Recursos compartilhados** - Os arquivos de mídia são compartilhados entre os perfis sempre que possível

### Atalhos de teclado {#keyboard-shortcuts-guide}

Configure atalhos de teclado personalizados para trabalhar com mais eficiência:

1. **Ativar os atalhos** - Ative os atalhos de teclado nas configurações
2. **Configurar os atalhos** - Defina atalhos para as ações mais comuns
3. **Praticar** - Aprenda seus atalhos para trabalhar mais rápido
4. **Personalizar** - Ajuste os atalhos de acordo com suas preferências

## Solução de problemas {#troubleshooting-guide}

### Problemas comuns {#common-issues}

#### A mídia não é baixada {#user-guide-media-not-downloading}

- Verifique as configurações da programação das reuniões
- Verifique a conexão com a internet
- Verifique se a mídia está disponível no idioma selecionado

#### A integração com o OBS não funciona {#user-guide-obs-not-working}

- Verifique se o plugin WebSocket do OBS está instalado
- Verifique as configurações de porta e senha
- Certifique-se de que o OBS está aberto

#### Problemas de áudio no Zoom/OBS {#audio-issues}

- **Sem áudio no Zoom**: Ative o Som original nas configurações do Zoom e antes de cada reunião
- **Baixa qualidade de áudio**: Verifique as três caixas de seleção do Som original (as duas primeiras marcadas, a terceira desmarcada)
- **O áudio não funciona depois de reiniciar**: O Som original precisa ser reativado a cada nova sessão do Zoom
- **Solução alternativa**: Use a opção "Compartilhar som do computador" no compartilhamento de tela do Zoom

#### Problemas de desempenho {#user-guide-performance-issues}

- Armazenamento local para cânticos em vídeo
- Reduza a resolução máxima
- Limpe os arquivos antigos do armazenamento local
- Verifique o espaço disponível em disco
- Se o aplicativo mostrar falhas gráficas ou travar, escolha outro modo em [**Aceleração gráfica**](/settings-guide#disable-hardware-acceleration) e reinicie o M³

#### Problemas de idioma {#user-guide-language-issues}

- Verifique a configuração do idioma da mídia
- Verifique se o idioma está disponível no JW.org
- Tente um idioma secundário de mídia
- Verifique a configuração do idioma da interface

#### PIN das configurações esquecido {#user-guide-forgotten-settings-pin}

Apenas alguém autorizado a alterar as configurações do M³ deve fazer isso. Depois de três tentativas erradas, o M³ oferece **Esqueceu o PIN?** em todos os lugares onde pede o PIN. Para remover o PIN:

1. Selecione **Esqueceu o PIN?** e deixe aberta a janela que aparece no M³. Ela mostra uma pasta neste computador.
2. No gerenciador de arquivos do computador, vá até essa pasta.
3. Abra o arquivo de texto chamado `M3 settings PIN reset code.txt`, que o M³ acabou de criar ali.
4. Digite no M³ o código de seis dígitos desse arquivo e confirme.

O M³ então remove o PIN e apaga o arquivo. Para proteger as configurações novamente, defina um novo PIN em **Configurações** > **Avançado**.

### Como obter ajuda {#getting-help}

Se você tiver problemas:

1. **Consulte a documentação** - Leia este manual e o restante da documentação disponível
2. **Pesquise problemas relatados** - Procure problemas semelhantes no GitHub
3. **Relate problemas** - Crie uma nova issue com informações detalhadas

## Boas práticas {#best-practices}

### Antes das reuniões {#before-meetings}

1. **Verifique os downloads** - Certifique-se de que toda a mídia foi baixada
2. **Teste os equipamentos** - Verifique se as telas e o áudio funcionam
3. **Prepare a mídia** - Revise e organize a mídia da reunião; verifique se não está faltando nenhum arquivo de mídia
4. **Configure o áudio** - Em reuniões híbridas, ative o Som original no Zoom ou configure "Compartilhar som do computador"

### Durante as reuniões {#during-meetings}

1. **Mantenha o foco** - Use a interface limpa e sem distrações
2. **Use atalhos** - Domine os atalhos de teclado para operar com tranquilidade
3. **Monitore o áudio** - Fique de olho nos níveis de volume, se isso fizer parte das suas responsabilidades
4. **Esteja preparado** - Deixe o próximo item de mídia pronto
5. **Verifique o áudio** - Em reuniões híbridas, certifique-se de que os participantes do Zoom conseguem ouvir a mídia

### Depois das reuniões {#after-meetings}

1. **Inicie os cânticos de fundo** - Comece a reproduzir os cânticos de fundo
2. **Planeje com antecedência** - Prepare-se para a próxima reunião, verificando se está tudo pronto
3. **Finalize** - Feche o reprodutor de mídia quando estiver pronto para sair

### Manutenção regular {#regular-maintenance}

1. **Atualize o M³** - Mantenha o aplicativo atualizado
2. **Limpe o armazenamento local** - Apague periodicamente os arquivos antigos armazenados
3. **Verifique as configurações** - Revise e atualize as configurações conforme necessário
