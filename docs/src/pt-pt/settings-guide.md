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

The timer remote is now the [remote view](#remote-view), with a section of its own in Settings: besides the timer, it can show the countdown to the meeting and Zoom's raised hands. Profiles that had the timer remote on have the remote view on, showing the timer, on the same port. The tablet pairs once with a code (see [Pairing Devices](#remote-view-pairing)).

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

## Remote View {#remote-view}

### Remote View {#remote-view-enable}

<!-- **Settings**: `remoteViewEnable`, `remoteViewShowTimer`, `remoteViewShowCountdown`, `remoteViewCountdownMinutes`, `remoteViewShowHands`, `remoteViewKeepAwake` -->

When turned on, M³ serves a read-only screen on your local network for a tablet or phone at the lectern, so the speaker sees the time without it being on the congregation's screen or in a Zoom share. All the controls stay in M³, and only [paired devices](#remote-view-pairing) can see it.

What it shows has a setting of its own for each part:

- **Show the meeting timer**: the part being timed, the time left and the overtime, during the meeting. It's only offered when the meeting timer is on.
- **Show the countdown to the meeting**: before the meeting, a countdown to its start time, from the meeting schedule. **Start the countdown this many minutes before** sets when it appears.
- **Show raised hands from Zoom**: the Zoom participants whose hand is raised, in the order they raised them. It's only offered when the Zoom Meeting Manager's raised-hand alert is on (Windows).
- **Show the media window** (beta): the pictures and videos the media window shows (see [Media Window](#remote-view-media)).

When there's nothing else to show, the screen shows the time of day. With **Keep the screen on** (on by default), the page keeps the device's screen awake while it's open, so a tablet at the lectern doesn't lock or dim mid-part. It's set here, in M³, not on the device. Quando o navegador não o permite no endereço HTTP simples da página, a página reproduz um vídeo sem som para manter o ecrã ligado.

**Default**: `false`; when on, the timer, the countdown (from 10 minutes before) and the raised hands are shown.

### Media Window (Beta) {#remote-view-media}

<!-- **Settings**: `remoteViewShowMedia` -->

Shows the picture or video the media window shows, so the speaker sees what the congregation sees, with the time left in a video. For a song, it shows its title and the time left. The timer moves to a card beside it, with the raised hands under it, and on a phone held upright, everything is stacked. When nothing else is shown, the media takes the whole screen.

The device plays the file itself, muted, so this computer does no extra work: a picture follows M³ as it's zoomed and moved, and a video starts once it really plays in the media window, then follows M³'s position and speed. The device keeps to M³'s clock, measuring the network's delay, so a video isn't behind by the time it takes to get there; a small difference is made up by playing a little faster or slower, and one of more than half a second by a jump. M³ only tells the device when something changes (play, pause, stop, speed, a jump to another point) and checks the video's position every 5 seconds. A website being shown isn't. Each file is only reachable by paired devices, at an address made for it that stops working once it's no longer shown. A device that can't play a video's format shows its title and time left instead.

**Default**: `false`.

### Focus Layout {#remote-view-focus-layout}

<!-- **Settings**: `remoteViewFocusLayout` -->

Shows the time in a large progress ring instead of the plain time: teal while there's time to spare, yellow in the last minute, then red with the amount of overtime (`+02:18`). The raised hands are listed beside it, in the order they were raised, with the first four by name and a count of the rest, and each new hand flashes a "Hand raised" banner for a few seconds.

**Predefinição**: `true`

### Pairing Devices {#remote-view-pairing}

<!-- **Settings**: `remoteViewPairBeforeMeeting`, `remoteViewPair` -->

A tablet or phone has to be paired once before it can see the remote view; until then it only sees a screen asking for a code. The remote view button on the action island (or **Pair a device** here) opens the remote view's popup, with a QR code, the address to open, and a 6-digit code:

- Scan the QR code with the device's camera, and it's paired right away.
- Or open the address in the device's browser and type the code. The code changes every minute, and the previous one keeps working for another minute.

Codes only work while that popup is open in M³. After 5 wrong codes in a minute, a device has to wait a minute, and M³ warns you if someone keeps trying. A paired device is remembered on this computer, and connects by itself next time. The same popup lists the paired devices, which are connected now, and lets you rename them or forget one, which disconnects it at once. A device that hasn't connected for 90 days is forgotten.

With **Show the pairing screen before each meeting** on, M³ opens this popup by itself on meeting days, after the Zoom steps and the song check, unless a paired device has already connected that day.

On an iPad or iPhone, a remote view added to the Home Screen keeps its own data apart from Safari: pair it from there, by typing the code.

**Default**: `true` (show before each meeting)

### Port and Network {#remote-view-port}

<!-- **Settings**: `remoteViewPort` -->

The network port the remote view is served on. Change it only if another program already uses it. The addresses to open on the device are listed under this setting, with a copy button, the one this computer is on the network with first (not that of a virtual adapter, such as WSL's, a virtual machine's or a VPN's).

Se a página abrir neste computador mas não no tablet, é provável que a Firewall do Windows a esteja a bloquear. O Windows pergunta uma vez se o M³ pode aceitar ligações e, se essa pergunta foi fechada sem resposta, ou se o M³ só foi autorizado em redes privadas enquanto a rede do computador é pública, continua a bloquear a página sem voltar a perguntar. No Windows, o M³ avisa disso por baixo dos endereços, e **Permitir na Firewall do Windows** deixa passar a página depois de o Windows pedir a autorização de um administrador. A versão da Microsoft Store permite-o quando é instalada.

**Default**: `8787`

## Integrações {#integrations}

Esta categoria também contém as definições da [pasta partilhada](#settings-guide-folder-monitoring), para adicionar multimédia do Dropbox, OneDrive, iCloud Drive ou Google Drive.

### Integração com o Zoom {#settings-guide-zoom-integration}

#### Ativar o Zoom {#enable-zoom}

<!-- **Setting**: `zoomEnable` -->

Ativar as funcionalidades de integração com as reuniões do Zoom.

**Predefinição**: `false`

#### Atalho para Partilha de Ecrã {#screen-share-shortcut}

<!-- **Setting**: `zoomScreenShareShortcut` -->

Atalho de teclado para iniciar a partilha de ecrã do Zoom.

**Predefinição**: Nenhuma

#### Focar Automaticamente a Janela de Multimédia {#zoom-auto-focus-media-window}

<!-- **Setting**: `zoomAutoFocusMediaWindow` -->

Focar automaticamente a janela de multimédia após o início da partilha de ecrã no Zoom. Normalmente, isto não é necessário, mas pode ajudar em alguns sistemas se a janela de multimédia perder frequentemente o foco depois de a partilha de ecrã começar.

**Predefinição**: `false`

### Gestor de Reuniões do Zoom {#zoom-meeting-manager}

O Gestor de Reuniões do Zoom (beta, só no Windows) controla por si a aplicação de computador do Zoom em cada reunião. O seu assistente de configuração, proposto quando o ativa, acompanha-o em cada automatização.

#### Enquanto o M³ Controla o Zoom {#zoom-meeting-manager-overlay}

<!-- **Setting**: `zoomCancelAutomationShortcut` -->

O Zoom não oferece uma interface de automatização adequada, por isso o M³ controla a aplicação do Zoom através da sua interface de acessibilidade, que funciona sem mexer o rato, mesmo quando o Zoom oculta a barra de ferramentas. Mesmo assim, o Zoom traz a sua janela para a frente por um momento quando o M³ carrega nos botões, e o rato só se mexe como último recurso, se o Zoom ignorar todas as outras formas. Sempre que o M³ controla o Zoom, cobre a sua própria janela com um aviso "O M³ está a controlar o Zoom", que indica o que está a acontecer, com um botão **Cancelar esta automatização**. O mesmo aviso aparece durante as verificações do assistente de configuração e o autoteste. Um atalho de teclado global (por predefinição, `Ctrl+Alt+Escape`), ativo apenas enquanto uma automatização está em curso, cancela-a a partir de qualquer lado, mesmo quando o Zoom tem o foco. O cancelamento para o M³ de imediato; o Zoom pode então ficar a meio do processo, por isso verifique-o.

**Predefinição**: `Ctrl+Alt+Escape`

#### Auxiliar de Mãos Levantadas {#zoom-meeting-manager-hand-alert}

<!-- **Settings**: `zoomMeetingManagerHandAlert` -->

During a meeting, M³ watches Zoom's participants list for raised hands, every second. While you share in Zoom, Zoom hides its meeting window and the list with it: M³ then opens the list in a window of its own from Zoom's share toolbar, to keep reading it. Quando alguém levanta a mão, uma notificação no M³ permite-lhe **ligar o som** desse participante com um clique e, quando terminar de falar, **voltar a silenciá-lo e baixar-lhe a mão** com outro. O botão do Zoom na ilha de ações mostra a lista das mãos levantadas, com os mesmos botões. Cada ação vai para a linha desse participante no Zoom, pelo seu nome exato; se dois participantes tiverem o mesmo nome, o M³ não mexe em nenhum deles.

Se o [temporizador da reunião](#meeting-timer) estiver ativado, aparece também uma mão grande com o nome do participante na janela do temporizador, para o presidente, e um botão **Alerta de mão levantada** nas janelas pop-up do temporizador e do Zoom mostra-a manualmente. Esta parte precisa da janela do temporizador; as notificações e os botões funcionam sem ela.

O Zoom assinala as mãos levantadas na sua própria língua, por isso o M³ tem primeiro de aprender como: com a reunião aberta no Zoom, clique em **Identificar como o Zoom assinala as mãos levantadas**. O M³ levanta a sua própria mão, lê como o Zoom a assinala na lista de participantes e qual a opção do menu que a baixa, e depois baixa-a novamente. O assistente de configuração também propõe este passo.

**Predefinição**: `false`

#### Disposição das Janelas {#zoom-meeting-manager-window-layout}

<!-- **Setting**: `zoomMeetingManagerWindowLayout` -->

O M³ pode colocar a janela da reunião do Zoom, e a sua própria janela principal, onde quiser nos seus ecrãs. O assistente de configuração pergunta onde em dois passos, que o botão **Escolher a disposição** aqui volta a abrir a qualquer momento:

1. Num mapa dos seus ecrãs, tal como estão dispostos, escolha o ecrã para a reunião do Zoom. O ecrã ocupado pela janela de multimédia nunca é proposto. Se o ecrã do Zoom não for aquele em que está o M³, escolha se o Zoom fica com o ecrã só para si ou se o partilha com o M³ (nesse caso, o M³ também passa para lá).
2. Num desenho desse ecrã com a sua forma real, arraste o divisor para o repartir entre o M³ e o Zoom. O divisor encaixa nas proporções habituais (metade, um terço, um quarto, etc.); mantenha `Alt` premida para o arrastar livremente. O divisor nunca deixa uma janela mais pequena do que ela pode ficar: o Zoom precisa de mais espaço enquanto a lista de participantes está aberta. Num ecrã na vertical, as duas janelas ficam uma por cima da outra.

Assim que a reunião abre, o M³ abre a lista de participantes do Zoom, se o tiver pedido, e depois coloca as duas janelas no lugar. A partir daí, mantém o Zoom no seu lugar: quando o Zoom move ou redimensiona a sua janela por si próprio, depois de uma partilha de ecrã ou quando a lista de participantes abre ou fecha, o M³ volta a colocá-lo no lugar. Se mover ou redimensionar o Zoom manualmente, o M³ deixa-o onde o colocou até à reunião seguinte. Sempre que o M³ move o Zoom por si próprio, uma notificação indica-o, com dois botões caso isso atrapalhe: **Não mexer no Zoom** para-o até o M³ ser reiniciado, e **Desativar** desativa a disposição das janelas até a voltar a ativar aqui. Quando são ligados ou desligados ecrãs, o M³ volta a organizar as janelas; se o ecrã do Zoom já não estiver disponível, o Zoom partilha o ecrã do M³ e o M³ informa-o disso.

Enquanto o Zoom partilha a janela de multimédia, oculta a sua própria janela da reunião, incluindo a lista de participantes. Com a opção **Mostrar a lista de participantes durante a partilha** ativada, o M³ abre então a lista de participantes do Zoom numa janela própria, no lugar do Zoom, para que continue a ver quem levanta a mão para comentar. Se a fechar, fica fechada até à partilha seguinte; o Zoom fecha-a por si próprio quando a partilha termina, e a janela da reunião volta ao seu lugar.

Com a opção **Meeting window view** do Zoom definida como **Dual window** (**Use dual monitors** nas versões mais antigas do Zoom), o Zoom abre uma segunda janela (que mostra o ecrã partilhado ou o orador). O M³ coloca-a em ecrã inteiro no ecrã da janela de multimédia, por trás da janela de multimédia: oculte a janela de multimédia para a mostrar, por exemplo para ver os participantes.

Quando a opção **Ajustá-las com o Windows** está ativada, o M³ ajusta as duas janelas lado a lado com o próprio ajuste do Windows, como se as tivesse arrastado para as extremidades do ecrã, para que, ao arrastar a margem entre elas, ambas sejam redimensionadas. Para isso, o M³ traz cada janela para a frente por um momento.

O botão **Organizar janelas** na janela pop-up do Zoom volta a colocar tudo no lugar a qualquer momento. A disposição das janelas é guardada por computador, uma vez que depende dos seus ecrãs.

**Predefinição**: desativada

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
