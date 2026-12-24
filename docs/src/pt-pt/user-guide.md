# Guia do Utilizador {#user-guide}

Este guia do utilizador completo vai ajudá-lo a dominar todas as funcionalidades do M³, desde a configuração básica até às técnicas avançadas de apresentação de multimédia.

## Primeiros Passos {#getting-started}

### Descarregar e Instalar {#download-and-install}

Obtenha a versão mais recente na [página de downloads](download). Esta página recomenda a versão mais adequada para o seu dispositivo e mostra a versão mais recente.

### Primeiro Arranque {#first-launch}

Quando abrir o M³ pela primeira vez, um assistente de configuração vai acompanhá-lo na configuração das definições essenciais para a sua congregação:

1. **Escolha a língua da interface** - Determina a língua em que os menus e os botões do M³ vão ser apresentados
2. **Selecione o tipo de perfil** - Escolha "Regular" para a utilização normal da congregação ou "Outro" para eventos especiais
3. **Configure as informações da congregação** - Introduza os dados da sua congregação ou use a funcionalidade de pesquisa automática
4. **Defina o horário das reuniões** - Configure as horas das reuniões de semana e de fim de semana
5. **Funcionalidades opcionais** - Configure a integração com o OBS, a música de fundo e outras funcionalidades avançadas

:::tip Dica

Não tenha pressa durante a configuração - mas pode sempre alterar estas definições mais tarde, no menu Definições.

:::

### Visão Geral da Interface Principal {#main-interface}

A interface principal do M³ é composta por várias áreas importantes:

- **Painel de Navegação** - Aceda às diferentes secções e às definições
- **Vista de Calendário** - Navegue pela multimédia por data
- **Lista de Multimédia** - Veja e faça a gestão da multimédia das datas selecionadas
- **Barra de Ferramentas** - Acesso rápido às funções mais usadas
- **Barra de Estado** - Mostra o progresso dos downloads e o estado da música de fundo e da ligação ao OBS Studio

## Gestão de Multimédia {#user-guide-media-management}

### Compreender a Vista de Calendário {#calendar-view}

Clique na data, na parte superior da janela, para abrir o calendário. O calendário mostra todas as semanas para as quais o M³ prepara multimédia, a começar pela semana atual:

- **Semanas** - Cada linha é uma semana, de segunda-feira a domingo, com o nome "Esta semana", "Próxima semana", "Daqui a 2 semanas" e assim por diante, e as respetivas datas
- **Dias de Reunião** - Os dias de reunião aparecem coloridos de acordo com o seu estado: verde quando a multimédia está pronta, laranja quando ainda não está pronta e vermelho se não foi possível obtê-la. Os dias com multimédia adicionada por si ficam roxos. Uma legenda por baixo do calendário explica as cores
- **Semanas Especiais** - Durante a visita do superintendente de circuito e na semana do Memorial, os dias de reunião dessa semana ficam com a cor da semana e o nome da semana aparece por baixo das respetivas datas. Uma etiqueta ao lado da data, na parte superior da janela, indica o que muda no dia selecionado
- **Teclado** - Use as teclas de seta para passar de um dia para outro e Enter para selecionar um dia

### Organizar a Multimédia {#organizing-media}

O M³ organiza automaticamente a multimédia por tipo de reunião e por secção:

- **Secções da Reunião** - A multimédia é agrupada pelas partes da reunião (Discurso público, Tesouros da Palavra de Deus, etc.)
- **Secções Personalizadas** - Pode criar secções personalizadas para multimédia adicional se não houver nenhuma reunião agendada nesse dia
- **Ordenação Manual** - Arraste os itens multimédia para a ordem de que precisa ou reponha a ordem quando for necessário
- **Anular** - Ative a opção **Anular alterações na lista de multimédia** nas definições para anular as ações de ocultar, eliminar ou mover multimédia, com o botão **Anular** que o M³ mostra durante alguns segundos ou com Ctrl+Z (Cmd+Z num Mac)
- **Reprodução Repetida** - Repita continuamente um único item multimédia ou repita todos os itens de uma secção até a reprodução ser parada manualmente
- **Notas para o Operador** - Com a opção **Notas nos itens multimédia** ativada nas Definições, adicione uma nota curta a um item multimédia a partir do respetivo menu, como a palavra que o orador vai dizer quando chegar a altura de o mostrar. A nota aparece por baixo do nome do item, apenas no M³: a assistência nunca a vê

### Multimédia Oculta e em Falta {#hidden-and-missing-media}

A multimédia pode ser ocultada da lista da reunião sem apagar os ficheiros descarregados automaticamente. Se alguma multimédia for ocultada por engano, use **Mostrar multimédia oculta** no dia selecionado ou anule a ação de imediato, se a opção **Anular alterações na lista de multimédia** estiver ativada.

Se o M³ indicar que há multimédia em falta, verifique primeiro se é provável que o item fique disponível mais perto da data da reunião. Também pode adicionar manualmente o item em falta com o menu **Adicionar multimédia** ou arrastá-lo para a lista de multimédia.

## Apresentação de Multimédia {#media-presentation}

### Abrir o Leitor Multimédia {#opening-media-player}

Para apresentar multimédia durante uma reunião:

1. Selecione a data e o item multimédia que pretende apresentar
2. Clique no botão de reprodução ou use o atalho de teclado
3. A multimédia começa a ser reproduzida na janela de multimédia
4. Use os controlos para reproduzir, pausar ou navegar pela multimédia

### Controlos do Leitor Multimédia {#media-player-controls}

O leitor multimédia oferece controlos completos:

- **Reproduzir/Pausar** - Inicia ou pausa a reprodução da multimédia
- **Parar** - Para a reprodução

<!-- - **Previous/Next** - Navigate between media items
- **Volume** - Adjust playback volume -->

<!-- - **Fullscreen** - Toggle fullscreen mode -->

- **Zoom/Deslocamento** - Mantenha premida a tecla Ctrl ou Shift e use a roda do rato, ou faça o gesto de pinça no painel tátil, para fazer zoom e, depois, arraste para deslocar a imagem (nas imagens; consulte [Zoom e Deslocamento](#zoom-pan) para a deslocar em linha reta)
- **Pré-visualização em Direto** - Quando esta opção está ativada, mostra na aplicação principal uma pré-visualização da janela de multimédia que a assistência vê
- **Velocidade de Reprodução** - Quando esta opção está ativada nas definições, ajuste a velocidade do áudio e do vídeo a partir do menu de contexto do item multimédia

### Funcionalidades de Apresentação Avançadas {#advanced-presentation}

#### Temporização Personalizada {#custom-timing}

Defina tempos de início e de fim personalizados para vídeos e ficheiros de áudio, para que só uma parte seja reproduzida no ecrã. Isto é feito na vista Preparar (consulte [Preparar a Multimédia Antes de a Mostrar](#prepare-media)):

1. Clique na duração, no canto superior esquerdo da miniatura do item, ou escolha **Preparar** no respetivo menu
2. Defina o início e o fim: arraste as alças da barra verde, introduza os tempos ou vá até ao fotograma certo e clique em **Começar aqui** ou **Terminar aqui**
3. Feche a vista. As alterações são aplicadas à medida que as faz: **Anular alterações** repõe o que o item tinha quando a vista foi aberta e **Repor** volta a reproduzir o ficheiro completo

A duração na miniatura passa então a mostrar os tempos de início e de fim.

#### Zoom e Deslocamento {#zoom-pan}

Para imagens:

- **Aproximar/Afastar** - Mantenha premida a tecla Ctrl ou Shift e use a roda do rato, faça o gesto de pinça no painel tátil ou use os controlos de zoom na miniatura
- **Deslocar** - Depois de aproximar, clique na miniatura e arraste-a para mover a imagem (arraste o resto da linha para reordenar o item)
- **Deslocar em Linha Reta** - Para deslocar uma imagem com zoom exatamente na horizontal ou na vertical, ative uma destas definições ou ambas, em Interface e Atalhos:
  - [**Manter a tecla Shift premida para deslocar imagens com zoom em linha reta**](/settings-guide#enable-image-pan-axis-lock): mantenha a tecla Shift premida enquanto arrasta a miniatura e a imagem só se desloca na direção em que a estiver a arrastar mais
  - [**Mostrar setas nas imagens com zoom**](/settings-guide#show-image-pan-buttons): as setas aparecem no canto superior direito da miniatura quando passa o rato por cima dela. Clique numa delas para deslocar a imagem um pouco nessa direção ou mantenha-a premida para que continue a deslocar-se
- **Repor o Zoom** - Clique para voltar ao zoom original

#### Preparar a Multimédia Antes de a Mostrar {#prepare-media}

Um vídeo, ficheiro de áudio ou imagem pode ser preparado na janela principal antes de alguém o ver. Escolha **Preparar** no respetivo menu (o botão **…** ou um clique com o botão direito do rato sobre o item) ou clique na duração na respetiva miniatura. A vista que se abre tem a indicação **Não está em direto** e uma moldura verde tracejada: nada do que nela aparece chega à janela de multimédia, e os vídeos são reproduzidos sem som.

Para vídeos e ficheiros de áudio:

- **Barra de Tempo** - Arraste-a para encontrar um momento na multimédia
- **Fotograma Anterior/Seguinte** - Recue ou avance um fotograma de cada vez com os botões de seta ou com as teclas **←** e **→** (mantenha premida a tecla **Shift** para recuar ou avançar um segundo). Nos ficheiros de áudio, recua-se ou avança-se um pouco de cada vez
- **Barra Verde** - A parte que é reproduzida no ecrã. Arraste as respetivas alças para deslocar o início ou o fim, e a multimédia mostra o ponto em que se encontram. Uma alça em foco desloca-se um fotograma com **←** e **→** (um segundo com **Shift**)
- **Começar Aqui / Terminar Aqui** - Defina a posição atual como o ponto em que a multimédia começa ou para no ecrã
- **Campos Início / Fim** - Introduza um tempo exato, como `1:05.5` (ou `65.5` segundos), e prima **Enter**. Se o início ficar depois do fim, a reprodução vai até ao fim do ficheiro; se o fim ficar antes do início, a reprodução começa do princípio. Um tempo impossível para a multimédia volta ao valor anterior
- **Duração** - Durante quanto tempo a multimédia é reproduzida no ecrã. **Repor** volta a reproduzir o ficheiro completo
- **Taxa de Fotogramas** - Até um vídeo ser reproduzido nesta vista durante um momento, o M³ assume que tem 24 fotogramas por segundo. Reproduza-o brevemente e os botões de fotograma passam a recuar ou avançar exatamente um fotograma do próprio vídeo de cada vez

As alterações são aplicadas à medida que as faz, e a duração na miniatura acompanha-as. **Anular alterações** repõe o início, o fim, o zoom e o deslocamento que o item tinha quando a vista foi aberta. Se um ficheiro estiver em falta, ainda é possível definir o respetivo início e fim, ao introduzi-los ou com a barra verde.

Nas imagens, faça zoom com a roda do rato, com o gesto de pinça no painel tátil ou com os botões de zoom, e arraste a imagem para a deslocar. A miniatura da imagem acompanha estas alterações, tal como a janela de multimédia depois de a imagem ser mostrada. Com as definições para deslocar imagens com zoom em linha reta ativadas (consulte [Zoom e Deslocamento](#zoom-pan)), as setas também aparecem aqui no canto superior direito da imagem com zoom, e manter a tecla Shift premida enquanto arrasta mantém a deslocação só na horizontal ou só na vertical.

**Mostrar no ecrã** fecha a vista e mostra o item, tal como o respetivo botão de reprodução. Não está disponível enquanto estiver a ser reproduzido um vídeo ou ficheiro de áudio: pare-o primeiro. O item que está no ecrã nesse momento não pode ser preparado, porque as alterações apareceriam de imediato.

#### Atalhos de Teclado {#user-guide-keyboard-shortcuts}

Configure atalhos de teclado personalizados para ter um acesso rápido. Note que, por defeito, não está definido nenhum atalho de teclado.

**Controlos de Multimédia Integrados** (quando a janela principal está em foco e a mostrar a lista de multimédia):

- **Tab/Shift+Tab** - Navega entre os itens multimédia
- **Seta para cima/baixo** - Navega entre os itens multimédia
- **Barra de espaço** - Reproduz/pausa a multimédia
- **Esc** - Para a multimédia

**Atalhos Personalizáveis** (quando ativados nas definições):

- **Janela de Multimédia** - Abre/fecha a janela de multimédia
- **Multimédia Anterior/Seguinte** - Navega entre os itens multimédia
- **Pausar/Retomar** - Controla a reprodução da multimédia
- **Parar Multimédia** - Para a reprodução da multimédia
- **Iniciar/Parar a Música** - Controla a música de fundo

**Nota (\*):** Atalho global - disponível mesmo quando a aplicação não está em foco

## Ferramentas de Apresentação {#display-tools}

### Janela de Multimédia {#media-display-window}

A janela de multimédia é a janela que a assistência vê. Pode ser colocada num ecrã externo ou usada em janela, consoante o seu equipamento.

Utilize o menu Ecrã para:

- Mostrar ou ocultar a janela de multimédia
- Escolher o ecrã ou o tipo de janela
- Selecionar um plano de fundo personalizado temporário em vez do texto do ano
- Usar uma câmara disponível como plano de fundo. Isto é usado sobretudo em congregações de língua gestual.

Por favor, note que os planos de fundo personalizados são temporários e não são guardados depois de o M³ ser fechado.

### Temporizador da Reunião {#user-guide-meeting-timer}

Quando o temporizador da reunião está ativado, o M³ pode mostrar uma janela de temporizador à parte para cronometrar as partes dos participantes. O temporizador pode fazer contagem crescente ou decrescente, mostrar a hora atual e uma contagem decrescente antes das reuniões agendadas e, opcionalmente, indicar o tempo excedido ou se a reunião está adiantada ou atrasada em relação ao horário.

O temporizador é uma funcionalidade beta e só deve ser usado se for aprovado localmente.

#### Partes da Reunião {#user-guide-timer-parts}

A janela pop-up do temporizador, na ilha de ações, mostra a lista das partes da reunião do dia selecionado. Nas reuniões de semana, escolha quantas partes têm as secções Empenhe-se no Ministério e Viver como Cristãos; os minutos de cada secção são distribuídos por igual e, depois, cada parte pode ser ajustada livremente com os botões **+** e **−** ou com um clique na parte. Qualquer parte pode ter qualquer número de minutos, incluindo 0 para a saltar. Um ícone de aviso assinala as secções cujas partes não somam o tempo que lhes foi atribuído, mas nunca altera nada por si só.

Se o número de partes ainda não tiver sido escolhido quando se inicia uma parte de uma reunião de semana, o M³ pergunta-o primeiro, uma vez por reunião. A parte é cronometrada a partir do momento em que foi iniciada, mesmo enquanto o M³ pergunta.

Com a opção [**Cronometrar o conselho separadamente**](/settings-guide#timer-separate-counsel) ativada, o minuto de conselho depois da Leitura da Bíblia e de cada parte da secção Empenhe-se no Ministério aparece por baixo dessa parte e é cronometrado à parte, para que o presidente veja quanto tempo ainda resta.

Podem ser adicionadas **partes personalizadas** em qualquer dia, para as atualizações do Corpo Governante, programas especiais ou qualquer outra coisa que não faça parte do programa habitual. Nos dias sem reunião, o temporizador começa com uma parte personalizada por cada secção de multimédia personalizada.

O número de partes, as durações alteradas, as partes personalizadas e os tempos registados ficam guardados com cada dia, por isso mantêm-se quando o M³ é reiniciado e os tempos de uma reunião nunca se misturam com os de outra. Os tempos registados de um dia podem ser apagados de uma só vez com **Repor todos os tempos deste dia**, e é possível exportar a qualquer momento um relatório de tempos da reunião em PDF.

#### Alerta de Mão Levantada {#user-guide-timer-hand-alert}

Um botão **Alerta de mão levantada** na janela pop-up do temporizador mostra uma mão grande na janela do temporizador, para chamar a atenção do presidente, por exemplo quando alguém no Zoom levantou a mão. Com o [auxiliar de mãos levantadas do Gestor de Reuniões do Zoom](/settings-guide#zoom-meeting-manager-hand-alert), o M³ mostra o alerta automaticamente sempre que alguém levanta a mão no Zoom, com o nome da pessoa, e permite-lhe ligar o som dessa pessoa e, depois, silenciá-la e baixar-lhe a mão, com um clique para cada ação.

#### Temporizador num Tablet {#user-guide-timer-remote}

A [vista remota](/settings-guide#remote-view) opcional mostra num tablet ou telemóvel na tribuna o temporizador, a contagem decrescente para a reunião, as mãos levantadas no Zoom e, em versão beta, as imagens e os vídeos que a janela de multimédia mostra, para que o orador veja o tempo restante de forma discreta, enquanto todos os controlos continuam no M³. Emparelhe o dispositivo uma única vez: leia o código QR que o M³ mostra ou introduza o código apresentado. O botão da vista remota na ilha de ações abre a respetiva janela pop-up, e o M³ abre-a sozinho antes das reuniões até que se ligue um dispositivo emparelhado. A sua disposição de foco mostra o tempo num anel de progresso, com os nomes dos participantes do Zoom que levantaram a mão listados ao lado; uma definição permite manter sempre esses nomes nessa lista. A página também mantém o ecrã do tablet ligado enquanto está aberta, para que não bloqueie a meio de uma parte.

#### Acesso Rápido {#user-guide-timer-quick-access}

Ao passar o rato sobre o botão do temporizador na ilha de ações, aparece a parte que está a ser cronometrada, com os botões Iniciar, Pausar, Parar e Parte seguinte. Uma definição também permite fixar um painel do temporizador do lado direito da janela principal, com a lista completa das partes e os controlos do temporizador, sempre à vista. Consulte o [Guia de Definições](/settings-guide#timer-quick-access).

## Música de Fundo {#user-guide-background-music}

### Configurar a Música de Fundo {#background-music-setup}

A música de fundo é reproduzida automaticamente antes das reuniões e para no momento certo:

1. **Ativar a Música** - Ative a música de fundo nas definições
2. **Início Automático** - A música começa automaticamente quando o M³ é iniciado, se for o momento adequado
3. **Paragem antes da Reunião** - A música para automaticamente antes da hora de início da reunião
4. **Controlo Manual** - Use o botão da música na barra de estado para iniciar/parar manualmente
5. **Reiniciar** - Retome a música depois das reuniões com um clique

## Integração com o Zoom {#user-guide-zoom-integration}

O M³ pode integrar-se com o Zoom para fazer a partilha de ecrã automaticamente:

1. **Ativar a Integração** - Ative a integração com o Zoom nas definições
2. **Configurar o Atalho** - Configure o atalho de teclado de partilha de ecrã que está definido no Zoom. Certifique-se de que a caixa de verificação "global" está marcada no Zoom.
3. **Controlo Automático** - O M³ ativa e desativa automaticamente a partilha de ecrã no Zoom, conforme necessário
4. **Intervenção Manual** - Continua a poder controlar manualmente a partilha de ecrã no Zoom, se necessário

### Passos das Partes no Zoom {#zoom-part-steps}

Quem apresenta uma parte a partir do Zoom é visto na televisão através da janela do Zoom, atrás da janela de multimédia. Para cada parte apresentada a partir do Zoom, o M³ pode adicionar dois passos à lista de multimédia: **Ocultar janela de multimédia**, em que deve clicar quando a parte começar, para que a televisão mostre o Zoom, e **Mostrar janela de multimédia**, em que deve clicar quando a parte terminar. Depois de clicar no primeiro, o segundo fica marcado como **Seguinte**. Para ver como funciona, [experimente a configuração do Zoom](/zoom-display-setup-demo) no seu navegador.

- **Antes da reunião** - Quando o M³ perguntar se alguém vai estar no Zoom, responda **Sim** e, depois, escolha as partes. **Selecionar todas as partes habituais** e **Todas as designações de estudante** escolhem várias partes de uma vez, e **Adicionar outra parte** adiciona uma parte personalizada, como uma entrevista. Antes da reunião de fim de semana, o discurso público já está escolhido. As partes são numeradas como no Manual de Atividades: de 1 a 3 para as partes de **Tesouros da Palavra de Deus** e a partir de 4 para as designações de estudante. As partes de **Viver como Cristãos** e o **Estudo bíblico de congregação** são numerados quando o número de partes da semana estiver definido no temporizador da reunião.
- **Que multimédia pertence a uma parte** - Na reunião de semana, uma secção tem várias partes, por isso o M³ pergunta quais dos itens multimédia da secção pertencem a cada parte escolhida e coloca os passos dessa parte à volta deles. Escolha **Nenhum destes** para colocar os passos no fim da multimédia da secção. O M³ não pergunta isto para o discurso público, o Estudo de A Sentinela ou os discursos do superintendente de circuito, que têm a sua própria secção, nem para o Estudo bíblico de congregação, cuja multimédia já conhece.
- **Onde ficam** - Os passos do discurso público ficam depois do cântico inicial, à volta da multimédia do discurso. Arraste um passo, ou use as respetivas setas, para o mover para qualquer lugar: o passo **Mostrar janela de multimédia** de uma parte fica sempre depois do respetivo passo **Ocultar janela de multimédia**.
- **Repetir a configuração** - Para repetir a configuração para a reunião de hoje, por exemplo, quando afinal o orador vai estar no Zoom, escolha **Adicionar multimédia** › **Configurar o Zoom para os participantes remotos**, ou **Mais opções** › **Configurar o Zoom para os participantes remotos** na janela do Gestor de Reuniões do Zoom. Começa pelas partes.
- **Em qualquer dia** - Para alterar as partes da reunião do dia selecionado, escolha **Adicionar multimédia** › **Passos das partes no Zoom**. Desmarcar uma parte remove os seus dois passos; uma parte marcada recebe os seus passos no fim da respetiva secção. O ícone do caixote do lixo num passo também remove os dois passos da respetiva parte.

## Integração com o OBS Studio {#user-guide-obs-integration}

### Configurar a Integração com o OBS {#user-guide-obs-setup}

Para usar o M³ com o OBS Studio em reuniões híbridas:

1. **Instalar o OBS Studio** - Descarregue e instale o OBS Studio
2. **Ativar o WebSocket** - Instale o plugin WebSocket no OBS
3. **Configurar o M³** - Introduza a porta e a palavra-passe do OBS nas definições do M³
4. **Configurar as Cenas** - Crie cenas para a câmara, a multimédia e outros conteúdos
5. **Testar** - Verifique se a reprodução funciona corretamente

### Gestão de Cenas do OBS {#obs-scene-management}

O M³ muda automaticamente as cenas do OBS durante as apresentações:

- **Cena da Câmara** - Mostra a imagem da tribuna/câmara
- **Cena de Multimédia** - Mostra o conteúdo multimédia
- **Cena de Imagens** - Mostra imagens (a partilha pode ser adiada, se esta opção estiver ativada)
- **Troca Automática** - As cenas mudam consoante o tipo de multimédia e as definições
- **Controlos de Gravação** - Se esta opção estiver ativada, o M³ pode iniciar e parar a gravação do OBS a partir da janela pop-up do OBS

### Funcionalidades Avançadas do OBS {#advanced-obs}

#### Não Partilhar Imagens Automaticamente {#user-guide-postpone-images}

Ative esta opção para adiar a partilha de imagens no OBS até que as mostre manualmente:

1. Ative "Não partilhar imagens automaticamente" nas definições do OBS
2. As imagens só são partilhadas quando clicar no botão **Mostrar imagem para os participantes do Zoom** na imagem que está a ser mostrada. Isto é útil para mostrar primeiro as imagens à assistência presencial.

#### Comportamento da Troca de Cenas {#user-guide-scene-switching}

Configure a forma como o M³ lida com as mudanças de cena:

- **Trocar Após a Multimédia** - Volta automaticamente à cena anterior
- **Lembrar a Cena Anterior** - Repõe a cena que estava ativa antes da multimédia

### Configuração de Áudio para Reuniões Híbridas {#audio-configuration}

Quando utilizar o M³ com o OBS Studio em reuniões híbridas (presencial + Zoom), tem de configurar as definições de áudio para garantir que os participantes da reunião conseguem ouvir a multimédia:

#### Definições de Áudio do Zoom {#zoom-audio-settings}

**Antes de cada reunião, tem de ativar a opção Original Audio no Zoom:**

1. **Abra o Zoom** e aceda a Settings
2. **Aceda a Audio** → **Advanced**
3. **Ative "Show in-meeting option to 'Enable Original Sound'"**
4. **Marque "Disable echo cancellation"** (primeira caixa de verificação)
5. **Marque "Disable noise suppression"** (segunda caixa de verificação)
6. **Desmarque "Disable high-fidelity music mode"** (terceira caixa de verificação)
7. **Antes de iniciar cada reunião**, clique no botão "Original Audio" nos controlos da reunião

**Alternativa: Share Computer Sound**
Se a opção Original Audio não funcionar bem na sua configuração:

1. **Antes de reproduzir multimédia**, aceda ao separador **Advanced** nas opções de partilha de ecrã do Zoom
2. **Marque "Share computer sound"**
3. **Nota**: Esta opção tem de ser ativada sempre que iniciar uma nova sessão do Zoom

**Melhor Alternativa**: Pondere usar a integração do M³ com o Zoom em vez do OBS Studio, uma vez que esta utiliza a partilha de ecrã nativa do Zoom, que lida com o áudio de forma mais fluida e não exige uma configuração de áudio complexa.

#### Porque É Necessário Configurar o Áudio {#why-audio-config}

O M³ reproduz a multimédia com som no seu computador, mas este áudio **não é transmitido automaticamente** para o OBS Studio através da transmissão de vídeo. É o mesmo comportamento que teria com qualquer outro leitor multimédia.

**O problema de áudio não está relacionado com o M³** - é uma limitação da forma como a transmissão de vídeo do OBS Studio funciona com o Zoom. A transmissão de vídeo funciona como uma câmara virtual sem som, tal como uma webcam, por isso tem de configurar explicitamente o Zoom para captar o áudio do computador. Isto implica que o seu computador tenha duas placas de som; se não for o caso, provavelmente não vai conseguir usar a integração com o OBS Studio com êxito.

**Solução Alternativa**: Pondere usar antes a integração com o Zoom, uma vez que esta utiliza a partilha de ecrã e de áudio nativa do Zoom, que lida com o áudio de forma mais fluida.

#### Resolução de Problemas de Áudio {#audio-troubleshooting}

**Problemas Comuns:**

- **Sem áudio no Zoom**: Verifique se a opção Original Audio está ativada e corretamente configurada
- **Má qualidade de áudio**: Verifique se as três caixas de verificação do Original Audio estão definidas corretamente
- **O áudio não funciona depois de reiniciar o Zoom**: As definições do Original Audio têm de ser reativadas em cada nova sessão do Zoom

**Boas Práticas:**

- Teste a configuração de áudio e a partilha antes das reuniões
- Crie uma lista de verificação para a configuração do áudio
- Pondere usar "Share Computer Sound" como opção de reserva
- **Pondere usar a integração com o Zoom em vez do OBS Studio**, para lidar com o áudio de forma mais simples
- Certifique-se de que todos os operadores de áudio e vídeo conhecem estas definições

## Importação e Gestão de Multimédia {#media-import}

### Importar Multimédia Personalizada {#importing-custom-media}

Adicione os seus próprios ficheiros de multimédia ao M³:

1. **Importação de Ficheiros** - Use o botão de importação para adicionar vídeos, imagens ou ficheiros de áudio
2. **Arrastar e Largar** - Arraste os ficheiros diretamente para o M³
3. **Pasta Partilhada** - Adicione multimédia automaticamente a partir de uma pasta mantida sincronizada pelo Dropbox, OneDrive, iCloud Drive ou Google Drive
4. **Ficheiros JWPUB e Listas de Reprodução** - Importe publicações e listas de reprodução
5. **Multimédia dos Discursos Públicos (S-34 / S-34mp)** - Importe a multimédia dos discursos públicos com os ficheiros JWPUB S‑34 ou S‑34mp
6. **Vídeos do site oficial** - Pesquise vídeos e adicione-os à data selecionada
7. **Multimédia da Bíblia de Estudo e da Bíblia em língua gestual** - Adicione imagens, vídeos, mapas, referências históricas ou vídeos da Bíblia em língua gestual para as passagens selecionadas

### Gerir a Multimédia Importada {#managing-imported-media}

- **Organizar por Data** - Atribua a multimédia importada a datas específicas
- **Secções Personalizadas** - Crie secções personalizadas para organizar a multimédia
- **Editar Propriedades** - Altere títulos, descrições e tempos
- **Remover Multimédia** - Apague os itens multimédia indesejados

### Importação da Bíblia em Áudio {#audio-bible-import}

Importe gravações de áudio de versículos da Bíblia:

1. Clique no botão "Gravação de áudio da Bíblia"
2. Selecione o livro e o capítulo da Bíblia
3. Escolher versículos específicos ou intervalos de versículos
4. Descarregue os ficheiros de áudio
5. Use-os

### Importação e Exportação das Definições do Perfil {#profile-settings-import-export}

As definições de cada perfil podem ser exportadas para um ficheiro JSON a partir das Definições. A importação de um ficheiro de definições do perfil substitui as definições do perfil atual, o que é útil para passar uma configuração para outro computador ou para repor uma configuração conhecida.

## Pasta Partilhada e Exportação {#user-guide-folder-monitoring}

### Configurar uma Pasta Partilhada {#folder-monitoring-setup}

Adicione multimédia a partir de uma pasta mantida sincronizada por uma aplicação de armazenamento na nuvem, como o Dropbox, OneDrive, iCloud Drive ou Google Drive:

1. **Ativar a Funcionalidade** - Responda "Sim" quando o assistente de configuração perguntar sobre aplicações de armazenamento na nuvem, ou aceda a **Definições** > **Integrações** > **Pasta partilhada** e ative **Adicionar multimédia de uma pasta partilhada**
2. **Escolher a Pasta** - Escolha uma pasta dentro da sua aplicação de armazenamento na nuvem, de preferência uma pasta nova, usada só para isto
3. **Pastas com Data** - O M³ cria dentro dela uma pasta para cada reunião futura, com a data da reunião como nome, no formato ano-mês-dia, seguida do dia da semana (por exemplo, `2026-03-25 Quarta`)
4. **Adicionar Ficheiros** - Coloque fotografias, vídeos, ficheiros de áudio ou listas de reprodução da JW Library na pasta de uma reunião e estes são adicionados automaticamente à lista de multimédia dessa reunião. Para outro dia, crie uma pasta com o nome no mesmo formato
5. **Pastas Antigas** - Quando uma semana termina, o M³ apaga as pastas dessa semana e os respetivos ficheiros, para todos os que usam a pasta partilhada. Desative **Eliminar as pastas de reuniões passadas** para as manter

### Exportação de Multimédia {#user-guide-media-export}

Exporte automaticamente a multimédia para pastas organizadas:

1. **Ativar a Exportação Automática** - Ative a exportação de multimédia nas definições
2. **Selecionar a Pasta de Exportação** - Escolha onde guardar os ficheiros exportados
3. **Organização Automática** - Os ficheiros são organizados por data e por secção
4. **Opções de Formato** - Converta os ficheiros para MP4, para uma melhor compatibilidade

## Apresentação do Site {#website-presentation}

### Apresentar o Site Oficial {#presenting-the-website}

Partilhe o site oficial em ecrãs externos:

1. **Abrir o Modo de Site** - Clique no botão de apresentação do site
2. **Ecrã Externo** - O site abre-se numa nova janela
3. **Navegação** - Use os controlos do navegador para navegar

### Controlos do Site {#website-controls}

- **Abrir Site** - Abre uma janela à parte com o site
- **Iniciar Espelhamento** - Mostra a janela do site na janela de multimédia, para a assistência
- **Parar Espelhamento** - Deixa de mostrar o site e volta ao texto do ano ou ao plano de fundo da janela de multimédia
- **Navegação** - Controlos de navegação habituais do navegador
- **Atualizar** - Recarrega a página atual
- **Fechar** - Sai do modo de apresentação do site
- **Regresso Automático** - Opcionalmente, volta automaticamente à lista de multimédia depois de parar o espelhamento do site

## Gravações da Reunião {#meeting-recordings}

O M³ pode ajudar a controlar a gravação das reuniões, mas não inclui um gravador próprio.

- **Gravação do OBS** - Se os controlos de gravação do OBS estiverem ativados, use a janela pop-up do OBS para iniciar e parar a gravação do OBS
- **Aplicação de Gravação Externa** - Configure atalhos de teclado para uma aplicação de gravação à parte e, depois, use a janela pop-up Gravações da reunião para enviar esses atalhos
- **Pasta de Gravação** - Configure uma pasta de gravação para mostrar um botão de acesso rápido que abre a pasta onde as gravações são guardadas

## Funcionalidades Avançadas {#user-guide-advanced-features}

### Várias Congregações {#user-guide-multiple-congregations}

Faça a gestão de várias congregações ou grupos:

1. **Criar Perfis** - Configure perfis separados para congregações diferentes
2. **Mudar de Perfil** - Use o seletor de congregação para mudar de um perfil para outro
3. **Definições Separadas** - Cada perfil tem as suas próprias definições e a sua própria multimédia
4. **Recursos Partilhados** - Os ficheiros de multimédia são partilhados entre os perfis sempre que possível

### Atalhos de Teclado {#keyboard-shortcuts-guide}

Configure atalhos de teclado personalizados para trabalhar de forma mais eficiente:

1. **Ativar os Atalhos** - Ative os atalhos de teclado nas definições
2. **Configurar os Atalhos** - Defina atalhos para as ações mais comuns
3. **Praticar** - Aprenda os seus atalhos para trabalhar mais depressa
4. **Personalizar** - Ajuste os atalhos de acordo com as suas preferências

## Resolução de Problemas {#troubleshooting-guide}

### Problemas Comuns {#common-issues}

#### A Multimédia Não É Descarregada {#user-guide-media-not-downloading}

- Verifique as definições do horário das reuniões
- Verifique a ligação à Internet
- Verifique se a multimédia está disponível na língua selecionada

#### A Integração com o OBS Não Funciona {#user-guide-obs-not-working}

- Verifique se o plugin WebSocket do OBS está instalado
- Verifique as definições de porta e palavra-passe
- Certifique-se de que o OBS está em execução

#### Problemas de Áudio no Zoom/OBS {#audio-issues}

- **Sem áudio no Zoom**: Ative a opção Original Audio nas definições do Zoom e antes de cada reunião
- **Má qualidade de áudio**: Verifique as três caixas de verificação do Original Audio (as duas primeiras ativadas, a terceira desativada)
- **O áudio não funciona depois de reiniciar**: A opção Original Audio tem de ser reativada em cada nova sessão do Zoom
- **Solução alternativa**: Use a opção "Share Computer Sound" na partilha de ecrã do Zoom

#### Problemas de Desempenho {#user-guide-performance-issues}

- Armazene em cache os ficheiros de vídeo do cancioneiro
- Reduza a resolução máxima
- Limpe os ficheiros antigos da cache
- Verifique o espaço disponível em disco
- Se a aplicação apresentar falhas gráficas ou fechar inesperadamente, escolha outro modo em [**Aceleração gráfica**](/settings-guide#disable-hardware-acceleration) e reinicie o M³

#### Problemas com a Língua {#user-guide-language-issues}

- Verifique a definição da língua da multimédia
- Certifique-se de que a língua está disponível no JW.org
- Experimente uma língua secundária da multimédia
- Verifique a definição da língua da interface

#### Esqueceu-se do PIN das Definições {#user-guide-forgotten-settings-pin}

Isto só deve ser feito por alguém autorizado a alterar as definições do M³. Depois de três tentativas erradas, o M³ mostra a opção **Esqueceu-se do PIN?** onde quer que peça o PIN. Para remover o PIN:

1. Selecione **Esqueceu-se do PIN?** e deixe aberta a janela que aparece no M³. A janela mostra uma pasta neste computador.
2. No gestor de ficheiros do computador, aceda a essa pasta.
3. Abra o ficheiro de texto chamado `M3 settings PIN reset code.txt`, que o M³ acabou de criar nessa pasta.
4. Introduza no M³ o código de seis dígitos desse ficheiro e, depois, confirme.

Em seguida, o M³ remove o PIN e apaga o ficheiro. Para voltar a proteger as definições, defina um novo PIN em **Definições** > **Avançado**.

### Obter Ajuda {#getting-help}

Se tiver problemas:

1. **Consultar a Documentação** - Leia este guia e o resto da documentação disponível
2. **Pesquisar Problemas** - Procure problemas semelhantes no GitHub
3. **Comunicar Problemas** - Comunique um novo problema com informações detalhadas

## Boas Práticas {#best-practices}

### Antes das Reuniões {#before-meetings}

1. **Verificar os Downloads** - Certifique-se de que toda a multimédia foi descarregada
2. **Testar o Equipamento** - Verifique se os ecrãs e o áudio funcionam
3. **Preparar a Multimédia** - Reveja e organize a multimédia da reunião; certifique-se de que não falta nenhum ficheiro de multimédia
4. **Configurar o Áudio** - Nas reuniões híbridas, ative a opção Original Audio no Zoom ou configure "Share Computer Sound"

### Durante as Reuniões {#during-meetings}

1. **Manter a Concentração** - Use a interface limpa e livre de distrações
2. **Usar Atalhos** - Domine os atalhos de teclado para trabalhar de forma fluida
3. **Vigiar o Áudio** - Esteja atento aos níveis de volume, se isso fizer parte das suas responsabilidades
4. **Estar Preparado** - Tenha o item multimédia seguinte pronto
5. **Verificar o Áudio** - Nas reuniões híbridas, certifique-se de que os participantes do Zoom conseguem ouvir a multimédia

### Depois das Reuniões {#after-meetings}

1. **Iniciar a Música de Fundo** - Inicie a reprodução da música de fundo
2. **Planear com Antecedência** - Prepare a próxima reunião e certifique-se de que está tudo pronto
3. **Arrumar** - Feche o leitor multimédia quando estiver pronto para sair

### Manutenção Regular {#regular-maintenance}

1. **Atualizar o M³** - Mantenha a aplicação atualizada
2. **Limpar a Cache** - Limpe periodicamente os ficheiros antigos da cache
3. **Verificar as Definições** - Reveja e atualize as definições conforme necessário
