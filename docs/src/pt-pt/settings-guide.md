# Guia de Definições {#settings-guide}

Este guia completo explica todas as definições disponíveis no M³, organizadas por categoria. Compreender estas definições vai ajudá-lo a configurar o M³ para que funcione perfeitamente de acordo com as necessidades da sua congregação.

A maioria das definições pertence ao perfil que está a utilizar. As poucas definições assinaladas com **Todos os perfis** nas definições do M³ são partilhadas por todos os perfis: alterar uma delas altera-a em todos os perfis.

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

### Variante Local da Língua {#local-language-variant}

<!-- **Setting**: `langVariant` -->

Alguns vídeos também estão disponíveis numa variante regional da língua da multimédia, como o francês canadiano para o francês. Esta definição escolhe essa variante e só aparece quando a língua da multimédia tem uma.

Quando um vídeo está disponível na variante, o M³ usa essa versão se tiver a mesma duração da habitual: é então o mesmo filme, com a sua própria banda sonora. Se as duas não tiverem a mesma duração, a versão da variante pode ser uma edição mais antiga ou mais recente do vídeo, por isso o M³ mantém a habitual e assinala o vídeo na lista de multimédia com um botão laranja. Clique nele para comparar ambas as versões lado a lado, com imagens retiradas de ambas nos mesmos momentos, e escolher a que usar. O M³ lembra-se dessa escolha para o vídeo.

Quando a versão local é o mesmo filme (ou escolhida manualmente), o M³ procura-a primeiro, depois a língua da multimédia e depois a língua secundária da multimédia. Caso contrário, o M³ procura primeiro na língua da multimédia, depois na variante e depois na língua secundária da multimédia.

**Opções**: Automático, uma das variantes da língua da multimédia ou Nenhum. Automático escolhe a variante da região do computador, a partir do fuso horário e das definições regionais. A localização do computador não é procurada nem enviada para nenhum lugar.

**Predefinição**: Automático para novos perfis, Nenhum para perfis criados antes de esta definição existir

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

Depois de responder **Sim**, o M³ também pergunta que partes vão ser apresentadas a partir do Zoom e adiciona um passo **Ocultar janela de multimédia** e um passo **Mostrar janela de multimédia** à lista de multimédia para cada uma delas: consulte [Passos das Partes no Zoom](/user-guide#zoom-part-steps). Também pode [experimentar a configuração do Zoom](/zoom-display-setup-demo) no seu navegador.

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

### Exportação de Multimédia {#settings-guide-media-export}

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

O M³ cria dentro da pasta partilhada uma pasta para cada reunião futura, com a data da reunião como nome, no formato ano-mês-dia, seguida do dia da semana (por exemplo, `2026-03-25 Quarta`). Coloque fotografias, vídeos, ficheiros de áudio ou listas de reprodução da JW Library na pasta de uma reunião, e serão adicionados automaticamente à lista de multimédia dessa reunião. Para adicionar ficheiros para outro dia, crie uma pasta para esse dia, com o nome no mesmo formato. Tudo o resto que estiver na pasta partilhada é ignorado.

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

### Relógio {#timer-clock}

<!-- **Settings**: `timerClockShowAmPm`, `timerClockShowSeconds`, `timerClockSmallSeconds` -->

Escolha como o relógio mostra a hora, na janela do temporizador e na vista remota:

- **Mostrar a.m./p.m. no relógio**: mostra a.m. ou p.m. junto à hora. Desative para um relógio mais curto que mostra apenas a hora. Só está disponível quando o relógio usa o formato de 12 horas.
- **Mostrar os segundos no relógio**: mostra os segundos da hora, ou o ponteiro dos segundos no relógio analógico. O temporizador das partes e as contagens decrescentes mostram sempre os seus segundos.

Ambas estão ativadas por predefinição.

Quando os segundos são mostrados, **Mostrar os segundos mais pequenos** torna-os mais pequenos e esbatidos, elevados ao lado dos minutos, para que as horas e os minutos se destaquem. Esta opção está desativada por predefinição e não altera o relógio analógico.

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

O temporizador remoto passou a ser a [vista remota](#remote-view), com uma secção própria nas Definições: além do temporizador, pode mostrar a contagem decrescente para a reunião e as mãos levantadas no Zoom. Os perfis que tinham o temporizador remoto ativado têm a vista remota ativada, a mostrar o temporizador, na mesma porta. O tablet é emparelhado uma única vez com um código (consulte [Emparelhar Dispositivos](#remote-view-pairing)).

### Formatos de Apresentação do Temporizador {#timer-display-formats}

<!-- **Settings**: `timerTimeOfDayDisplay`, `timerCountdownDisplay`, `timerCountdownWarningIndicator` -->

Escolha formatos de apresentação analógicos ou digitais para a hora atual e para os temporizadores de contagem decrescente. O indicador de aviso da contagem decrescente pode fazer o anel analógico da contagem decrescente mudar para uma cor de aviso durante o último minuto.

O formato de contagem decrescente **Relógio analógico com arco de tempo** mostra o tempo restante de uma parte como um setor num mostrador de relógio analógico, do ponteiro dos minutos até ao fim previsto, para que, num relance, se veja tanto a hora atual como o tempo que falta. O tempo excedido aparece como um segundo setor, na cor de tempo excedido. Também se aplica à contagem decrescente antes da reunião e funciona no modo de contagem crescente.

### Contagem Decrescente para a Reunião e Estado do Horário {#meeting-countdown-and-schedule-status}

<!-- **Settings**: `timerEnableMeetingCountdown`, `timerMeetingCountdownMinutes`, `timerEnableMeetingAheadBehind` -->

Mostrar uma contagem decrescente antes das reuniões programadas e, opcionalmente, indicar se a reunião está adiantada ou atrasada em relação ao horário. A contagem decrescente para a reunião aparece apenas na janela do temporizador, não na janela de multimédia principal.

### Encurtar um Estudo que Comece com Atraso {#timer-shorten-late-studies}

<!-- **Setting**: `timerShortenLateStudies` -->

No modo de contagem decrescente, fazer a contagem do Estudo bíblico de congregação e do Estudo de A Sentinela até à hora prevista para o fim de cada um, para que um estudo que comece com atraso seja encurtado e a reunião possa mesmo assim terminar a horas. Por exemplo, um estudo que comece com 5 minutos de atraso fica com 25 minutos em vez de 30. Um estudo que comece à hora certa ou mais cedo mantém todo o seu tempo: nunca dura mais do que o previsto. As outras partes ficam sempre com todo o seu tempo.

Sem esta definição, um estudo fica com todo o seu tempo, por mais atrasado que comece, a não ser que altere a respetiva hora de fim na janela pop-up do temporizador. Uma hora de fim alterada aí é sempre usada, com esta definição ativada ou desativada.

**Predefinição**: `false`

### Aspeto do Temporizador e Tempo Excedido {#timer-appearance-and-overtime}

<!-- **Settings**: `timerBackgroundColor`, `timerTextColor`, `timerTextSize`, `timerOvertimeIndicator`, `timerOvertimeBackgroundColor`, `timerOvertimeTextColor`, `timerOvertimeAnimation`, `timerOvertimeShowAmountOnly` -->

Personalize o tamanho e as cores do texto do temporizador, e configure indicadores de tempo excedido, como cores alternativas, piscar e mostrar apenas o tempo excedido decorrido no modo de contagem crescente.

Para ter os algarismos o maior possível, defina **Tamanho do temporizador** como **Preencher a janela**. A hora, o temporizador das partes e a contagem decrescente ficam então tão grandes quanto a janela do temporizador permitir, seja qual for o tamanho dela.

## Vista Remota {#remote-view}

### Vista Remota {#remote-view-enable}

<!-- **Settings**: `remoteViewEnable`, `remoteViewShowTimer`, `remoteViewShowCountdown`, `remoteViewCountdownMinutes`, `remoteViewShowHands`, `remoteViewHandsAsList`, `remoteViewKeepAwake` -->

Quando esta opção está ativada, o M³ disponibiliza um ecrã só de leitura na sua rede local para um tablet ou telemóvel na tribuna, para que o orador veja o tempo sem que este apareça no ecrã da congregação nem na partilha do Zoom. Todos os controlos continuam no M³, e só os [dispositivos emparelhados](#remote-view-pairing) o podem ver.

O que mostra tem uma definição própria para cada parte:

- **Mostrar o temporizador da reunião**: a parte que está a ser cronometrada, o tempo restante e o tempo excedido, durante a reunião. Só é proposto quando o temporizador da reunião está ativado.
- **Mostrar a contagem decrescente para a reunião**: antes da reunião, uma contagem decrescente até à hora de início, de acordo com o horário das reuniões. **Iniciar a contagem decrescente estes minutos antes** define quando aparece.
- **Mostrar as mãos levantadas no Zoom**: os participantes do Zoom com a mão levantada, pela ordem em que a levantaram (Windows). Fica a cinzento até o [auxiliar de mãos levantadas](#zoom-meeting-manager-hand-alert) do Gestor de Reuniões do Zoom estar ativado, com uma ligação para a definição que é preciso ativar primeiro.
- **Mostrar sempre as mãos levantadas numa lista**: mostra essas mãos levantadas na lista numerada ao lado do temporizador, mesmo sem a **Disposição de foco** e sem uma imagem ou um vídeo, em vez da mão amarela grande e da linha de nomes. Está desativada por defeito. Só é proposta quando **Mostrar as mãos levantadas no Zoom** está ativada e a **Disposição de foco**, que as lista sempre, está desativada.
- **Mostrar a janela de multimédia** (beta): as imagens e os vídeos que a janela de multimédia mostra (consulte [Janela de Multimédia](#remote-view-media)).

Quando não há mais nada para mostrar, o ecrã mostra a hora atual. Com a opção **Manter o ecrã ligado** (ativada por predefinição), a página mantém o ecrã do dispositivo ligado enquanto está aberta, para que um tablet na tribuna não bloqueie nem escureça a meio de uma parte. Esta opção define-se aqui, no M³, e não no dispositivo. Quando o navegador não o permite no endereço HTTP simples da página, a página reproduz um vídeo sem som para manter o ecrã ligado.

**Predefinição**: `false`; quando ativada, são mostrados o temporizador, a contagem decrescente (a partir de 10 minutos antes) e as mãos levantadas.

### Janela de Multimédia (Beta) {#remote-view-media}

<!-- **Settings**: `remoteViewShowMedia` -->

Mostra a imagem ou o vídeo que a janela de multimédia mostra, para que o orador veja o que a congregação vê, com o tempo restante de um vídeo. No caso de um cântico, mostra o título e o tempo restante. O temporizador passa para um cartão ao lado, com as mãos levantadas por baixo, e num telemóvel na vertical fica tudo empilhado. Quando não é mostrado mais nada, a multimédia ocupa o ecrã inteiro.

O próprio dispositivo reproduz o ficheiro, sem som, por isso este computador não tem trabalho extra: uma imagem acompanha o M³ quando é ampliada e movida, e um vídeo começa quando é realmente reproduzido na janela de multimédia e depois acompanha a posição e a velocidade do M³. O dispositivo acerta-se pelo relógio do M³ e mede o atraso da rede, para que um vídeo não fique atrasado o tempo que demora a lá chegar; uma pequena diferença é compensada com uma reprodução um pouco mais rápida ou mais lenta, e uma diferença de mais de meio segundo, com um salto. O M³ só avisa o dispositivo quando algo muda (reproduzir, pausar, parar, velocidade, salto para outro ponto) e verifica a posição do vídeo a cada 5 segundos. Um site em apresentação não é mostrado. Cada ficheiro só está acessível aos dispositivos emparelhados, num endereço criado para ele que deixa de funcionar quando o ficheiro deixa de ser mostrado. Um dispositivo que não consiga reproduzir o formato de um vídeo mostra, em vez dele, o título e o tempo restante.

**Predefinição**: `false`.

### Disposição de Foco {#remote-view-focus-layout}

<!-- **Settings**: `remoteViewFocusLayout` -->

Mostra o tempo num grande anel de progresso em vez do tempo simples: verde-azulado enquanto houver tempo de sobra, amarelo no último minuto e depois vermelho, com o tempo excedido (`+02:18`). As mãos levantadas aparecem ao lado, pela ordem em que foram levantadas, as quatro primeiras com o nome e as restantes num número, e cada nova mão faz piscar um aviso "Mão levantada" durante alguns segundos.

**Predefinição**: `true`

### Emparelhar Dispositivos {#remote-view-pairing}

<!-- **Settings**: `remoteViewPairBeforeMeeting`, `remoteViewPair` -->

Um tablet ou telemóvel tem de ser emparelhado uma vez antes de poder ver a vista remota; até lá, só vê um ecrã que pede um código. O botão da vista remota na ilha de ações (ou **Emparelhar um dispositivo**, aqui) abre a janela pop-up da vista remota, com um código QR, o endereço a abrir e um código de 6 dígitos:

- Leia o código QR com a câmara do dispositivo, e este fica emparelhado de imediato.
- Ou abra o endereço no navegador do dispositivo e escreva o código. O código muda a cada minuto, e o anterior continua a funcionar durante mais um minuto.

Os códigos só funcionam enquanto essa janela pop-up estiver aberta no M³. Depois de 5 códigos errados num minuto, um dispositivo tem de esperar um minuto, e o M³ avisa-o se alguém continuar a tentar. Um dispositivo emparelhado fica memorizado neste computador e liga-se sozinho da próxima vez. A mesma janela pop-up mostra a lista dos dispositivos emparelhados e dos que estão ligados neste momento, e permite mudar-lhes o nome ou esquecer um deles, o que o desliga de imediato. Um dispositivo que não se ligue há 90 dias é esquecido.

Com a opção **Mostrar o ecrã de emparelhamento antes de cada reunião** ativada, o M³ abre esta janela pop-up por si próprio nos dias de reunião, depois dos passos do Zoom e da verificação dos cânticos, exceto se um dispositivo emparelhado já se tiver ligado nesse dia.

Num iPad ou iPhone, uma vista remota adicionada ao ecrã principal guarda os seus próprios dados, separados do Safari: emparelhe-a a partir daí e escreva o código.

**Predefinição**: `true` (mostrar antes de cada reunião)

### Porta e Rede {#remote-view-port}

<!-- **Settings**: `remoteViewPort` -->

A porta de rede em que a vista remota é disponibilizada. Altere-a apenas se outro programa já a estiver a utilizar. Os endereços a abrir no dispositivo aparecem por baixo desta definição, com um botão para os copiar, e o primeiro é aquele com que este computador está ligado à rede (e não o de um adaptador virtual, como o do WSL, de uma máquina virtual ou de uma VPN).

Se a página abrir neste computador mas não no tablet, é provável que a Firewall do Windows a esteja a bloquear. O Windows pergunta uma vez se o M³ pode aceitar ligações e, se essa pergunta foi fechada sem resposta, ou se o M³ só foi autorizado em redes privadas enquanto a rede do computador é pública, continua a bloquear a página sem voltar a perguntar. No Windows, o M³ avisa disso por baixo dos endereços, e **Permitir na Firewall do Windows** deixa passar a página depois de o Windows pedir a autorização de um administrador. A versão da Microsoft Store permite-o quando é instalada.

**Predefinição**: `8787`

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

Durante uma reunião, o M³ vigia a lista de participantes do Zoom a cada segundo, para detetar mãos levantadas. Enquanto partilha no Zoom, o Zoom oculta a janela da reunião e, com ela, a lista: o M³ abre então a lista numa janela própria, a partir da barra de ferramentas de partilha do Zoom, para continuar a lê-la. Quando alguém levanta a mão, uma notificação no M³ permite-lhe **ligar o som** desse participante com um clique e, quando terminar de falar, **voltar a silenciá-lo e baixar-lhe a mão** com outro. O botão do Zoom na ilha de ações mostra a lista das mãos levantadas, com os mesmos botões. Cada ação vai para a linha desse participante no Zoom, pelo seu nome exato; se dois participantes tiverem o mesmo nome, o M³ não mexe em nenhum deles.

Se o [temporizador da reunião](#meeting-timer) estiver ativado, aparece também uma mão grande com o nome do participante na janela do temporizador, para o presidente, e um botão **Alerta de mão levantada** nas janelas pop-up do temporizador e do Zoom mostra-a manualmente. Esta parte precisa da janela do temporizador; as notificações e os botões funcionam sem ela.

O Zoom assinala as mãos levantadas na sua própria língua, por isso o M³ tem primeiro de aprender como: com a reunião aberta no Zoom, clique em **Abrir o assistente de configuração** e depois, no passo das mãos levantadas, em **Levantar e baixar a minha mão**. O M³ levanta a sua própria mão, lê como o Zoom a assinala na lista de participantes e qual a opção do menu que a baixa, e depois baixa-a novamente.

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

### Integração com o OBS Studio {#settings-guide-obs-integration}

#### Ativar o OBS {#enable-obs}

<!-- **Setting**: `obsEnable` -->

Ativar a integração com o OBS Studio para a troca automática de cenas.

**Predefinição**: `false`

:::warning Nota Importante

**Configuração de Áudio Necessária**: A integração com o OBS Studio trata apenas da partilha de ecrã. O áudio da multimédia do M³ **não é transmitido automaticamente** aos participantes do Zoom quando se utiliza o OBS Studio. Tem de configurar as definições Original Audio do Zoom ou usar "Share Computer Sound" para garantir que os participantes da reunião ouvem a multimédia. Consulte o [Guia do Utilizador](/user-guide#audio-configuration) para ver instruções detalhadas de configuração do áudio.

**Nota**: A integração com o Zoom utiliza a partilha de ecrã nativa do Zoom, que lida com o áudio de forma mais fluida do que a integração com o OBS Studio.

:::

#### Porta do OBS {#obs-port}

<!-- **Setting**: `obsPort` -->

O número da porta para a ligação ao WebSocket do OBS Studio.

**Predefinição**: Nenhuma

#### Palavra-passe do OBS {#obs-password}

<!-- **Setting**: `obsPassword` -->

A palavra-passe da ligação ao WebSocket do OBS Studio.

**Predefinição**: Nenhuma

#### Cenas do OBS {#obs-scenes}

Configure as cenas do OBS a utilizar para cada finalidade:

- **Cena da Câmara**: Cena que mostra a câmara/tribuna
- **Cena de Multimédia**: Cena para mostrar a multimédia
- **Cena de Imagens**: Cena para mostrar imagens (por exemplo, uma cena PIP que mostra a multimédia e o orador em simultâneo)

#### Opções Avançadas do OBS {#obs-advanced-options}

- **Não Partilhar Imagens Automaticamente**: Adiar a partilha de imagens no OBS até ser acionada manualmente
- **Alternância Rápida**: Ativar a alternância rápida para ligar/desligar a integração com o OBS
- **Mudar de Cena Após a Multimédia**: Voltar automaticamente à cena anterior depois da multimédia
- **Lembrar a Cena Anterior**: Lembrar e repor a cena anterior
- **Ocultar Ícones**: Ocultar os ícones relacionados com o OBS na interface
- **Controlos de Gravação**: Mostrar controlos para iniciar e parar a gravação do OBS a partir do M³

:::warning Nota Importante

**Configuração de Áudio Necessária**: A integração com o OBS Studio trata apenas da troca de vídeo/cenas. O áudio da multimédia do M³ **não é transmitido automaticamente** para o Zoom nem para o OBS. A transmissão de vídeo funciona como uma câmara virtual sem som, tal como uma webcam. Tem de configurar as definições Original Audio do Zoom ou usar "Share Computer Sound" para garantir que os participantes da reunião ouvem a multimédia. Consulte o [Guia do Utilizador](/user-guide#audio-configuration) para ver instruções detalhadas de configuração do áudio.

**Alternativa**: Pondere usar antes a integração com o Zoom, uma vez que esta utiliza a partilha de ecrã nativa do Zoom, que lida com o áudio de forma mais fluida.

:::

### Eventos Personalizados {#custom-events}

#### Ativar os Eventos Personalizados {#enable-custom-events}

<!-- **Setting**: `enableCustomEvents` -->

Ativar atalhos personalizados que são acionados quando é detetado um evento específico (por exemplo, quando a multimédia é reproduzida, posta em pausa ou parada).

**Predefinição**: `false`

#### Atalhos dos Eventos Personalizados {#custom-event-shortcuts}

##### Atalho de Reprodução da Multimédia {#custom-event-media-play-shortcut}

<!-- **Setting**: `customEventMediaPlayShortcut` -->

Atalho acionado quando a multimédia é reproduzida.

**Predefinição**: Nenhuma

##### Atalho de Pausa da Multimédia {#custom-event-media-pause-shortcut}

<!-- **Setting**: `customEventMediaPauseShortcut` -->

Atalho acionado quando a multimédia é posta em pausa.

**Predefinição**: Nenhuma

##### Atalho de Paragem da Multimédia {#custom-event-media-stop-shortcut}

<!-- **Setting**: `customEventMediaStopShortcut` -->

Atalho acionado quando a multimédia é parada.

**Predefinição**: Nenhuma

##### Atalho do Último Cântico {#custom-event-last-song-shortcut}

<!-- **Setting**: `customEventLastSongShortcut` -->

Atalho acionado quando o último cântico é reproduzido durante uma reunião.

**Predefinição**: Nenhuma

### Gravações da Reunião {#meeting-recordings}

#### Ativar a Integração com uma Aplicação de Gravação Externa {#enable-external-recording-app-integration}

<!-- **Setting**: `recordingEnable` -->

Permitir que o M³ controle uma aplicação de gravação à parte através de atalhos de teclado. Isto não grava dentro do M³; envia os atalhos configurados quando carrega em **Iniciar Gravação** ou **Parar Gravação** na janela pop-up Gravações da reunião.

Esta opção fica oculta quando os controlos de gravação do OBS estão ativados. Se utiliza o OBS Studio, use antes os controlos de gravação do OBS na integração com o OBS.

**Predefinição**: `false`

#### Atalhos e Pasta de Gravação {#recording-shortcuts-and-folder}

<!-- **Settings**: `recordingStartShortcut`, `recordingStopShortcut`, `recordingFolder` -->

Configure o atalho de teclado que inicia a gravação, o atalho opcional que a para e a pasta onde a aplicação externa guarda as gravações. Se não for indicado um atalho para parar, o M³ volta a usar o atalho de início. Quando é configurada uma pasta, o M³ mostra um botão para a abrir.

## Interface e Atalhos {#interface-shortcuts}

### Atalhos de Teclado {#settings-guide-keyboard-shortcuts}

#### Ativar os Atalhos de Teclado {#enable-keyboard-shortcuts}

<!-- **Setting**: `enableKeyboardShortcuts` -->

Ativar atalhos de teclado personalizáveis para controlar a multimédia.

**Predefinição**: `false`

#### Atalhos de Controlo da Multimédia {#media-control-shortcuts}

Configure atalhos para a reprodução de multimédia:

- **Janela de Multimédia**: Abrir/fechar a janela de multimédia
- **Multimédia Anterior**: Ir para o item multimédia anterior
- **Multimédia Seguinte**: Ir para o item multimédia seguinte
- **Pausar/Retomar**: Pausar ou retomar a reprodução da multimédia
- **Parar Multimédia**: Parar a reprodução da multimédia
- **Alternar Música**: Ligar/desligar a música de fundo

### Botão Adicionar Mais Multimédia {#add-more-media-button}

#### Secções com um Botão Adicionar Multimédia {#add-media-button-sections}

<!-- **Setting**: `addMediaButtonSections` -->

Escolha as secções da reunião que mostram um botão próprio para adicionar a sua própria multimédia, além do botão "Adicionar multimédia" da barra de ferramentas superior, que funciona sempre para todas as secções.

**Predefinição**: Discurso público, Viver como Cristãos, Visita do superintendente de circuito e secções personalizadas

#### Botão Adicionar Multimédia Compacto {#compact-add-media-button}

<!-- **Setting**: `compactAddMediaButton` -->

Mostrar apenas um ícone no botão "Adicionar mais multimédia"/"Adicionar um cântico" nos cabeçalhos das secções. Quando esta opção está desativada, o botão também mostra texto ao lado do ícone se houver espaço suficiente.

**Predefinição**: `true`

### Alça de Arrastar da Multimédia {#media-drag-handle}

#### Mostrar a Alça de Arrastar {#show-media-drag-handle}

<!-- **Setting**: `showMediaDragHandle` -->

Mostrar uma pequena alça em cada item multimédia para o arrastar e mudar a ordem. Os itens multimédia podem sempre ser reordenados ao arrastá-los a partir de qualquer ponto; isto só determina se o ícone da alça é mostrado.

**Predefinição**: `true`

### Notas de Multimédia {#media-notes}

#### Notas nos Itens Multimédia {#enable-media-item-notes}

<!-- **Setting**: `enableMediaItemNotes` -->

Adicione uma nota curta a qualquer item multimédia, com **Adicionar uma nota** no respetivo menu: por exemplo, a palavra ou a frase que o orador vai usar como deixa para mostrar uma imagem ou um vídeo durante o discurso público. A nota aparece por baixo do nome do item, apenas no M³. Nunca é mostrada na janela de multimédia nem na vista remota, nunca é usada nos nomes dos ficheiros exportados e nunca é incluída nos relatórios de erros. O nome do próprio item mantém-se igual. Desativar esta definição oculta as notas sem as eliminar.

**Predefinição**: `false`

### Imagens com Zoom {#image-zoom-pan}

Depois de fazer zoom numa imagem, arrastar a respetiva miniatura desloca a imagem. Estas definições ajudam a deslocá-la exatamente na horizontal ou na vertical, o que é difícil de acertar ao arrastar, sobretudo quando o zoom é grande. Consulte [Zoom e Deslocamento](/user-guide#zoom-pan).

#### Mostrar Setas nas Imagens com Zoom {#show-image-pan-buttons}

<!-- **Setting**: `showImagePanButtons` -->

Mostrar botões de seta no canto superior direito da miniatura de uma imagem com zoom, enquanto passa o rato por cima dela, para deslocar a imagem em linha reta: para cima, para baixo, para a esquerda ou para a direita. Clique numa seta para deslocar a imagem um pouco ou mantenha-a premida para que continue a deslocar-se. Também continua a ser possível arrastar a miniatura. As setas também aparecem sobre uma imagem com zoom na [vista Preparar](/user-guide#prepare-media).

**Predefinição**: `false`

#### Manter a Tecla Shift Premida para Deslocar Imagens com Zoom em Linha Reta {#enable-image-pan-axis-lock}

<!-- **Setting**: `enableImagePanAxisLock` -->

Enquanto arrasta a miniatura de uma imagem com zoom, mantenha a tecla Shift premida para deslocar a imagem só na horizontal ou só na vertical, consoante a direção em que mais a arrastou desde que começou a arrastar. Solte a tecla Shift para voltar a deslocá-la livremente. Shift + clique continua a selecionar um intervalo de itens multimédia, e Shift + roda do rato continua a fazer zoom. Funciona da mesma forma quando arrasta uma imagem na [vista Preparar](/user-guide#prepare-media).

**Predefinição**: `false`

### Anular {#undo}

#### Anular Alterações na Lista de Multimédia {#enable-media-list-undo}

<!-- **Setting**: `enableMediaListUndo` -->

Depois de ocultar, eliminar ou mover itens multimédia, o M³ mostra durante alguns segundos uma notificação com um botão **Anular**. Mover inclui arrastar itens para uma nova ordem ou para outra secção, **Mover para a secção**, **Mover para cima**/**Mover para baixo** e **Repor a ordem**.

Também pode premir Ctrl+Z (Cmd+Z num Mac) na lista de multimédia para anular as suas alterações recentes, uma de cada vez, até às últimas 20. As alterações podem ser anuladas até passar para outro dia ou mudar de perfil. Num campo de texto, Ctrl+Z continua a anular o que escreveu, como habitualmente. Se atribuiu Ctrl+Z a um dos [atalhos de teclado](#settings-guide-keyboard-shortcuts) do M³, esse atalho tem prioridade: use antes o botão **Anular**.

Se a lista de multimédia tiver mudado entretanto, por exemplo porque a multimédia de uma reunião foi atualizada e um item que seria reposto já não existe, o M³ indica que a alteração já não pode ser anulada e deixa a lista como está.

**Predefinição**: `false`

### Ações Rápidas Antes/Depois da Reunião {#before-after-meeting-quick-actions}

#### Mostrar as Ações Rápidas da Reunião {#enable-meeting-quick-actions}

<!-- **Setting**: `enableMeetingQuickActions` -->

Mostrar um painel antes da reunião e um painel depois da reunião, com controlos úteis (música de fundo, gravação) e uma lista de verificação personalizável para cada um.

**Predefinição**: `true`

As categorias e as tarefas da lista de verificação dos painéis de antes e de depois da reunião são geridas nesta mesma secção das definições: adicione, mude o nome, reordene ou elimine categorias e tarefas, conforme as necessidades da sua congregação.

## Avançado {#advanced-settings}

### Transferência das Definições do Perfil {#profile-settings-transfer}

Exportar as definições do perfil atual para um ficheiro JSON ou importar um ficheiro de definições de perfil exportado anteriormente. A importação substitui as definições do perfil atual.

### Hora certa {#correct-time}

<!-- **Setting**: `correctClock` -->

Se o relógio deste computador estiver atrasado ou adiantado entre 30 segundos e 15 minutos, o M³ guia-se antes pela hora certa, que verifica online, e avisa-o. A contagem decrescente para a reunião, o temporizador da reunião, a música de fundo, as automatizações do Zoom e a vista remota seguem todos a hora certa. Não precisa de fazer nada, e o M³ nunca altera o relógio do computador.

Se o desvio for maior, a data, a hora ou o fuso horário não está bem definido: nesse caso, o M³ avisa-o e guia-se pelo relógio do computador. Sem ligação à Internet, o M³ também se guia pelo relógio do computador.

Esta definição é partilhada por todos os perfis, por isso está assinalada com **Todos os perfis**. Nas definições do M³, encontra-se no cartão **Preferências globais**.

**Predefinição**: `true`

### Zona de Perigo {#danger-zone}

:::warning Aviso

Estas definições só devem ser alteradas se compreender as suas consequências.

:::

A definição de aceleração gráfica abaixo é partilhada por todos os perfis, por isso está assinalada com **Todos os perfis**. Nas definições do M³, encontra-se no cartão **Preferências globais**.

#### Endereço do Site {#base-url}

<!-- **Setting**: `baseUrl` -->

Domínio base utilizado para descarregar as publicações e a multimédia.

**Predefinição**: `jw.org`

#### Aceleração Gráfica {#disable-hardware-acceleration}

<!-- **Setting**: `graphicsMode` -->

Escolha a forma como o M³ utiliza a GPU neste computador. Esta é uma definição para todo o computador, e não por perfil, e a sua alteração requer um reinício. É seguro alterá-la: escolha o modo que funciona melhor neste computador.

**Opções**:

- **Aceleração total**: tudo é desenhado e descodificado pela GPU. O melhor desempenho; utilize esta opção, a menos que surjam problemas gráficos.
- **Interface de software, vídeo por hardware**: a interface é desenhada pela CPU, enquanto a descodificação e a apresentação de vídeo permanecem na GPU. Mantém o vídeo fluido, mas o deslocamento e a movimentação de janelas podem ficar mais lentos. É a solução recomendada para falhas gráficas, cintilação ou ecrãs pretos.
- **Tudo em software**: nenhuma utilização da GPU. A opção mais lenta para vídeo; utilize-a apenas se os outros modos continuarem a mostrar problemas.

**Predefinição**: Aceleração total

#### Ocultar o Lembrete de Aceleração de Hardware {#suppress-hardware-acceleration-reminder}

<!-- **Setting**: `suppressHardwareAccelerationReminder` -->

Ocultar o lembrete de que um modo gráfico de software está ativo. O lembrete remete para a definição gráfica, onde a aceleração pode voltar a ser ativada.

**Predefinição**: `false`

#### Desativar o Download de Multimédia {#disable-media-fetching}

<!-- **Setting**: `disableMediaFetching` -->

Desativar completamente os downloads automáticos de multimédia. Utilize esta opção apenas em perfis que vão ser usados para eventos especiais ou outras configurações personalizadas.

**Predefinição**: `false`

## Sugestões para uma Configuração Ideal {#configuration-tips}

### Para Novos Utilizadores {#new-users}

1. Comece pelo assistente de configuração para configurar as definições básicas
2. Ative "Ativar reprodução de multimédia" para aceder às funcionalidades de apresentação
3. Configure corretamente o horário das reuniões
4. Configure a integração com o OBS se tiver reuniões híbridas

### Para Utilizadores Avançados {#advanced-users}

1. Use uma pasta partilhada para adicionar multimédia do armazenamento na nuvem, como o Dropbox ou o OneDrive
2. Ative a exportação automática de multimédia para ter uma cópia de segurança
3. Configure atalhos de teclado para trabalhar de forma eficiente
4. Configure a integração com o Zoom para a partilha de ecrã automática

### Otimização do Desempenho {#performance-optimization}

1. Armazene em cache os ficheiros de vídeo dos cânticos para um melhor desempenho
2. Use a resolução máxima adequada às suas necessidades
3. Configure a limpeza automática da cache para gerir o espaço no disco
4. Pondere usar a definição de ligação de dados limitada se tiver pouca largura de banda

### Resolução de Problemas {#settings-guide-troubleshooting}

- Se a multimédia não estiver a ser descarregada, verifique as definições do horário das reuniões
- Se a integração com o OBS não estiver a funcionar, verifique as definições da porta e da palavra-passe
- Se o desempenho estiver lento, experimente ativar a cache extra ou reduzir a resolução
- Se tiver problemas com as línguas, verifique as definições da língua da interface e da língua da multimédia
- Se os participantes do Zoom não ouvirem o áudio da multimédia, configure as definições Original Audio do Zoom ou use "Share Computer Sound"
- **Dica**: Pondere usar a integração com o Zoom em vez do OBS Studio, para um tratamento do áudio mais simples
