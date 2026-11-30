# Guia de Definições {#settings-guide}

Este guia completo explica todas as definições disponíveis no M³, organizadas por categoria. Compreender estas definições vai ajudá-lo a configurar o M³ para que funcione perfeitamente de acordo com as necessidades da sua congregação.

## Geral {#application-configuration}

### Língua da Interface {#display-language}

<!-- **Setting**: `localAppLang` -->

Escolha a língua da interface do M³. É independente da língua utilizada para descarregar a multimédia.

**Opções**: Todas as línguas de interface disponíveis (inglês, espanhol, francês, etc.)

**Predefinição**: Inglês

### Modo Escuro {#dark-mode}

<!-- **Setting**: `darkMode` -->

Defina o tema de aparência do M³.

**Opções**:

- Mudar automaticamente de acordo com a preferência do sistema
- Utilizar sempre o modo escuro
- Utilizar sempre o modo claro

**Predefinição**: Automático

### Primeiro Dia da Semana {#first-day-of-week}

<!-- **Setting**: `firstDayOfWeek` -->

Defina o dia que deve ser considerado o primeiro dia da semana nos campos de data das Definições, como a data da visita do superintendente de circuito. O calendário no topo da janela mostra sempre semanas de segunda-feira a domingo, como as semanas das reuniões.

**Opções**: De domingo a sábado

**Predefinição**: Segunda-feira

### Formato da Data {#date-format}

<!-- **Setting**: `localDateFormat` -->

Formato utilizado para mostrar as datas na aplicação.

**Exemplo**: D MMMM YYYY

**Predefinição**: D MMMM YYYY

### Início Automático ao Iniciar o Computador {#auto-start-at-login}

<!-- **Setting**: `autoStartAtLogin` -->

Iniciar automaticamente o M³ quando o computador é ligado.

**Predefinição**: `false`

## Reuniões da Congregação {#congregation-meetings}

### Nome da Congregação {#congregation-name}

<!-- **Setting**: `congregationName` -->

O nome da sua congregação. É utilizado para organização e apresentação.

**Predefinição**: Vazio (a definir durante a configuração)

### Língua da Multimédia {#meeting-language}

<!-- **Setting**: `lang` -->

A língua principal para descarregar a multimédia. Deve corresponder à língua utilizada nas reuniões da sua congregação.

**Opções**: Todas as línguas disponíveis no site oficial das Testemunhas de Jeová

**Predefinição**: Inglês (E)

### Língua Secundária da Multimédia {#fallback-language}

<!-- **Setting**: `langFallback` -->

Uma segunda língua a utilizar quando a multimédia não estiver disponível na língua principal.

**Opções**: Todas as línguas disponíveis no site oficial das Testemunhas de Jeová

**Predefinição**: Nenhuma

### Dia da Reunião de Semana {#midweek-meeting-day}

<!-- **Setting**: `mwDay` -->

O dia da semana em que se realiza a sua reunião de semana.

**Opções**: De domingo a sábado

**Predefinição**: Nenhuma (a definir durante a configuração)

### Hora da Reunião de Semana {#midweek-meeting-time}

<!-- **Setting**: `mwStartTime` -->

A hora de início da sua reunião de semana.

**Formato**: HH:MM (formato de 24 horas)

**Predefinição**: Nenhuma (a definir durante a configuração)

### Dia da Reunião de Fim de Semana {#weekend-meeting-day}

<!-- **Setting**: `weDay` -->

O dia da semana em que se realiza a sua reunião de fim de semana.

**Opções**: De domingo a sábado

**Predefinição**: Nenhuma (a definir durante a configuração)

### Hora da Reunião de Fim de Semana {#weekend-meeting-time}

<!-- **Setting**: `weStartTime` -->

A hora de início da sua reunião de fim de semana.

**Formato**: HH:MM (formato de 24 horas)

**Predefinição**: Nenhuma (a definir durante a configuração)

### Semana da Visita do Superintendente de Circuito {#circuit-overseer-week}

<!-- **Setting**: `coWeek` -->

A semana da próxima visita do superintendente de circuito.

**Formato**: MM/DD/YYYY

**Predefinição**: Nenhuma

### Data do Memorial {#memorial-date}

<!-- **Setting**: `memorialDate` -->

A data do próximo Memorial.

**Formato**: MM/DD/YYYY

**Predefinição**: Obtida automaticamente, de tempos a tempos

### Alterações do Horário das Reuniões {#meeting-schedule-changes}

Estas definições permitem configurar alterações temporárias ao horário das reuniões:

- **Data da alteração do horário**: Quando a alteração entra em vigor
- **Aplicar alteração de horário apenas a uma semana**: Se a alteração é permanente ou temporária
- **Novo dia da reunião de semana**: Novo dia para a reunião de semana
- **Novo horário da reunião de semana**: Nova hora para a reunião de semana
- **Novo dia para a reunião de fim de semana**: Novo dia para a reunião de fim de semana
- **Novo horário para a reunião de fim de semana**: Nova hora para a reunião de fim de semana

### Atualizações Automáticas do Horário das Reuniões {#automatic-meeting-schedule-updates}

<!-- **Setting**: `enableAutomaticMeetingScheduleUpdates` -->

Quando esta opção está ativada, o M³ verifica periodicamente no site oficial das Testemunhas de Jeová se os dias e as horas das reuniões mudaram e atualiza automaticamente o perfil atual.

Só funciona com perfis que foram adicionados através da pesquisa de congregação e cujo nome da congregação não foi alterado manualmente. Se a sincronização foi desativada porque o nome da congregação mudou, utilize **Ativar sincronização de horários** para voltar a ligar o perfil.

#### Ativar Sincronização de Horários {#relink-congregation}

<!-- **Setting**: `relinkCongregationButton` -->

Volta a ligar o perfil atual à pesquisa de congregação, para que as atualizações automáticas dos dias e das horas das reuniões possam ser retomadas. Só é mostrado depois de o nome da congregação ter sido alterado manualmente, uma vez que é isso que quebra a ligação.

#### Atualizar o Horário das Reuniões {#refresh-meeting-schedule}

<!-- **Setting**: `reSyncMeetingScheduleButton` -->

Sincronizar manualmente o horário atual e futuro das reuniões com as informações do site oficial.

### Ajudar a Configurar o Zoom para os Participantes Remotos {#zoom-display-setup-help}

<!-- **Setting**: `zoomDisplaySetupHelp` -->

Quem apresenta uma parte a partir do Zoom é visto na televisão através da janela do Zoom, que normalmente fica escondida atrás da janela de multimédia: oculte a janela de multimédia para a mostrar. Antes de cada reunião, o M³ pergunta se alguma das partes do dia vai ser apresentada por alguém no Zoom (antes da reunião de fim de semana, se o orador vai estar no Zoom). Se for o caso, ajuda-o a preparar a janela do Zoom na televisão: oculta a janela de multimédia por um momento para que possa verificar se a janela do Zoom está na televisão e ocupa o ecrã todo, explica como a colocar em ecrã inteiro se não ocupar (faça duplo clique no meio da janela do Zoom), volta a mostrar a janela de multimédia por cima da janela do Zoom, indica os botões que a ocultam e mostram quando chegar a altura de mostrar a janela do Zoom e, por fim, avisa-o quando estiver tudo pronto.

Com a opção **Meeting window view** do Zoom definida como **Dual window**, o Zoom mostra os participantes numa segunda janela que pode ficar na televisão. Com o [Gestor de Reuniões do Zoom](#zoom-meeting-manager) ativado, o M³ também move essa janela para a televisão e coloca-a em ecrã inteiro por si.

O M³ pergunta uma vez por reunião, desde pouco mais de uma hora antes do início até a reunião começar, e só enquanto a janela de multimédia ocupar um ecrã só para si. Para desativar a pergunta, escolha **Não voltar a perguntar** e, depois, **Desativar**.

**Predefinição**: `true`

## Multimédia e Reprodução {#media-retrieval-and-playback}

### Ligação de Dados Limitada {#metered-connection}

<!-- **Setting**: `meteredConnection` -->

Ative esta opção se utilizar uma ligação de dados limitada, para reduzir o consumo de largura de banda.

**Predefinição**: `false`

### Janela de Multimédia {#media-display-button}

<!-- **Setting**: `enableMediaDisplayButton` -->

Ativar a funcionalidade da janela de multimédia. É necessária para apresentar multimédia num segundo monitor.

**Predefinição**: `false`

#### Ativar a Pré-visualização da Multimédia {#enable-media-preview}

<!-- **Setting**: `enableMediaPreview` -->

Mostrar uma pré-visualização em direto da janela de multimédia enquanto é apresentada uma imagem ou um vídeo.

**Predefinição**: `true`

#### Iniciar Reprodução em Pausa {#begin-playback-paused}

<!-- **Setting**: `beginPlaybackPaused` -->

Iniciar os vídeos em pausa quando a reprodução começa.

**Predefinição**: `false`

### Música de Fundo {#settings-guide-background-music}

#### Ativar a Música {#enable-music-button}

<!-- **Setting**: `enableMusicButton` -->

Ativar a funcionalidade de música de fundo.

**Predefinição**: `true`

#### Início Automático da Música {#auto-start-music}

<!-- **Setting**: `autoStartMusic` -->

Iniciar automaticamente a música de fundo quando o M³ é aberto, se for adequado.

**Predefinição**: `true`

#### Paragem da Música antes da Reunião {#meeting-stop-buffer}

<!-- **Setting**: `meetingStopBufferSeconds` -->

Quantos segundos antes da hora de início da reunião a música de fundo deve parar.

**Intervalo**: 0-300 segundos

**Predefinição**: 60 segundos

#### Volume da Música {#music-volume}

<!-- **Setting**: `musicVolume` -->

Nível de volume da música de fundo (1-100%).

**Predefinição**: 100%

### Opções de Reprodução e Download {#media-display}

<!-- This section covers mediaRetrievalPlayback's `media-display` settings subgroup -
these control the media window's playback behavior and which downloaded media is
filtered out, as distinct from the "Media Display" section above (which is about
whether the media window feature is enabled at all). -->

#### Ativar as Transições de Desvanecimento da Janela de Multimédia {#enable-media-window-fade-transitions}

<!-- **Setting**: `enableMediaWindowFadeTransitions` -->

Ativar transições de aparecimento e desaparecimento gradual ao mostrar ou ocultar a janela de multimédia.

**Predefinição**: `true`

#### Ativar o Controlo da Velocidade de Reprodução {#enable-playback-speed-control}

<!-- **Setting**: `enablePlaybackSpeedControl` -->

Permitir ajustar a velocidade de reprodução de áudio e vídeo a partir do menu de contexto do item de multimédia.

**Predefinição**: `false`

#### Ocultar o Logótipo da Janela de Multimédia {#hide-media-logo}

<!-- **Setting**: `hideMediaLogo` -->

Ocultar o logótipo na janela de multimédia.

**Predefinição**: `false`

#### Resolução Máxima {#maximum-resolution}

<!-- **Setting**: `maxRes` -->

Resolução máxima dos ficheiros de multimédia descarregados.

**Opções**: 240p, 360p, 480p, 720p, 1080p

**Predefinição**: 720p

#### Incluir Multimédia Impressa {#include-printed-media}

<!-- **Setting**: `includePrinted` -->

Incluir a multimédia das publicações impressas ao descarregar a multimédia.

**Predefinição**: `true`

#### Excluir Notas de Rodapé {#exclude-footnotes}

<!-- **Setting**: `excludeFootnotes` -->

Excluir as imagens das notas de rodapé da multimédia descarregada, quando possível.

**Predefinição**: `false`

#### Excluir Vídeos Adicionais do Estudo de A Sentinela {#exclude-additional-watchtower-study-videos}

<!-- **Setting**: `excludeWtParagraphVideos` -->

Excluir os vídeos adicionais referidos nos parágrafos do Estudo de A Sentinela.

**Predefinição**: `false`

#### Excluir Vídeos do Estudo bíblico de congregação {#exclude-cbs-pubs}

<!-- **Setting**: `excludeCbsPubs` -->

Escolha as publicações cujos vídeos referidos não devem ser mostrados durante o Estudo bíblico de congregação. Pesquise pelo título ou pelo símbolo da publicação.

**Predefinição**: Seja Corajoso e Ande com Deus (`wcg`)

#### Excluir a multimédia da brochura Melhore a Sua Leitura e o Seu Ensino {#exclude-theocratic-ministry-school}

<!-- **Setting**: `excludeTh` -->

Excluir dos downloads de multimédia a multimédia da brochura Melhore a Sua Leitura e o Seu Ensino (th).

**Predefinição**: `true`

### Legendas {#subtitles}

#### Ativar Legendas {#enable-subtitles}

<!-- **Setting**: `enableSubtitles` -->

Ativar o suporte de legendas na reprodução de multimédia.

**Predefinição**: `false`

#### Língua das Legendas {#subtitle-language}

<!-- **Setting**: `langSubtitles` -->

Língua das legendas (pode ser diferente da língua da multimédia).

**Opções**: Todas as línguas disponíveis no site oficial das Testemunhas de Jeová

**Predefinição**: Nenhuma

### Gestão da Cache {#cache-management}

#### Cache de Ficheiros de Vídeo dos Cânticos {#enable-extra-cache}

<!-- **Setting**: `enableExtraCache` -->

Armazenar antecipadamente em cache todos os vídeos do cancioneiro, para um melhor desempenho. Tenha em conta que isto aumenta o tamanho da cache de multimédia.

**Predefinição**: `false`

#### Localização da Cache {#cache-folder}

<!-- **Setting**: `cacheFolder` -->

Localização personalizada para guardar os ficheiros de multimédia em cache.

**Predefinição**: Localização predefinida do sistema

#### Ativar a Limpeza Automática da Cache {#enable-cache-auto-clear}

<!-- **Setting**: `enableCacheAutoClear` -->

Limpar automaticamente os ficheiros antigos da cache para poupar espaço no disco.

**Predefinição**: `true`

### Títulos dos Cânticos em Pinyin {#pinyin-song-titles}

#### Preferir Cânticos em Pinyin {#enable-pinyin-songs}

<!-- **Setting**: `enablePinyinSongs` -->

Quando for encontrada uma versão em pinyin de um cântico da reunião na pasta de cânticos em pinyin, essa versão será usada em vez do cântico normal.

**Predefinição**: `false`

#### Pasta de Cânticos em Pinyin {#pinyin-song-folder}

<!-- **Setting**: `pinyinSongFolder` -->

Pasta com os vídeos dos cânticos em pinyin (por exemplo, `sjjm_s-Pi_CHS_066_r720P.mp4`). Quando for encontrado um ficheiro em pinyin correspondente ao número do cântico da reunião, será esse o ficheiro reproduzido em vez do cântico normal.

**Predefinição**: Vazio

### Exportar Multimédia {#settings-guide-media-export}

#### Ativar a Exportação Automática de Multimédia {#enable-media-auto-export}

<!-- **Setting**: `enableMediaAutoExport` -->

Exportar automaticamente os ficheiros de multimédia para uma pasta especificada.

**Predefinição**: `false`

#### Pasta de Exportação Automática {#media-export-folder}

<!-- **Setting**: `mediaAutoExportFolder` -->

Caminho da pasta para onde os ficheiros de multimédia serão exportados automaticamente.

**Predefinição**: Vazio

#### Converter os Ficheiros para MP4 {#convert-files-to-mp4}

**Definição**: `convertFilesToMp4`

Converter os ficheiros de multimédia exportados para o formato MP4, para uma melhor compatibilidade.

**Predefinição**: `false`

### Pasta Partilhada (Dropbox, OneDrive, iCloud Drive, Google Drive) {#settings-guide-folder-monitoring}

Estas definições estão na categoria **Integrações**.

O M³ pode adicionar multimédia às suas reuniões a partir de uma pasta mantida sincronizada por uma aplicação de armazenamento na nuvem, como o Dropbox, OneDrive, iCloud Drive ou Google Drive. Isto é útil quando outras pessoas preparam a multimédia para as suas partes e a partilham consigo, ou quando o M³ é utilizado em mais do que um computador. Também funciona com uma pasta neste computador ou na sua rede.

O M³ cria dentro da pasta partilhada uma pasta para cada reunião futura, com a data da reunião como nome, no formato ano-mês-dia (por exemplo, `2026-03-25`). Coloque fotografias, vídeos, ficheiros de áudio ou listas de reprodução da JW Library na pasta de uma reunião, e serão adicionados automaticamente à lista de multimédia dessa reunião. Para adicionar ficheiros para outro dia, crie uma pasta para esse dia, com o nome no mesmo formato. Tudo o resto que estiver na pasta partilhada é ignorado.

:::tip Dica

Crie uma pasta nova reservada só para isto, como "Multimédia das reuniões", e, na sua aplicação de armazenamento na nuvem, defina-a para ficar sempre neste computador (opção muitas vezes chamada "disponível offline"), para que os ficheiros estejam prontos antes de a reunião começar.

:::

#### Adicionar Multimédia de uma Pasta Partilhada {#enable-folder-watcher}

<!-- **Setting**: `enableFolderWatcher` -->

Adicionar automaticamente à reunião certa os ficheiros colocados na pasta partilhada.

**Predefinição**: `false`

#### Pasta Partilhada {#folder-to-watch}

<!-- **Setting**: `folderToWatch` -->

A pasta de onde a multimédia é adicionada. O assistente de configuração oferece-se para a configurar por si.

**Predefinição**: Vazio

#### Eliminar as Pastas de Reuniões Passadas {#delete-past-watched-folders}

<!-- **Setting**: `deletePastWatchedFolders` -->

Quando uma semana termina, apagar as pastas com data dessa semana, juntamente com os ficheiros que contêm, para manter a pasta partilhada organizada. Como a pasta é partilhada, também são apagadas para todas as outras pessoas que a usam. Desative esta opção para as manter.

**Predefinição**: `true`

## Temporizador da Reunião {#meeting-timer}

### Ativar o Temporizador da Reunião {#enable-meeting-timer}

<!-- **Setting**: `enableTimerDisplay` -->

Ativar uma janela separada de temporizador para cronometrar as partes da reunião. É uma funcionalidade beta e só deve ser ativada se for aprovada localmente.

**Predefinição**: `false`

### Comportamento da Janela do Temporizador {#timer-window-behavior}

<!-- **Settings**: `timerAutoOpen`, `timerMode`, `timerHourFormat`, `timerShowOnActionIsland` -->

Configure se a janela do temporizador abre automaticamente, se os temporizadores dos participantes fazem, por predefinição, contagem crescente ou decrescente, se o relógio usa o formato de 12 ou de 24 horas e se o valor atual do temporizador é mostrado no botão do temporizador da ilha de ações.

### Acesso Rápido ao Temporizador {#timer-quick-access}

<!-- **Settings**: `timerIslandHoverControls`, `timerDockedPanel` -->

Escolha como aceder ao temporizador a partir da janela principal:

- **Controlos rápidos ao passar o rato sobre o botão do temporizador**: ao passar o rato sobre o botão do temporizador na ilha de ações, aparece a parte que está a ser cronometrada, com os botões Iniciar, Pausar, Parar e Parte seguinte, sem abrir a janela pop-up completa do temporizador. Ativado por predefinição.
- **Mostrar um painel do temporizador na janela principal**: mantém a lista completa das partes da reunião e os controlos do temporizador num painel fixo do lado direito da janela principal, sempre à vista. A janela pop-up completa continua disponível na ilha de ações para as definições da janela e da apresentação.

### Cronometrar o Conselho Separadamente {#timer-separate-counsel}

<!-- **Setting**: `timerSeparateCounsel` -->

Cronometrar o minuto de conselho depois da Leitura da Bíblia e de cada parte da secção Empenhe-se no Ministério como uma parte separada. Aparece por baixo da parte a que se segue, e **Parte seguinte** passa da parte do estudante para o conselho e, depois, para a parte seguinte. Assim, o presidente vê quanto tempo do minuto ainda resta, enquanto o tempo do próprio estudante continua a ser registado para o relatório de tempos, onde o conselho tem uma linha própria.

O conselho dura sempre um minuto. O programa da reunião, as horas de início previstas e o indicador de reunião adiantada/atrasada mantêm-se iguais aos que existem com esta definição desativada.

**Predefinição**: `false`

### Temporizador Remoto {#timer-remote}

<!-- **Settings**: `timerRemoteEnable`, `timerRemoteFocusLayout`, `timerRemotePort` -->

Quando esta opção está ativada, o M³ disponibiliza uma cópia só de leitura da janela do temporizador como página web na sua rede local, para um tablet ou telemóvel na tribuna: o orador vê o tempo restante sem que este apareça no ecrã da congregação nem na partilha do Zoom. A página acompanha o temporizador em tempo real, incluindo a contagem decrescente antes da reunião, o relógio, as cores de tempo excedido e o alerta de mão levantada, e todos os controlos continuam no M³.

Com a opção **Disposição de foco no temporizador remoto** ativada, a página mostra antes o tempo num grande anel de progresso: verde-azulado enquanto houver tempo de sobra, amarelo no último minuto e depois vermelho, com o tempo excedido (`+02:18`). Os participantes do Zoom com a mão levantada aparecem ao lado, pela ordem em que a levantaram, os quatro primeiros pelo nome e os restantes num número, e cada nova mão faz piscar um aviso "Mão levantada" durante alguns segundos, enquanto as mãos continuam na lista. A apresentação predefinida continua a ser o tempo simples em tamanho grande.

Enquanto a página estiver aberta, mantém o ecrã do dispositivo ligado, para que um tablet na tribuna não bloqueie nem escureça a meio de uma parte. Quando o navegador não o permite no endereço HTTP simples da página, a página reproduz um vídeo sem som para manter o ecrã ligado.

Os endereços a abrir no dispositivo aparecem na janela pop-up do temporizador, com um botão para os copiar. Altere a porta apenas se outro programa já a estiver a utilizar. Tenha em conta que, enquanto esta opção estiver ativada, qualquer pessoa na mesma rede pode abrir a página; esta mostra apenas o temporizador.

Os endereços também aparecem nas Definições, por baixo da porta do temporizador remoto. Se a página abrir neste computador mas não no tablet, é provável que a Firewall do Windows a esteja a bloquear. O Windows pergunta uma vez se o M³ pode aceitar ligações e, se essa pergunta foi fechada sem resposta, ou se o M³ só foi autorizado em redes privadas enquanto a rede do computador é pública, continua a bloquear a página sem voltar a perguntar. No Windows, o M³ avisa disso por baixo dos endereços, e **Permitir na Firewall do Windows** deixa passar a página depois de o Windows pedir a autorização de um administrador. A versão da Microsoft Store permite-o quando é instalada.

**Predefinição**: `false`, porta `8787`

### Formatos de Apresentação do Temporizador {#timer-display-formats}

<!-- **Settings**: `timerTimeOfDayDisplay`, `timerCountdownDisplay`, `timerCountdownWarningIndicator` -->

Escolha formatos de apresentação analógicos ou digitais para a hora atual e para os temporizadores de contagem decrescente. O indicador de aviso da contagem decrescente pode fazer o anel analógico da contagem decrescente mudar para uma cor de aviso durante o último minuto.

O formato de contagem decrescente **Relógio analógico com arco de tempo** mostra o tempo restante de uma parte como um setor num mostrador de relógio analógico, do ponteiro dos minutos até ao fim previsto, para que, num relance, se veja tanto a hora atual como o tempo que falta. O tempo excedido aparece como um segundo setor, na cor de tempo excedido. Também se aplica à contagem decrescente antes da reunião e funciona no modo de contagem crescente.

### Contagem Decrescente para a Reunião e Estado do Programa {#meeting-countdown-and-schedule-status}

<!-- **Settings**: `timerEnableMeetingCountdown`, `timerMeetingCountdownMinutes`, `timerEnableMeetingAheadBehind` -->

Mostrar uma contagem decrescente antes das reuniões programadas e, opcionalmente, indicar se a reunião está adiantada ou atrasada em relação ao programa. A contagem decrescente para a reunião aparece apenas na janela do temporizador, não na janela de multimédia principal.

### Aspeto do Temporizador e Tempo Excedido {#timer-appearance-and-overtime}

<!-- **Settings**: `timerBackgroundColor`, `timerTextColor`, `timerTextSize`, `timerOvertimeIndicator`, `timerOvertimeBackgroundColor`, `timerOvertimeTextColor`, `timerOvertimeAnimation`, `timerOvertimeShowAmountOnly` -->

Personalize o tamanho e as cores do texto do temporizador, e configure indicadores de tempo excedido, como cores alternativas, piscar e mostrar apenas o tempo excedido decorrido no modo de contagem crescente.

## Integrations {#integrations}

This category also holds the [shared folder](#settings-guide-folder-monitoring) settings, for adding media from Dropbox, OneDrive, iCloud Drive or Google Drive.

### Zoom Integration {#settings-guide-zoom-integration}

#### Enable Zoom {#enable-zoom}

<!-- **Setting**: `zoomEnable` -->

Enable Zoom meeting integration features.

**Predefinição**: `false`

#### Screen Share Shortcut {#screen-share-shortcut}

<!-- **Setting**: `zoomScreenShareShortcut` -->

Keyboard shortcut to trigger Zoom screen sharing.

**Predefinição**: Nenhuma

#### Auto-Focus Media Window {#zoom-auto-focus-media-window}

<!-- **Setting**: `zoomAutoFocusMediaWindow` -->

Automatically focus the media window after Zoom screen sharing starts. This is usually not required, but can help on some systems if the media window regularly loses focus after screen sharing starts.

**Predefinição**: `false`

### Zoom Meeting Manager {#zoom-meeting-manager}

The Zoom Meeting Manager (beta, Windows only) operates the Zoom desktop app for you around each meeting. Its setup assistant, offered when you turn it on, walks you through each automation.

#### While M³ Operates Zoom {#zoom-meeting-manager-overlay}

<!-- **Setting**: `zoomCancelAutomationShortcut` -->

Zoom offers no proper automation interface, so M³ drives the Zoom app through its accessibility interface, which works without moving the mouse, even while Zoom hides its toolbar. Zoom still brings its window forward for a moment when M³ presses its buttons, and the mouse only moves as a last resort, should Zoom ignore every other way. Whenever M³ operates Zoom, it covers its own window with a "M³ is operating Zoom" notice naming what is going on, with a **Cancel this automation** button. The same notice shows during the setup assistant's checks and the self-test. A global keyboard shortcut (default `Ctrl+Alt+Escape`), active only while an automation runs, cancels it from anywhere, even while Zoom has the focus. Cancelling stops M³ at once; Zoom may then be left part-way, so check it.

**Default**: `Ctrl+Alt+Escape`

#### Raised-Hand Helper {#zoom-meeting-manager-hand-alert}

<!-- **Settings**: `zoomMeetingManagerHandAlert` -->

During a meeting, M³ watches Zoom's participants list for raised hands. When someone raises their hand, a notification in M³ lets you **unmute** that participant with one click, and, once they are done speaking, **mute them again and lower their hand** with another. The Zoom button on the action island lists the raised hands with the same buttons. Every action goes to that participant's own row in Zoom, by their exact name; if two participants share a name, M³ touches neither.

If the [meeting timer](#meeting-timer) is enabled, a large hand with the participant's name also appears on the timer display for the chairman, and a **Hand alert** button in the timer and Zoom popups shows it by hand. This part needs the timer display; the notifications and buttons work without it.

Zoom marks raised hands in its own language, so M³ first needs to learn how: with your meeting open in Zoom, click **Learn how Zoom marks raised hands**. M³ raises your own hand, reads how Zoom marks it in the participants list and which menu entry lowers it, then lowers it again. The setup assistant offers this step too.

**Predefinição**: `false`

#### Window Layout {#zoom-meeting-manager-window-layout}

<!-- **Setting**: `zoomMeetingManagerWindowLayout` -->

M³ can put Zoom's meeting window, and its own main window, where you want them on your screens. The setup assistant asks where in two steps, which the **Choose the layout** button here opens again at any time:

1. On a map of your screens as they are arranged, pick the screen for Zoom's meeting. The screen the media window fills is never offered. If Zoom's screen isn't the one M³ is on, choose whether Zoom has it to itself or shares it with M³ (M³ then moves there too).
2. On a drawing of that screen at its real shape, drag the divider to share it between M³ and Zoom. It clicks onto the usual proportions (a half, a third, a quarter and so on); hold `Alt` to drag it freely. The divider never leaves a window smaller than it can be: Zoom needs more room while its participants list is open. On a portrait screen, the two windows go one above the other.

As soon as the meeting opens, M³ opens Zoom's participants list if you asked it to, then puts both windows in place. From then on, it keeps Zoom where it belongs: when Zoom moves or resizes its window by itself, after screen sharing or as its participants list opens or closes, M³ puts it back. If you move or resize Zoom yourself, M³ leaves it where you put it until the next meeting. Each time M³ moves Zoom by itself, a notification says so, with two buttons should that get in the way: **Leave Zoom alone** stops it until M³ restarts, and **Turn off** turns the window layout off until you turn it back on here. When screens are connected or removed, M³ arranges the windows again; if Zoom's screen is no longer there, Zoom shares M³'s screen and M³ tells you so.

While Zoom shares the media window, it hides its own meeting window, participants list included. With **Show the participants list while sharing** on, M³ then opens Zoom's participants list in a window of its own, in Zoom's place, so you still see who raises a hand to comment. If you close it, it stays closed until the next share; Zoom closes it by itself when sharing stops, and its meeting window comes back in place.

With Zoom's **Meeting window view** set to **Dual window** (**Use dual monitors** in older versions of Zoom), Zoom opens a second window (showing the shared screen or the speaker). M³ puts it full screen on the media window's screen, behind the media window: hide the media window to show it, for example to see the participants.

When **Snap them with Windows** is on, M³ snaps the two windows side by side with Windows' own snapping, as if you had dragged them to the edges of the screen, so dragging the border between them resizes both. To do so, M³ brings each window forward for a moment.

The **Arrange windows** button in the Zoom popup puts everything back in place at any time. The window layout is kept per computer, since it depends on its screens.

**Default**: off

### OBS Studio Integration {#settings-guide-obs-integration}

#### Enable OBS {#enable-obs}

<!-- **Setting**: `obsEnable` -->

Enable OBS Studio integration for automatic scene switching.

**Predefinição**: `false`

:::warning Important Note

**Audio Configuration Required**: The OBS Studio integration only handles screen sharing. Audio from M³ media is **not automatically transmitted** to Zoom participants when using OBS Studio. You must configure Zoom's Original Audio settings or use "Share Computer Sound" to ensure meeting participants can hear the media. See the [User Guide](/user-guide#audio-configuration) for detailed audio setup instructions.

**Note**: The Zoom integration uses Zoom's native screen sharing which handles audio more seamlessly than OBS Studio integration.

:::

#### OBS Port {#obs-port}

<!-- **Setting**: `obsPort` -->

The port number for connecting to OBS Studio WebSocket.

**Predefinição**: Nenhuma

#### OBS Password {#obs-password}

<!-- **Setting**: `obsPassword` -->

The password for OBS Studio WebSocket connection.

**Predefinição**: Nenhuma

#### OBS Scenes {#obs-scenes}

Configure which OBS scenes to use for different purposes:

- **Camera Scene**: Scene showing the camera/lectern
- **Media Scene**: Scene for displaying media
- **Image Scene**: Scene for displaying images (for example, a PIP scene showing both media and the speaker)

#### OBS Advanced Options {#obs-advanced-options}

- **Do Not Automatically Share Images**: Delay sharing images to OBS until manually triggered
- **Quick Toggle**: Enable quick on/off toggle for OBS integration
- **Switch Scene After Media**: Automatically return to previous scene after media
- **Remember Previous Scene**: Remember and restore the previous scene
- **Hide Icons**: Hide OBS-related icons in the interface
- **Recording Controls**: Show controls that start and stop OBS recording from M³

:::warning Important Note

**Audio Configuration Required**: OBS Studio integration only handles video/scene switching. Audio from M³ media is **not automatically transmitted** to Zoom or OBS. The video stream works like a virtual camera without sound, just like a webcam. You must configure Zoom's Original Audio settings or use "Share Computer Sound" to ensure meeting participants can hear the media. See the [User Guide](/user-guide#audio-configuration) for detailed audio setup instructions.

**Alternative**: Consider using the Zoom integration instead, as it uses Zoom's native screen sharing which handles audio more seamlessly.

:::

### Custom Events {#custom-events}

#### Enable Custom Events {#enable-custom-events}

<!-- **Setting**: `enableCustomEvents` -->

Enable custom shortcuts that will be triggered when a specific event is detected (e.g., media is played, paused, or stopped).

**Predefinição**: `false`

#### Custom Event Shortcuts {#custom-event-shortcuts}

##### Play Media Shortcut {#custom-event-media-play-shortcut}

<!-- **Setting**: `customEventMediaPlayShortcut` -->

Shortcut that is triggered when media is played.

**Predefinição**: Nenhuma

##### Pause Media Shortcut {#custom-event-media-pause-shortcut}

<!-- **Setting**: `customEventMediaPauseShortcut` -->

Shortcut that is triggered when media is paused.

**Predefinição**: Nenhuma

##### Stop Media Shortcut {#custom-event-media-stop-shortcut}

<!-- **Setting**: `customEventMediaStopShortcut` -->

Shortcut that is triggered when media is stopped.

**Predefinição**: Nenhuma

##### Last Song Shortcut {#custom-event-last-song-shortcut}

<!-- **Setting**: `customEventLastSongShortcut` -->

Shortcut that is triggered when the last song is played during a meeting.

**Predefinição**: Nenhuma

### Meeting Recordings {#meeting-recordings}

#### Enable External Recording App Integration {#enable-external-recording-app-integration}

<!-- **Setting**: `recordingEnable` -->

Let M³ control a separate recording application with keyboard shortcuts. This does not record inside M³; it sends the configured shortcuts when you press **Start Recording** or **Stop Recording** in the meeting recordings popup.

This option is hidden when OBS recording controls are enabled. If you use OBS Studio, use the OBS recording controls in the OBS integration instead.

**Predefinição**: `false`

#### Recording Shortcuts and Folder {#recording-shortcuts-and-folder}

<!-- **Settings**: `recordingStartShortcut`, `recordingStopShortcut`, `recordingFolder` -->

Configure the keyboard shortcut that starts recording, the optional shortcut that stops recording, and the folder where the external app saves recordings. If no stop shortcut is provided, M³ reuses the start shortcut. When a folder is configured, M³ shows a button to open it.

## Interface & Shortcuts {#interface-shortcuts}

### Keyboard Shortcuts {#settings-guide-keyboard-shortcuts}

#### Enable Keyboard Shortcuts {#enable-keyboard-shortcuts}

<!-- **Setting**: `enableKeyboardShortcuts` -->

Enable customizable keyboard shortcuts for media control.

**Predefinição**: `false`

#### Media Control Shortcuts {#media-control-shortcuts}

Configure shortcuts for media playback:

- **Media Window**: Open/close media window
- **Previous Media**: Go to previous media item
- **Next Media**: Go to next media item
- **Pause/Resume**: Pause or resume media playback
- **Stop Media**: Stop media playback
- **Music Toggle**: Toggle background music

### Add More Media Button {#add-more-media-button}

#### Sections with an Add Media Button {#add-media-button-sections}

<!-- **Setting**: `addMediaButtonSections` -->

Choose which meeting sections show their own button for adding your own media, in addition to the "Add media" button in the top toolbar, which always works for every section.

**Default**: Public Talk, Living as Christians, Circuit Overseer's Visit, and Custom sections

#### Compact Add Media Button {#compact-add-media-button}

<!-- **Setting**: `compactAddMediaButton` -->

Only show an icon for the "Add more media"/"Add a song" button in section headers. When disabled, the button also shows text alongside the icon when there's enough room.

**Predefinição**: `true`

### Media Drag Handle {#media-drag-handle}

#### Show Drag Handle {#show-media-drag-handle}

<!-- **Setting**: `showMediaDragHandle` -->

Show a small handle on each media item for dragging it to reorder. Media items can always be reordered by dragging anywhere on them; this only affects whether the handle icon itself is shown.

**Predefinição**: `true`

### Before/After Meeting Quick Actions {#before-after-meeting-quick-actions}

#### Show Meeting Quick Actions {#enable-meeting-quick-actions}

<!-- **Setting**: `enableMeetingQuickActions` -->

Show a before-meeting panel and an after-meeting panel with useful controls (background music, recording) and a customizable checklist for each.

**Predefinição**: `true`

The checklist categories and tasks for both the before-meeting and after-meeting panels are managed from this same settings section: add, rename, reorder, or delete categories and tasks as needed for your congregation.

## Advanced {#advanced-settings}

### Profile Settings Transfer {#profile-settings-transfer}

Export the current profile's settings to a JSON file or import a previously exported profile settings file. A importação substitui as definições do perfil atual.

### Danger Zone {#danger-zone}

:::warning Aviso

These settings should only be changed if you understand their implications.

:::

#### Base URL {#base-url}

<!-- **Setting**: `baseUrl` -->

Base domain used to download publications and media.

**Default**: `jw.org`

#### Disable Hardware Acceleration {#disable-hardware-acceleration}

<!-- **Setting**: `disableHardwareAcceleration` -->

Disable hardware acceleration after restarting M³. This may help with graphical glitches or crashes on some systems, but is not otherwise recommended.

**Predefinição**: `false`

#### Suppress Hardware Acceleration Reminder {#suppress-hardware-acceleration-reminder}

<!-- **Setting**: `suppressHardwareAccelerationReminder` -->

Hide the reminder to re-enable hardware acceleration after it has been manually disabled.

**Predefinição**: `false`

#### Disable Media Fetching {#disable-media-fetching}

<!-- **Setting**: `disableMediaFetching` -->

Completely disable automatic media downloads. Use this only for profiles that will be used for special events or other custom setups.

**Predefinição**: `false`

## Tips for Optimal Configuration {#configuration-tips}

### For New Users {#new-users}

1. Start with the setup wizard to configure basic settings
2. Turn on "Enable media playback" to access presentation features
3. Configure your meeting schedule accurately
4. Set up OBS integration if you use hybrid meetings

### For Advanced Users {#advanced-users}

1. Use a shared folder to add media from cloud storage, such as Dropbox or OneDrive
2. Enable media auto-export for backup purposes
3. Configure keyboard shortcuts for efficient operation
4. Configure Zoom integration for automatic screen sharing

### Performance Optimization {#performance-optimization}

1. Cache songbook video files for better performance
2. Use appropriate maximum resolution for your needs
3. Configure cache auto-clear to manage disk space
4. Consider metered connection setting if on limited bandwidth

### Troubleshooting {#settings-guide-troubleshooting}

- If media isn't downloading, check your meeting schedule settings
- If OBS integration isn't working, verify port and password settings
- If performance is slow, try enabling extra cache or reducing resolution
- If you're having language issues, check both interface and media language settings
- If Zoom participants can't hear media audio, configure Zoom's Original Audio settings or use "Share Computer Sound"
- **Tip**: Consider using Zoom integration instead of OBS Studio for simpler audio handling
