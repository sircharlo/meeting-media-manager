<!-- markdownlint-disable no-duplicate-heading -->

# Novidades

Para obter a lista completa das mudanças entre versões, consulte nosso arquivo CHANGELOG.md no GitHub.

## PRÓXIMA VERSÃO

### ✨ Novos Recursos

- ✨ **Gerenciador de Reuniões do Zoom**: Abra a reunião, compartilhe mídia, ligue e desligue o microfone e a câmera, desative o áudio de todos e responda às mãos levantadas no Zoom também no macOS, em qualquer idioma que o Zoom esteja, com a ajuda do assistente de configuração. O layout das janelas continua disponível só no Windows. _(beta)_
- ✨ **Temporizador da reunião**: As partes da reunião do meio de semana vêm da apostila da semana, com seus títulos, sua quantidade e suas durações, em vez de perguntar quantas partes cada seção tem. As durações e as quantidades de partes mudadas à mão são mantidas.
- ✨ **Lista de mídias**: As mídias da reunião do meio de semana são agrupadas sob o título e a duração da parte da apostila a que pertencem. Cada parte, incluindo o Estudo bíblico de congregação, tem a cor da sua seção, e as mídias usadas em várias partes aparecem em cada uma delas.
- ✨ **Lista de mídias**: As imagens do Estudo de A Sentinela são agrupadas sob os parágrafos a que pertencem, como as partes da reunião do meio de semana. As imagens que não pertencem a nenhum parágrafo, como as de um quadro, ficam em **Quadros e outras mídias**.
- ✨ **Lista de mídias**: O Estudo de A Sentinela usa a cor do artigo da semana, como na revista.
- ✨ **Partes pelo Zoom**: Uma parte apresentada pelo Zoom aparece na TV com um só botão ao lado do título dela na lista de mídias, **Mostrar Zoom na TV**, e o mesmo botão traz a janela de mídia de volta. Ele substitui as etapas **Ocultar janela de mídia** e **Mostrar janela de mídia**. Depois que o Zoom é configurado no M³, todas as partes têm o botão, mesmo sem mídias; no discurso público e no Estudo de A Sentinela, ele fica ao lado do título da seção.
- ✨ **Partes pelo Zoom**: Enquanto a TV mostra o Zoom, uma barra laranja na parte de baixo da janela indica a parte e há quanto tempo ela está na TV, com um botão para trazer a janela de mídia de volta.

## v26.12.5

### ✨ Novos Recursos

- ✨ **OBS Studio e Zoom**: Uma nova configuração, **Compartilhar imagens pelo OBS Studio e vídeos pelo Zoom**, permite que as duas integrações trabalhem juntas quando ambas estão configuradas: as imagens são exibidas no Zoom pela cena de imagens ou de mídia do OBS Studio, enquanto os vídeos e as outras mídias são compartilhados diretamente no Zoom e o OBS Studio permanece na sua cena de câmera. Ela vem desativada por padrão, em OBS Studio, nas Configurações.
- ✨ **Visualização remota**: Uma nova configuração, **Sempre mostrar as mãos levantadas em uma lista**, mantém o tempo todo os participantes do Zoom que estão com a mão levantada na lista numerada ao lado do temporizador, em vez da mão amarela grande e da linha de nomes, mesmo sem o Layout de foco e sem uma imagem ou um vídeo. Ela vem desativada por padrão, em Configurações, em Visualização remota.
- ✨ **Variante local do idioma**: Use a versão regional de um vídeo quando o site oficial tiver uma, como o francês canadense para uma congregação francesa no Canadá. O M³ a usa quando tem a mesma duração da versão habitual, já que então é o mesmo filme com sua própria trilha sonora. Se a duração for diferente, é um filme diferente: o M³ mantém a versão habitual e marca o vídeo na lista de mídias. Esse botão abre uma comparação lado a lado das duas versões, com imagens dos dois nos mesmos momentos, para escolher qual usar. A nova configuração **Variante local do idioma**, abaixo do idioma de mídia, escolhe a variante a partir do fuso horário e das configurações regionais do computador, sem consultar a localização. Ela vem ativada para novos perfis. Os perfis existentes a mantêm desativada, e o M³ a sugere quando a região deles tem uma variante. O navegador de vídeos também marca os vídeos disponíveis na variante local.
- ✨ **Temporizador da reunião**: Uma nova configuração, **Encurtar um estudo que começar atrasado**, faz a contagem regressiva do Estudo bíblico de congregação e do Estudo de A Sentinela até o horário programado para o fim de cada um, para que um estudo que começar atrasado seja encurtado e a reunião ainda possa terminar na hora. Um estudo nunca fica com mais tempo do que o planejado. Ela vem desativada por padrão, em Configurações, em Temporizador da reunião.
- ✨ **Etapas das partes no Zoom**: Adicione uma etapa **Ocultar janela de mídia** e uma etapa **Mostrar janela de mídia** à lista de mídias para cada parte apresentada pelo Zoom. Clique na primeira quando a parte começar, para a TV mostrar o Zoom, e na segunda quando a parte terminar. Quando o M³ pergunta antes de uma reunião se alguém vai participar pelo Zoom, responder **Sim** leva a uma escolha de partes, com seleções rápidas para as partes habituais e para todas as designações de estudante, e espaço para partes personalizadas. Para uma parte do meio de semana cuja seção tem outras partes, o M³ pergunta quais mídias pertencem a ela e coloca as etapas da parte em volta dessas mídias. As etapas do discurso público ficam depois do cântico inicial, em volta das mídias do discurso. As etapas podem ser arrastadas para qualquer lugar, mas a etapa **Mostrar janela de mídia** de uma parte sempre fica depois da etapa **Ocultar janela de mídia** da mesma parte, e cada uma mostra o que o clique nela coloca na TV: quem apresenta a parte no Zoom ou a janela de mídia. As partes são numeradas como na apostila. Mude as partes em qualquer dia em **Adicionar mídia** › **Etapas das partes no Zoom**, ou refaça toda a configuração para a reunião de hoje em **Adicionar mídia** › **Configurar o Zoom para participantes remotos**.
- ✨ **Pacotes de depuração**: Quando algo der errado, envie aos desenvolvedores do M³ um pacote de depuração pela janela Sobre: informações sobre o seu sistema, o log das últimas 5 sessões do M³, as configurações e o que o M³ estava fazendo. Escolha quais desses itens enviar e veja antes exatamente o que cada um contém. O M³ deixa de fora o que poderia identificar você ou sua congregação, como nomes, notas, senhas e os nomes das suas pastas e arquivos, e só os desenvolvedores podem ver o pacote. O pacote recebe um código curto: **Relatar o problema no GitHub** abre o formulário para relatar bugs com esse código, a versão do M³ e o seu sistema operacional já preenchidos. **Relatar um problema**, também na janela Sobre, sugere enviar um pacote antes, uma vez por sessão.

## v26.12.3

### ✨ Novos Recursos

- ✨ **Hora certa**: Se o relógio do computador estiver atrasado ou adiantado entre 30 segundos e 15 minutos, o M³ agora se guia pela hora certa, que ele mesmo verifica on-line, e avisa você. A contagem regressiva da reunião, o temporizador da reunião, os cânticos de fundo, as automações do Zoom e a visualização remota seguem todos a hora certa. O relógio do computador não é alterado. Se a diferença for maior, a data, a hora ou o fuso horário não está configurado corretamente: nesse caso, o M³ avisa você e se guia pelo relógio do computador, como antes. Para usar sempre o relógio do computador, desative **Corrigir a hora quando o relógio deste computador estiver errado** nas **Preferências globais**.
- ✨ **Idiomas**: O M³ agora está disponível em japonês, romeno e suaíli.

## v26.12.1

### ✨ Novos Recursos

- ✨ **Notas de mídia**: Uma nova configuração, **Notas nos itens de mídia**, permite adicionar uma nota curta a qualquer item de mídia pelo menu dele, como a palavra ou frase que o orador vai usar como deixa para mostrar uma imagem ou um vídeo durante o discurso público. A nota aparece abaixo do nome do item, em texto menor e em itálico, pode ser vista por inteiro ao passar o mouse sobre ela, e a pesquisa da lista de mídias também a encontra. Ela é só para você, no M³: nunca aparece na janela de mídia nem na visualização remota, nunca é usada nos nomes dos arquivos exportados e nunca é incluída nos relatórios de erros, e o item mantém o próprio nome. As notas acompanham seus itens quando eles são movidos, ordenados ou baixados de novo, e desativar a configuração apenas as oculta. Ela vem desativada por padrão, em Configurações, em Interface e atalhos.
- ✨ **Zoom/deslocamento**: Duas novas configurações ajudam a mover uma imagem com zoom exatamente na horizontal ou na vertical, o que é difícil de acertar ao arrastar a miniatura dela, principalmente com muito zoom. **Mostrar setas nas imagens com zoom** traz de volta as setas na parte de cima da miniatura de uma imagem com zoom, que continua podendo ser arrastada: clique em uma seta para mover a imagem um pouco ou mantenha-a pressionada para que ela continue se movendo, com o mouse ou com o dedo. Com **Manter Shift pressionado para mover imagens com zoom em linha reta**, manter Shift pressionado enquanto arrasta a miniatura faz a imagem se mover só na direção em que você mais a está arrastando. Shift + clique continua selecionando um intervalo de itens de mídia, e Shift + roda do mouse continua aplicando zoom. Elas vêm desativadas por padrão, em Configurações, em Interface e atalhos.
- ✨ **Desfazer na lista de mídias**: Uma nova configuração, **Desfazer alterações na lista de mídias**, facilita desfazer a ação de ocultar, excluir e mover itens de mídia, por exemplo, depois de um clique errado durante uma reunião. Depois de cada uma dessas alterações, o M³ mostra um botão **Desfazer** por alguns segundos, e Ctrl+Z (Cmd+Z no Mac) desfaz as alterações recentes, uma de cada vez, até as últimas 20, enquanto não for exibido outro dia ou perfil. Mover inclui mudar a ordem, arrastando ou com **Mover para cima**/**Mover para baixo**, além de **Mover para a seção** e **Redefinir ordem**. Em campos de texto, Ctrl+Z continua desfazendo a digitação. Ela vem desativada por padrão, em Configurações, em Interface e atalhos.
- ✨ **Preparar a mídia**: Agora é possível preparar um item de mídia na janela principal do M³ antes que alguém o veja. **Preparar**, no menu de cada vídeo, arquivo de áudio e imagem, e a duração na miniatura de um vídeo ou arquivo de áudio abrem o item em uma visualização própria, com a indicação de que não está ao vivo e uma moldura verde tracejada, em que nada chega à janela de mídia. Ela substitui a janela para definir horários de início e término personalizados. Ali, um vídeo é reproduzido sem som, com uma barra de tempo e botões (ou as teclas ← e →) para voltar ou avançar um quadro de cada vez. O início e o término dele são definidos arrastando as alças de uma barra verde (a imagem acompanha as alças), com **Começar aqui** e **Terminar aqui** ou digitando tempos exatos, e a visualização mostra quanto tempo ele é reproduzido na tela. Ali, também é possível aplicar zoom a uma imagem e movê-la, em tamanho maior que na miniatura, que acompanha, com as setas e o arrastar com Shift das novas configurações de Zoom/deslocamento, quando estão ativadas. As alterações são aplicadas na hora, e **Desfazer alterações** restaura o que o item tinha quando a visualização foi aberta. Depois, **Mostrar na tela** mostra o item, assim como o botão de reprodução dele.

## v26.12.0

### ✨ Novos Recursos

- ✨ **Visualização remota**: O temporizador remoto agora é a visualização remota, com uma seção própria nas Configurações. Além do temporizador, ela pode mostrar a contagem regressiva para a reunião (de acordo com a programação das reuniões), os nomes dos participantes do Zoom que levantaram a mão e, em versão beta, as imagens e os vídeos que a janela de mídia mostra (o dispositivo os reproduz sozinho, sem som e sincronizado com o M³, com o tempo restante nos vídeos), cada um com seu próprio botão. Ela mantém a tela do dispositivo ligada, a menos que **Manter a tela ligada** esteja desativado no M³, e é preta, quaisquer que sejam as cores da janela do temporizador. Agora, um tablet ou celular precisa ser pareado antes de ver qualquer coisa: leia o código QR que o M³ mostra, ou abra o endereço e digite o código de 6 dígitos, que muda a cada minuto e só funciona enquanto o M³ o mostrar. Os dispositivos pareados são memorizados, podem ser renomeados ou esquecidos, e um novo botão da visualização remota na barra de ações mostra se algum está conectado e abre o pop-up dela, com o código QR, o código e os dispositivos pareados. Nos dias de reunião, o M³ abre esse pop-up sozinho depois das etapas do Zoom e da verificação dos cânticos, até que um dispositivo pareado se conecte. Os perfis que usavam o temporizador remoto continuam com ele ativado, na mesma porta; o tablet deles só precisa ser pareado uma vez.

## v26.11.6

### ✨ Novos Recursos

- ✨ **Zoom na TV**: Antes de cada reunião, o M³ agora pergunta se alguém vai apresentar alguma parte do dia pelo Zoom (na reunião do fim de semana, se o orador vai participar pelo Zoom). Se sim, ele ajuda você a preparar a janela do Zoom na TV, para que todos no salão possam ver quem estiver no Zoom quando chegar a hora da parte: oculta a janela de mídia por um instante para que você confira se a janela do Zoom está na TV e ocupa a tela inteira, explica como colocá-la em tela cheia se ela não ocupar, mostra a janela de mídia de novo sobre a janela do Zoom, indica os botões que ocultam e mostram a janela de mídia quando for a hora de mostrar a janela do Zoom e, por fim, avisa quando tudo estiver pronto. Com o Gerenciador de Reuniões do Zoom ativado, o M³ também move a segunda janela do Zoom para a TV e a coloca em tela cheia sozinho. Para não ver mais a pergunta, escolha **Não perguntar novamente** ou desative **Ajudar a configurar o Zoom para participantes remotos** nas Configurações, em Reuniões da congregação.
- ✨ **Verificação dos cânticos antes da reunião**: Em dia de reunião, o M³ agora verifica os cânticos do dia assim que as mídias estiverem prontas, e de novo sempre que eles mudarem, até a reunião começar. Se um cântico estiver mais de uma vez na reunião, se a reunião do fim de semana ainda não tiver um cântico para o discurso público ou se, durante a visita do superintendente de circuito, o cântico depois do discurso dele ainda não tiver sido adicionado, ele avisa numa tela que cobre a janela inteira. Ali, **Mostrar** leva ao cântico, **É de propósito** e **Não há discurso público nesta semana** fazem com que ele não pergunte mais sobre isso naquele dia, e **Adicionar o cântico** abre a escolha de cânticos para essa parte da reunião. A tela continua aberta até você responder, mesmo que a reunião comece. Depois de **Mais tarde**, ele pergunta mais uma vez 5 minutos antes da reunião se algo ainda não tiver sido corrigido. Agora, ao adicionar um cântico que já está na reunião, ele pergunta primeiro, e o aviso sobre cânticos que aparecem mais de uma vez agora também aparece na reunião do meio de semana.
- ✨ **Temporizador do conselho**: Uma nova configuração, **Cronometrar o conselho separadamente**, cronometra como uma parte separada o minuto de conselho depois da Leitura da Bíblia e de cada parte de Faça Seu Melhor no Ministério, mostrando-o abaixo da parte que vem antes dele. **Próxima parte** passa da parte do estudante para o conselho e depois para a próxima parte, para que o presidente veja quanto resta do minuto, enquanto o tempo do próprio estudante continua sendo registrado para o relatório de tempo, em que o conselho tem uma linha própria. A programação da reunião, os horários de início planejados e o indicador de adiantado ou atrasado continuam os mesmos. Ela vem desativada por padrão, em Configurações, em Temporizador da reunião.

## v26.11.5

### ✨ Novos Recursos

- ✨ **Visita do superintendente de circuito e semana da Celebração**: Durante a visita do superintendente de circuito e a semana da Celebração, uma etiqueta ao lado da data, na parte superior da janela, indica isso. Passe o cursor sobre ela para ver o que muda no dia selecionado, como a transferência da reunião do meio de semana para terça-feira, a mídia que o M³ oculta nesses dias ou a reunião que a Celebração substitui. No dia habitual da reunião do meio de semana durante a visita, ou no dia da reunião que a Celebração substitui, a página vazia agora explica por que não há reunião, com um botão que leva para a terça-feira ou para a Celebração. No calendário, os dias de reunião dessa semana ficam com a cor da semana, e o nome dela aparece abaixo das datas.
- ✨ **Linux em ARM**: O M³ agora também está disponível para computadores Linux com processador ARM de 64 bits (arm64), como um Raspberry Pi 4 ou 5 com o sistema de 64 bits ou um notebook com processador Snapdragon rodando Linux: como AppImage, que se atualiza sozinho como o de x86_64, e na Snap Store. É novidade, então informe qualquer coisa que não funcione no seu.

## v26.11.4

### ✨ Novos Recursos

- ✨ **Mover para outra seção**: Agora o menu de um item de mídia tem um submenu **Mover** com Mover para cima, Mover para baixo e as outras seções do dia, para enviar o item para outra seção com um clique, em vez de arrastá-lo até lá. Com vários itens selecionados, **Mover para a seção** reúne todos eles no fim da seção que você escolher; uma seção em que todos já estão não é oferecida.

## v26.11.3

### ✨ Novos Recursos

- ✨ **Mídias que seu computador não consegue reproduzir**: Em alguns computadores, certos vídeos são reproduzidos sem imagem ou sem som: um vídeo HEVC em uma placa de vídeo que não consegue decodificá-lo, um vídeo AVI ou MPEG-4 antigo, ou um filme com som AC-3 ou DTS. Agora o M³ avisa você assim que encontra um, no item de mídia e em uma notificação, e o painel de antes da reunião lembra você disso, para que possa resolver o problema bem antes de precisar do arquivo. Ele também não sugere mais desabilitar a aceleração de hardware para esse tipo de vídeo, o que só pioraria as coisas. A conversão cria uma cópia que pode ser reproduzida em qualquer computador, usando sua placa de vídeo quando possível para que o M³ e a reunião continuem funcionando bem. O progresso aparece no item de mídia e no pop-up "Baixar mídia", onde você também pode cancelar a conversão. Um arquivo que você importou é substituído pela cópia convertida; um arquivo da sua pasta compartilhada fica como está, e o M³ reproduz uma cópia convertida guardada neste computador.

## v26.11.2

### ✨ Novos Recursos

- ✨ **PIN das configurações**: Agora as configurações de um perfil podem ser protegidas com um PIN, para que nada seja alterado por acidente. Defina um em Configurações > Avançado. Ele também é necessário para excluir o perfil. Se for esquecido, alguém autorizado a alterar as configurações pode removê-lo seguindo os passos do Guia do usuário.

## v26.11.0

### ✨ Novos Recursos

- ✨ **Temporizador remoto**: A página do temporizador para o tablet no púlpito tem um layout de foco opcional, ativado nas Configurações. Ele mostra o tempo em um grande anel de progresso que fica amarelo no último minuto e depois vermelho com o tempo excedido (+02:18), e lista ao lado os participantes do Zoom que levantaram a mão, na ordem em que fizeram isso: os quatro primeiros por nome, com uma contagem dos demais. Cada nova mão pisca "Mão levantada" por três segundos, e a lista é atualizada conforme as mãos se levantam e se abaixam. A exibição atual continua sendo o padrão.
- ✨ **Gerenciador de Reuniões do Zoom (beta, Windows)**: Agora é possível informar as mãos levantadas sem nenhum controle sobre os participantes. Com "Só me avisar sobre mãos levantadas" ativado (em Assistente de mãos levantadas, nas Configurações), o M³ continua percebendo quem levanta a mão, na notificação e na tela do temporizador para o presidente, mas não mostra botões para ativar o áudio de um participante ou abaixar a mão dele: isso fica a cargo do operador de mídia, no próprio Zoom. Útil quando o Zoom não mostra os controles de participantes de que o M³ precisa, ou quando o operador prefere manter o controle.

## v26.10.2

### ✨ Novos Recursos

- ✨ **Sugestões de recursos**: De vez em quando, o M³ sugere um recurso que um perfil ainda não usa, em uma pequena janela "Você sabia?" que explica o que ele faz. Ele mostra no máximo uma sugestão cada vez que um perfil é aberto, nunca desde 15 minutos antes de uma reunião até o fim dela, e se lembra de cada resposta: "Lembre-me depois" manda a sugestão para o fim da fila, "Não, obrigado" a oculta de vez, e "Parar de sugerir recursos" desativa todas as sugestões para o perfil. Um "Não" no assistente de configuração inicial também conta, e as respostas podem ser redefinidas nas Configurações, em Avançado.
- ✨ **Gerenciador de Reuniões do Zoom (beta, Windows)**: Agora o M³ pode organizar a própria janela e a janela da reunião do Zoom nas suas telas. Duas novas etapas no assistente de configuração do Zoom perguntam onde a reunião do Zoom deve ficar. Em um mapa das suas telas, você escolhe a tela do Zoom (nunca a que a janela de mídia ocupa) e se o Zoom fica com ela só para si ou a divide com o M³. Depois, em um desenho dessa tela no formato real, você arrasta um divisor para dividi-la entre as duas janelas; ele se encaixa nas proporções mais comuns. Assim que a reunião abre, o M³ abre a lista de participantes do Zoom se você pediu, depois coloca as duas janelas no lugar e, a partir daí, mantém o Zoom ali: quando o Zoom move ou redimensiona a janela dele sozinho (depois de um compartilhamento de tela ou quando a lista de participantes abre ou fecha), o M³ o coloca de volta, enquanto uma janela que você mesmo move fica onde você a colocou até a próxima reunião. Sempre que o M³ move o Zoom por conta própria, uma notificação avisa e permite que você pare isso na hora, até o M³ ser reiniciado ou de vez. Enquanto o Zoom compartilha a janela de mídia, o que oculta a janela da reunião do Zoom, o M³ abre a lista de participantes do Zoom no lugar dela, para que você continue vendo quem levanta a mão para comentar. Com a opção "Meeting window view" do Zoom definida como "Dual window" ("Use dual monitors" em versões mais antigas do Zoom), a segunda janela do Zoom fica em tela cheia atrás da janela de mídia, então basta ocultar a janela de mídia para vê-la. O M³ também pode ajustar as duas janelas lado a lado com o próprio recurso de ajuste do Windows, para que arrastar a borda entre elas redimensione as duas. Um botão "Organizar janelas" no pop-up do Zoom coloca tudo de volta no lugar a qualquer momento, e o layout pode ser alterado depois nas Configurações, em Gerenciador de Reuniões do Zoom. Ele é salvo por computador, já que depende das telas dele.

## v26.10.1

### ✨ Novos Recursos

- ✨ **Gerenciador de Reuniões do Zoom (beta, Windows)**: Uma nova integração que opera o Zoom por você em cada reunião. Ele pode abrir a reunião do Zoom da sua congregação quando os cânticos de fundo começam a tocar antes da reunião. Quando os cânticos param, pouco antes de a reunião começar, ele conecta o áudio do computador, ativa o microfone, ativa o vídeo do anfitrião e desativa o áudio de todos, sem permitir que eles o ativem. Quando os cânticos tocam antes ou depois de uma reunião, ele faz o contrário: desconecta o áudio do computador, desativa o vídeo do anfitrião e permite que todos ativem o áudio novamente (pedindo que façam isso). Ele também pode compartilhar automaticamente a janela de mídia no Zoom enquanto a mídia é exibida, garantindo que o que é compartilhado seja a janela de mídia e nunca outra coisa da sua tela. Um novo botão do Zoom na barra de ações mostra se uma janela de reunião do Zoom foi encontrada e permite executar essas etapas manualmente. Um assistente de configuração, oferecido quando você ativa a opção (no Windows, o assistente de configuração inicial agora o oferece no lugar do compartilhamento de tela por atalho de teclado) e disponível a qualquer momento pelo botão do Zoom ou nas Configurações, verifica o seu Zoom, aprende os nomes dos botões de microfone e câmera no seu idioma e testa cada etapa com você. Quando o M³ é iniciado, ele também verifica se tudo o que automatiza no Zoom funciona, abrindo a reunião se necessário nos dias de reunião, durante a hora e quinze minutos que antecedem o início (apenas olhando, sem pressionar nada, se já houver outras pessoas na reunião); se algo não funcionar, ele avisa você e pausa as automações do Zoom até ser reiniciado ou até uma nova verificação dar certo, para que nada dê errado durante a reunião. Essa verificação vem ativada por padrão e pode ser desativada nas Configurações. À medida que cada uma dessas etapas dá certo, os lembretes correspondentes nas listas de verificação de antes e de depois da reunião das ações rápidas da reunião são marcados para você, como concluídos automaticamente no Zoom. Como ele não pode ser usado junto com o compartilhamento de tela por atalho de teclado, as Configurações avisam isso na opção que estiver indisponível, indicando qual das duas desativar. Funciona em qualquer idioma do Zoom e não precisa de nada instalado além do próprio Zoom.

- ✨ **Temporizador da reunião**: Agora também é possível adicionar partes personalizadas nos dias de reunião, para informativos do Corpo Governante, programas especiais e qualquer outra coisa que não esteja na programação normal. Cada uma é cronometrada como qualquer outra parte, e o nome e a duração podem ser alterados no pop-up do temporizador ou na lista de partes.

- ✨ **Temporizador da reunião**: Acesso mais rápido ao temporizador. Ao passar o mouse sobre o botão do temporizador na barra de ações, agora aparece a parte que está sendo cronometrada, com os botões Iniciar, Pausar, Parar e Próxima parte, sem abrir o pop-up (uma configuração ativada por padrão). Uma nova configuração também mantém a lista completa de partes e os controles do temporizador em um painel fixado no lado direito da janela principal, sempre à vista.

- ✨ **Temporizador da reunião**: Um novo formato de contagem regressiva, "Relógio analógico com arco de tempo", mostra o tempo restante de uma parte como um setor no mostrador de um relógio analógico, do ponteiro dos minutos até o término previsto; assim, com uma só olhada, você vê a hora atual e quanto tempo falta. O tempo excedido aparece como um setor vermelho. Ele também funciona na contagem regressiva antes da reunião e no modo progressivo.

- ✨ **Temporizador da reunião**: A contagem regressiva antes da reunião agora tem o rótulo "A reunião começa em", e a tela do temporizador mostra o nome da parte que está sendo cronometrada, para que "4:59" não seja mais confundido com a hora atual.

- ✨ **Temporizador da reunião**: Os tempos registrados de cada dia podem ser apagados de uma só vez, depois de uma confirmação, no pop-up do temporizador ou no painel fixado.

- ✨ **Gerenciador de Reuniões do Zoom (beta, Windows)**: Um novo assistente de mãos levantadas. Durante uma reunião, o M³ observa a lista de participantes do Zoom em busca de mãos levantadas. Quando alguém levanta a mão, uma notificação no M³ permite que o operador ative o áudio desse participante com um clique e, quando ele terminar de falar, desative o áudio de novo e abaixe a mão dele com outro clique; o botão do Zoom na barra de ações lista as mãos levantadas com os mesmos botões. Cada ação é feita na linha desse participante no Zoom, pelo nome exato, e o M³ não mexe em ninguém quando dois participantes têm o mesmo nome. Se o temporizador da reunião estiver ativado, uma mão grande com o nome do participante também aparece na tela do temporizador para o presidente, e ela pode ser mostrada manualmente pelos pop-ups do temporizador ou do Zoom. O M³ aprende como o Zoom marca as mãos levantadas no seu idioma com um único botão (ele levanta e abaixa sua própria mão), que também é oferecido no assistente de configuração.

- ✨ **Temporizador da reunião**: Um novo temporizador remoto opcional. Quando ativado, o M³ disponibiliza uma cópia somente leitura da tela do temporizador como uma página web na rede local, para que um tablet ou celular na tribuna mostre ao orador o tempo restante sem que ele apareça na tela da congregação ou em um compartilhamento do Zoom. A página acompanha o temporizador em tempo real (partes, contagem regressiva antes da reunião, relógio, cores de tempo excedido, alerta de mão levantada), e todos os controles continuam no M³. Os endereços para abrir aparecem no pop-up do temporizador, com um botão para copiar.

- ✨ **Assistente de configuração inicial**: O assistente de configuração inicial agora pergunta se você guarda os arquivos das reuniões em um aplicativo de armazenamento em nuvem, como Dropbox, OneDrive, iCloud Drive ou Google Drive. Se for o caso, ele ajuda você a escolher uma pasta compartilhada lá e mostra como funciona: o M³ cria uma pasta para cada reunião futura, com a data da reunião no nome, e os arquivos colocados nela são adicionados automaticamente a essa reunião, em todos os computadores que usam a pasta.

## v26.9.0

### ✨ Novos Recursos

- ✨ **Ações rápidas antes/depois da reunião**: Um novo painel com botões grandes ajuda nos momentos que antecedem cada reunião e logo depois dela — uma contagem regressiva ao vivo, início/parada dos cânticos de fundo com um toque, início/parada da gravação e uma lista de verificação por congregação, agrupada em categorias e editável nas Configurações. O painel de antes da reunião se fecha automaticamente quando a reunião começa e a lista de verificação está completa (ou depois de um curto período de tolerância), e sempre pode ser fechado manualmente.

## v26.8.0

### ✨ Novos Recursos

- ✨ **Redesenho de todo o aplicativo**: Uma ampla renovação visual e de interação nas caixas de diálogo, na lista de mídias e no cabeçalho, nas Configurações e no assistente de configuração inicial. O assistente de configuração inicial agora mostra uma pergunta por tela, com uma barra de progresso. Todos os avisos foram substituídos por uma caixa de diálogo padronizada com a identidade visual do aplicativo, e a seleção de intervalos de páginas de PDF (nas importações de publicações e por arrastar e soltar) agora usa uma grade de miniaturas em vez de um campo de texto livre. Adicionado um novo tour de início rápido, que aparece depois que o assistente de configuração inicial é concluído. Também inclui um novo estilo para cartões e cabeçalhos, com sombras adaptadas ao modo escuro, e várias correções de contraste no modo escuro (rótulos de campos em foco, porcentagens do progresso de download).
- ✨ **Página de configurações**: Reorganizada em um layout de dois painéis, com uma nova seção "Preferências globais" para as opções de atualização automática e de atualizações beta, que saíram da caixa de diálogo "Sobre este aplicativo" (agora apenas informativa).
- ✨ **Botão "Adicionar mais mídia"**: Adicionada uma configuração para escolher exatamente quais seções da reunião mostram o botão de atalho "Adicionar mais mídia", além de uma configuração para um modo compacto (só com ícone).
- ✨ **Lista de mídias**: Agora os itens mostram um indicador de carregamento enquanto são adicionados, em vez de aparecerem vazios; os grupos de mídia mostram no selo a quantidade de itens ocultos (por exemplo, "9 itens (2 ocultos)"); os itens dentro de um grupo podem ser reordenados arrastando e soltando; e, em janelas muito estreitas, os itens se recolhem em chips compactos com dica de ferramenta, em vez de lotar a linha.

## v26.7.7

### ✨ Novos Recursos

- ✨ **Qualidade da pré-visualização de mídia**: A pré-visualização de mídia agora renderiza os quadros de vídeo via canvas com redução de escala de alta qualidade, corrigindo pré-visualizações serrilhadas ou borradas (principalmente em conteúdos com muito texto, como os cânticos). A pré-visualização também se desativa automaticamente se precisar corrigir repetidamente a dessincronização da reprodução em um mesmo vídeo, com uma opção para reativá-la com um clique.

## v26.7.6

### ✨ Novos Recursos

- ✨ **Exclusão de vídeos do Estudo bíblico de congregação**: Adicionada uma configuração para excluir vídeos de publicações específicas no Estudo bíblico de congregação (por padrão, o livro **Ande Corajosamente com Deus**), com um seletor de publicações pesquisável.
- ✨ **Números de página dos documentos**: As listas de Mídias de publicações e de importação de JWPUB agora mostram o número da página de cada documento (ou os números, quando há várias páginas) após o título. Isso pode ajudá-lo a encontrar rapidamente uma mídia específica quando você souber o número da página em que ela é encontrada.

## v26.7.4

### ✨ Novos Recursos

- ✨ **Recuperação de mídia ausente**: Itens de mídia cujo arquivo local sumiu (por exemplo, excluído pela limpeza automática do armazenamento local ou removido manualmente) agora mostram um botão de reprodução desativado, uma legenda "ausente" com o nome do arquivo a procurar e uma nova ação "Localizar arquivo" para vincular o item novamente a um arquivo no disco.
- ✨ **Aviso de compatibilidade**: Adicionado um banner, que pode ser dispensado, avisando os usuários de combinações de sistema operacional/arquitetura que em breve deixarão de ser suportadas (macOS 12 Monterey e Windows 32-bit) para que atualizem o sistema antes que futuras atualizações do aplicativo exijam um sistema mais recente.

## v26.7.0

### ✨ Novos Recursos

- ✨ **Reprodução de áudio vinculada**: Adicionado suporte para reproduzir áudio de um arquivo junto com vídeo de outro arquivo. Isso pode ser útil para reproduzir apresentações de slides em vídeo com música de acompanhamento.
- ✨ **Layout das mídias da pasta compartilhada**: Agora a ordem dos itens de mídia e das seções vindos das pastas compartilhadas é mantida. Isso garante que a lista de mídias seja exibida da mesma forma, mesmo quando a pasta compartilhada é sincronizada entre dispositivos.

## v26.6.1

### ✨ Novos Recursos

- ✨ **Pré-visualização de mídia**: Adicionada uma sobreposição com a pré-visualização ao vivo da mídia, que pode ser ativada ou desativada nas configurações ou no pop-up de exibição.
- ✨ **Pesquisar mídia**: Adicionada uma caixa de pesquisa rápida na lista de mídias que permite encontrar rapidamente a mídia pelo título. Para usá-la, basta usar o atalho de teclado padrão de pesquisa (Ctrl+F ou Cmd+F).
- ✨ **Filtrar configurações**: Adicionada uma caixa de filtro na página de configurações que permite encontrar configurações por palavra-chave ou categoria. Para usá-la, basta clicar no botão Procurar no canto superior direito da página de configurações ou usar o atalho de teclado padrão de pesquisa (Ctrl+F ou Cmd+F).
- ✨ **Aviso de sobreposição dos cânticos de fundo**: Adicionada uma notificação de aviso quando uma mídia é iniciada enquanto os cânticos de fundo estão tocando. Os usuários podem parar os cânticos de fundo pela própria notificação.

## v26.6.0

### ✨ Novos Recursos

- ✨ **Temporizador**: Adicionados modos de exibição analógica e o status do relatório de tempo.
- ✨ **Perfis**: Adicionadas a importação e a exportação das configurações do perfil nas configurações avançadas e no assistente de configuração inicial.
- ✨ **Janela de mídia**: Adicionado suporte para ocultar automaticamente a janela de mídia após a reprodução, quando ela estava oculta inicialmente. Isso é prático, por exemplo, quando um orador remoto quer mostrar imagens.

## v26.5.0

### ✨ Novos Recursos

- ✨ **Importação de PDF**: Adicionado um novo fluxo de importação de PDF à caixa de diálogo Mídias de publicações, que permite importar automaticamente a versão em PDF de uma publicação como imagens individuais, quando desejado.

## v26.4.8

### ✨ Novos Recursos

- ✨ **JW Stream**: Adicionado JW Stream à lista de sites que podem ser espelhados.

## v26.4.0

### ✨ Novos Recursos

- ✨ **Temporizador da reunião**: Foi adicionado um novo recurso de temporizador da reunião. É opcional e pode ser ativado nas configurações avançadas, se desejar. O temporizador pode ser usado para que o operador de mídia acompanhe o tempo gasto nas partes da reunião, ou para mostrar o tempo gasto na parte atual da reunião em uma tela dedicada, visível somente para o orador.

## v26.3.0

### ✨ Novos Recursos

- ✨ **Mídia da Celebração**: A obtenção automática da mídia da Celebração não está mais em beta! O aplicativo vai baixar automaticamente o vídeo de boas-vindas e a imagem da Celebração para exibir durante a Celebração, quando estiverem disponíveis no idioma configurado.
- ✨ **Velocidade de reprodução**: Adicionado o controle de velocidade de reprodução, com indicador visual e redefinição manual. Este recurso só é visível se ativado nas configurações avançadas.
- ✨ **Cânticos com pinyin**: Adicionada uma opção para substituir os cânticos por versões em pinyin nas reuniões realizadas em chinês.

## v26.2.0

### ✨ Novos Recursos

- ✨ **Verificação de espaço em disco**: Adicionada funcionalidade para monitorar e notificar quando o espaço em disco estiver baixo.

## v26.1.5

### ✨ Novos Recursos

- ✨ **Mídias da Celebração**: Baixar automaticamente banner e vídeo de introdução da Celebração nos idiomas suportados quando a data da Celebração for selecionada.

## v26.1.0

### ✨ Novos Recursos

- ✨ **Sincronização automática da programação das reuniões**: Adicionada a capacidade de sincronizar automaticamente as datas e horários das reuniões com o site oficial. Este recurso é habilitado por padrão e pode ser acionado manualmente ou desabilitado nas configurações avançadas.
- ✨ **Mudanças futuras na programação**: O aplicativo agora inclui mudanças futuras na programação ao criar uma congregação usando a pesquisa no site, se disponível.
- ✨ **Cache compartilhado para instalações em toda a máquina**: Instalações em toda a máquina agora compartilham uma pasta de dados comum por padrão, otimizando o uso de armazenamento e largura de banda entre vários usuários no mesmo computador.

## v25.12.2

### ✨ Novos Recursos

- ✨ **Botões de Zoom/Pan**: Adicionada a capacidade de pressionar e segurar os botões de zoom e pan para ajuste contínuo.

## v25.12.0

### ✨ Novos Recursos

- ✨ **Menu de contexto de seleção múltipla**: Adicionado suporte para ações do menu do botão direito quando vários itens de mídia são selecionados.
- ✨ **Atalhos de teclado**: Adicionados `Ctrl/Cmd+A` para selecionar todas as mídias, `H` para ocultar mídias selecionadas e `Shift+Up/Down` para navegação de seleção por teclado.
- ✨ **Configurações de vídeos do Estudo de A Sentinela**: Adicionada uma configuração para excluir vídeos extras do Estudo de A Sentinela.
- ✨ **Seções recolhíveis**: Adicionada a capacidade de recolher seções em dias sem reunião para uma visualização mais limpa.
- ✨ **Site de Eventos TJ**: Adicionada a capacidade de apresentar o site de Eventos TJ além do site oficial principal.
- ✨ **Personalização de importação de lista de reprodução**: Permitida a capacidade de personalizar o prefixo que é adicionado aos itens de mídia ao importar listas de reprodução JW.
- ✨ **Navegação de espelhamento de site**: Adicionado um alternador para navegar automaticamente para a lista de mídias após o espelhamento do site ser interrompido.
- ✨ **Controles de gravação do OBS**: Adicionada a capacidade de controlar gravações do OBS.
- ✨ **Visualização do texto do ano**: Adicionada a capacidade de visualizar o texto do ano seguinte a partir de dezembro de cada ano.
- ✨ **Notificações de atualização**: Adicionadas notificações de aviso se estiver executando uma versão beta ou se as atualizações estiverem desabilitadas, e melhorado o display de progresso de download de atualização.
- ✨ **Configurações de aceleração de hardware**: Adicionada uma opção para desabilitar permanentemente a aceleração de hardware se necessário.

## v25.11.0

### ✨ Novos Recursos

- ✨ **Seleção de mídia JWPUB**: Adicionada uma maneira de selecionar mídias individuais de arquivos JWPUB.
- ✨ **Foco automático da janela de mídia**: Adicionada uma configuração opcional para focar automaticamente a janela de mídia após o compartilhamento de tela do Zoom.
- ✨ **Sobreposição de cursor para exibição em TV**: Aprimorada a sobreposição do cursor da janela do site para melhor visibilidade do cursor do mouse em exibições de TV.
- ✨ **Gravação de reunião**: Adicionado um novo recurso de gravação de reunião, para controlar um aplicativo de gravação externo.
- ✨ **Pesquisa no site**: Adicionada a capacidade de pesquisar mídias ou publicações no site usando pesquisa inteligente.
- ✨ **Importação manual fácil de publicações**: Adicionada a possibilidade de importar facilmente publicações do site oficial, como revistas, livros, programas e convites.
- ✨ **Melhorias em língua de sinais**: Adicionada confirmação antes de reproduzir arquivos inteiros para línguas de sinais e suporte para selecionar vários clipes, como para quando vários parágrafos devem ser lidos consecutivamente.
- ✨ **Navegação de clipes**: Adicionada exibição de duração aos itens da lista de clipes e melhorada a navegação de clipes.
- 🛠️ **Janela de mídia**: Garantido que a janela de mídia se torne visível quando a reprodução iniciar, mesmo que estivesse oculta antes.

## v25.10.1

### ✨ Novos Recursos

- ✨ **Assistente de configuração – Etapa do Zoom**: Adicionada uma etapa de integração com o Zoom ao assistente de configuração para configuração inicial mais fácil.
- ✨ **Seletor de tela**: Mostrar uma representação visual precisa de todas as telas, bem como o tamanho e a localização atual da janela principal no popup. Isso facilita a escolha da tela correta na qual a janela de mídia deve ser exibida.
- ✨ **Preferência de janela de mídia**: O aplicativo agora lembrará a tela preferida na qual a janela de mídia deve ser exibida, se especificado pelo usuário.

## v25.10.0

### ✨ Novos Recursos

- ✨ **Iniciar reprodução em pausa**: Adicionada uma nova configuração que permite iniciar a reprodução em pausa, o que pode ser útil para os operadores de áudio e vídeo prepararem tudo (por exemplo, iniciar o compartilhamento no Zoom) antes de a mídia começar a ser reproduzida na janela de mídia.
- ✨ **Notificações de atualização**: Agora os usuários serão avisados sobre atualizações por um banner no aplicativo, que também permite instalar as atualizações na hora, em vez de esperar o próximo reinício do aplicativo.
- ✨ **Eventos personalizados**: Adicionados hooks de eventos opcionais que podem acionar atalhos de teclado quando certos eventos são detectados. Isso pode ser útil para os operadores AV executarem automaticamente ações fora do aplicativo. Por exemplo, luzes inteligentes poderiam ser acesas e apagadas antes e depois da reprodução de mídia em auditórios onde se usam projetores; ou um script pode ser executado depois que o último cântico de uma reunião for reproduzido, para automatizar várias ações em uma reunião do Zoom.

## v25.9.1

### ✨ Novos Recursos

- ✨ **Janela de mídia sempre visível e comportamento em tela cheia**: Corrigido e melhorado o comportamento de "sempre visível" da janela de mídia, que agora se ajusta dinamicamente de acordo com o estado de tela cheia.
- ✨ **Configuração do formato de data**: Adicionada uma configuração para definir o formato de exibição das datas.
- ✨ **Transição cruzada de mídia**: Implementadas transições cruzadas (crossfade) na exibição de mídia, em vez da transição mais brusca com fade para preto usada antes.
- ✨ **Parada automática dos cânticos de fundo**: Otimizado o comportamento da parada automática dos cânticos de fundo, para funcionar da mesma forma quer os cânticos tenham sido iniciados automaticamente ou não
- ✨ **Clique em janelas inativas no macOS**: Ativado o clique direto na janela principal no macOS, o que deve facilitar o controle do aplicativo mesmo quando ele não está em foco.

## v25.9.0

### ✨ Novos Recursos

- ✨ **Melhoria no Pop-up de Downloads**: Adicionado botão de atualização e agrupamento de downloads por data no pop-up de download.
- ✨ **Memória da ordem de mídias assistidas**: adicionada a função de lembrar a ordem das seções para mídias já assistidas.

## v25.8.3

### ✨ Novos Recursos

- ✨ **Transições graduais da janela de mídia**: Adicionada uma nova configuração avançada para fazer a janela de mídia aparecer e desaparecer gradualmente, proporcionando transições visuais mais suaves.
- ✨ **Controle da duração das imagens e acompanhamento do progresso**: Adicionados o controle da duração das imagens e o acompanhamento do progresso para seções repetidas.

## v25.8.1

### ✨ Novos Recursos

- ✨ **Seções de mídia personalizadas**: Sistema completo para criar, editar e gerenciar seções de mídia personalizadas, com personalização de cores e reordenação por arrastar e soltar.
- ✨ **Divisores de mídia**: Adicione divisores com título nas listas de mídia para uma melhor organização, com opções de posicionamento no topo ou no final.
- ✨ **Modo de repetição de seção**: Ative a reprodução contínua em seções específicas para repetir mídias sem interrupções.
- ✨ **Integração com o Zoom**: Início e parada automáticos do compartilhamento de tela, coordenados com a reprodução de mídia.

## v25.7.0

### ✨ Novos Recursos

- Não há novos recursos para esta versão!

## 25.6.0

### ✨ Novos Recursos

- ✨ **Configuração de conexão limitada**: Adicionada uma nova configuração para reduzir o uso de largura de banda em conexões limitadas.
- ✨ **Melhoria no Manuseio de Mídia em Stream**: Melhor suporte para mídia transmitida, reduzindo problemas relacionados à latência.

## 25.5.0

### ✨ Novos Recursos

- **Opção de Atraso no OBS para Imagens**: Adiciona uma configuração no OBS Studio para atrasar a mudança de cena ao exibir imagens, melhorando as transições.
- 🔊 **Compatibilidade com o formato de áudio `.m4a`**: Adiciona compatibilidade com arquivos de áudio `.m4a`, ampliando os tipos de mídia aceitos.

## 25.4.0

### ✨ Novos Recursos

- 🇵🇭 **Novo idioma: Tagalo**: Suporte adicionado para Tagalo, expandindo as capacidades multilíngues do aplicativo.
- 🎞️ **Suporte para o Formato de Vídeo `.m4v`**: Agora suporta a reprodução de arquivos `.m4v` para melhorar a compatibilidade de mídia.

## 25.3.1

### ✨ Novos Recursos

- 🌏 **Novo Idioma: Coreano**: Adiciona suporte para o idioma coreano, expandindo a acessibilidade para mais usuários.

## 25.3.0

### ✨ Novos Recursos

- 🎵 **Reprodução de Música de Fundo com Vídeos**: Permite que a música de fundo continue reproduzindo enquanto os vídeos estão sendo exibidos.
- 🎥 **Transmissão de Câmera para Mídia de Língua de Sinais**: Adiciona a capacidade de exibir a transmissão de uma câmera na janela de mídia especificamente para usuários de língua de sinais.
- 📅 **Data da Celebração e Fundo de Tela Automáticos**: Detecta e configura automaticamente a data da Celebração e prepara a imagem de fundo da Celebração.
- 📜 **Exibição de Notas de Versão no Aplicativo**: Mostra notas de lançamento diretamente no aplicativo para que os usuários possam facilmente revisar as alterações após uma atualização.

## 25.2.1

### ✨ Novos Recursos

- 🔄 **Permitir tentativas de reconexão do OBS**: Introduzida a possibilidade de forçar manualmente a reconexão do OBS quando necessário.
- 🗑 **Limpeza automática de pastas de exportação antigas**: Remove automaticamente as pastas de datas de exportação desatualizadas para manter o armazenamento organizado.

## 25.2.0

### ✨ Novos Recursos

- 🌍 **Usar a localidade do sistema por padrão**: Detecta e usa automaticamente a localidade do sistema para uma experiência mais personalizada.
- 🏷 **Suporte a tags na mídia exportada**: Adiciona tags de metadados aos arquivos de mídia exportados para uma melhor organização.
- 🔄 **Downgrade automático de beta para estável**: Permite fazer o downgrade automático de versões beta para versões estáveis quando necessário.
- 🌐 **Extração dos índices de idioma MEPS mais recentes**: Obtém os índices de idioma MEPS mais recentes diretamente do site oficial, garantindo suporte atualizado aos idiomas.

## 25.1.0

### ✨ Novos Recursos

- 📅 **Abrir datas anteriores**: Permite abrir datas anteriores da semana atual, o que é útil quando o dia da reunião é mudado para mais tarde na semana.
- 🛑 **Banner de erro para o OBS Studio**: Adicionar um banner de erro quando o OBS Studio não estiver conectado em um dia de reunião, garantindo que os usuários sejam alertados.
- 📚 **Agrupar mídia por publicação**: Agrupa a mídia da mesma publicação referenciada para uma visão geral da mídia mais limpa e organizada.
- 🎵 **Aviso de cântico duplicado**: Mostra um aviso se algum cântico aparecer mais de uma vez na lista de mídias das reuniões do fim de semana.
- 🔄 **Planejamento de programações futuras**: Permite planejar mudanças futuras na programação das reuniões, o que é útil para as mudanças anuais de horário ou para a visita do superintendente de circuito a uma congregação vizinha.

## 24.11.0

### ✨ Novos Recursos

- 🖥️ **Apresentação de sites no macOS**: Agora é possível apresentar o site no macOS 🚀
- ⌨️ **Atalhos de teclado para reprodução**: Introduzidos atalhos de teclado para parar, pausar e retomar a reprodução de mídia 🚀
- 🌐 **Endereço personalizado para download de mídia**: Adicionado suporte para definir o endereço web a partir do qual a mídia deve ser baixada 🚀
- 🎬 **Seletor instantâneo de cenas do OBS**: Adicionado o seletor instantâneo de cenas do OBS Studio e reformulado o funcionamento do seletor de cenas nas configurações
- 📖 **Documentação em mais idiomas**: O site de documentação foi ampliado para oferecer suporte a mais idiomas

## 24.10.10

### ✨ Novos Recursos

- ⌨️ **Atalhos de navegação de mídia**: Adicionados atalhos de teclado para ir ao próximo item de mídia ou ao anterior
- 🖱️ **Menu de clique direito nos itens de mídia**: Adicionado um menu de clique direito aos itens de mídia para ocultá-los e renomeá-los
- ✂️ **Importação de listas de reprodução do JW Library com cortes**: Os tempos de corte dos vídeos agora são respeitados nas listas de reprodução do JW Library importadas

## 24.10.9

### ✨ Novos Recursos

- 🗑️ **Excluir mídias extras de um dia**: Adicionada uma opção para excluir todos os arquivos de mídia extras do dia selecionado
