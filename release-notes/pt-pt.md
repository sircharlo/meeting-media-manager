<!-- markdownlint-disable no-duplicate-heading -->

# Novidades

Para a lista completa de alterações entre versões, consulte o ficheiro CHANGELOG.md no GitHub.

## PRÓXIMA VERSÃO

### ✨ Novas Funcionalidades

- ✨ **Gestor de Reuniões do Zoom**: Abra a reunião, partilhe multimédia, ligue e desligue o microfone e a câmara, silencie todos e responda às mãos levantadas no Zoom também no macOS, seja qual for o idioma do Zoom, com a ajuda do assistente de configuração. A disposição das janelas continua a existir apenas no Windows. _(beta)_
- ✨ **Temporizador da Reunião**: As partes da reunião de semana vêm do manual de atividades da semana, com os respetivos títulos, número e durações, em vez de perguntar quantas partes tem cada secção. As durações e os números de partes alterados à mão são mantidos.
- ✨ **Lista de Multimédia**: Os itens multimédia da reunião de semana são agrupados sob o título e a duração da parte do manual de atividades a que pertencem. Cada parte, incluindo o Estudo bíblico de congregação, tem a cor da sua secção, e os itens multimédia que são usados em várias partes aparecem em cada uma delas.
- ✨ **Lista de Multimédia**: As imagens do Estudo de A Sentinela são agrupadas sob os parágrafos a que pertencem, tal como as partes da reunião de semana. As imagens que não pertencem a nenhum parágrafo, como as de um quadro, ficam em **Quadros e outros itens multimédia**.
- ✨ **Lista de Multimédia**: O Estudo de A Sentinela usa a cor do artigo da semana, tal como na revista.
- ✨ **Partes a partir do Zoom**: Uma parte apresentada a partir do Zoom é mostrada na televisão com um só botão ao lado do respetivo título na lista de multimédia, **Mostrar Zoom na televisão**, e o mesmo botão traz de volta a janela de multimédia. Substitui os passos **Ocultar janela de multimédia** e **Mostrar janela de multimédia**. Depois de configurar o Zoom no M³, todas as partes têm o botão, mesmo sem multimédia; no discurso público e no Estudo de A Sentinela, fica ao lado do título da secção.
- ✨ **Partes a partir do Zoom**: Enquanto a televisão mostra o Zoom, uma barra laranja ao fundo da janela indica a parte e há quanto tempo está a ser mostrada, com um botão para trazer de volta a janela de multimédia.

## v26.12.5

### ✨ Novas Funcionalidades

- ✨ **OBS Studio e Zoom**: Uma nova definição, **Partilhar imagens através do OBS Studio e vídeos através do Zoom**, permite que ambas as integrações funcionem em conjunto quando ambas estão configuradas: as imagens são mostradas no Zoom através da cena de imagens ou de multimédia do OBS Studio, enquanto os vídeos e a restante multimédia são partilhados diretamente no Zoom e o OBS Studio fica na sua cena de câmara. Está desativada por defeito, em OBS Studio, nas Definições.
- ✨ **Vista Remota**: Uma nova definição, **Mostrar sempre as mãos levantadas numa lista**, mantém permanentemente os participantes do Zoom com a mão levantada na lista numerada ao lado do temporizador, em vez da mão amarela grande e da linha de nomes, mesmo sem a Disposição de foco e sem uma imagem ou um vídeo. Está desativada por defeito, em Vista Remota, nas Definições.
- ✨ **Variante local da língua**: Use a versão regional de um vídeo quando o site oficial tiver uma, como o francês canadiano para uma congregação francesa no Canadá. O M³ usa-a quando tem a mesma duração da versão habitual, pois é então o mesmo filme com a sua própria banda sonora. Se a duração for diferente, é um filme diferente: o M³ mantém a versão habitual e assinala o vídeo na lista de multimédia. Esse botão abre uma comparação lado a lado das duas versões, com imagens retiradas de ambas nos mesmos momentos, para escolher a que usar. A nova definição **Variante local da língua**, abaixo da língua da multimédia, escolhe a variante a partir do fuso horário e das definições regionais do computador, sem procurar a sua localização. Está ativada para novos perfis. Os perfis existentes mantêm-na desativada, e o M³ sugere-a quando a sua região tem uma variante. O navegador de vídeos também assinala os vídeos disponíveis na variante local.
- ✨ **Temporizador da Reunião**: Uma nova definição, **Encurtar um estudo que comece com atraso**, faz a contagem decrescente do Estudo bíblico de congregação e do Estudo de A Sentinela até à hora prevista para o fim de cada um, para que um estudo que comece com atraso seja encurtado e a reunião possa mesmo assim terminar a horas. Um estudo nunca fica com mais tempo do que o previsto. Está desativada por defeito, em Temporizador da Reunião, nas Definições.
- ✨ **Passos das Partes no Zoom**: Adicione um passo **Ocultar janela de multimédia** e um passo **Mostrar janela de multimédia** à lista de multimédia para cada parte apresentada a partir do Zoom. Clique no primeiro quando a parte começar, para que a televisão mostre o Zoom, e no segundo quando a parte terminar. Quando o M³ pergunta, antes de uma reunião, se alguém vai estar no Zoom, responder **Sim** leva à escolha das partes, com seleções rápidas para as partes habituais e para todas as designações de estudante, e com a possibilidade de adicionar partes personalizadas. Para uma parte da reunião de semana cuja secção tenha outras partes, o M³ pergunta que multimédia lhe pertence e coloca os passos dessa parte à volta dela. Os passos do discurso público ficam depois do cântico inicial, à volta da respetiva multimédia. Os passos podem ser arrastados para qualquer lugar, mas o passo **Mostrar janela de multimédia** de uma parte fica sempre depois do respetivo passo **Ocultar janela de multimédia**, e cada um indica o que um clique nele põe na televisão: quem apresenta a parte no Zoom ou a janela de multimédia. As partes são numeradas como no Manual de Atividades. Altere as partes em qualquer dia em **Adicionar multimédia** › **Passos das partes no Zoom**, ou repita toda a configuração para a reunião de hoje em **Adicionar multimédia** › **Configurar o Zoom para os participantes remotos**.
- ✨ **Pacotes de depuração**: Quando algo correr mal, envie aos programadores do M³ um pacote de depuração a partir da janela Sobre: informações sobre o seu sistema, o registo das últimas 5 sessões do M³, as definições e o que o M³ estava a fazer. Escolha quais destes elementos enviar e veja primeiro exatamente o que cada um contém. O M³ deixa de fora o que o poderia identificar a si ou à sua congregação, como nomes, notas, palavras-passe e os nomes das suas pastas e ficheiros, e só os programadores podem ver o pacote. O pacote recebe um código curto: **Comunicar o problema no GitHub** abre o formulário para comunicar erros com esse código, a versão do M³ e o seu sistema operativo já preenchidos. **Comunicar um problema**, também na janela Sobre, sugere enviar primeiro um pacote, uma vez por sessão.

## v26.12.3

### ✨ Novas Funcionalidades

- ✨ **Hora certa**: Se o relógio do computador estiver atrasado ou adiantado entre 30 segundos e 15 minutos, o M³ guia-se agora pela hora certa, que ele próprio verifica online, e avisa-o. A contagem decrescente para a reunião, o temporizador da reunião, a música de fundo, as automatizações do Zoom e a vista remota seguem todos a hora certa. O relógio do computador não é alterado. Se o desvio for maior, a data, a hora ou o fuso horário não está bem definido: nesse caso, o M³ avisa-o e guia-se pelo relógio do computador, como antes. Para usar sempre o relógio do computador, desative **Corrigir a hora quando o relógio deste computador está errado** nas **Preferências globais**.
- ✨ **Línguas**: O M³ está agora disponível em japonês, romeno e suaíli.

## v26.12.1

### ✨ Novas Funcionalidades

- ✨ **Notas de Multimédia**: Uma nova definição, **Notas nos itens multimédia**, permite adicionar uma nota curta a qualquer item multimédia a partir do respetivo menu, como a palavra ou a frase que o orador vai usar como deixa para mostrar uma imagem ou um vídeo durante o discurso público. A nota aparece por baixo do nome do item, em texto mais pequeno e em itálico, pode ser vista por inteiro ao passar o rato por cima dela, e a pesquisa da lista de multimédia também a encontra. É apenas para si, no M³: nunca é mostrada na janela de multimédia nem na vista remota, nunca é usada nos nomes dos ficheiros exportados e nunca é incluída nos relatórios de erros, e o item mantém o seu próprio nome. As notas acompanham os respetivos itens quando estes são movidos, ordenados ou descarregados novamente, e desativar a definição apenas as oculta. Está desativada por defeito, em Interface e Atalhos, nas Definições.
- ✨ **Zoom/Deslocamento**: Duas novas definições ajudam a deslocar uma imagem com zoom exatamente na horizontal ou na vertical, o que é difícil de acertar ao arrastar a respetiva miniatura, sobretudo quando o zoom é grande. **Mostrar setas nas imagens com zoom** traz de volta as setas na parte de cima da miniatura de uma imagem com zoom, que continua a poder ser arrastada: clique numa seta para deslocar a imagem um pouco ou mantenha-a premida para que continue a deslocar-se, com o rato ou com o dedo. Com **Manter a tecla Shift premida para deslocar imagens com zoom em linha reta**, manter a tecla Shift premida enquanto arrasta a miniatura faz com que a imagem só se desloque na direção em que a estiver a arrastar mais. Shift + clique continua a selecionar um intervalo de itens multimédia, e Shift + roda do rato continua a fazer zoom. Ambas estão desativadas por defeito, em Interface e Atalhos, nas Definições.
- ✨ **Anular na Lista de Multimédia**: Uma nova definição, **Anular alterações na lista de multimédia**, permite anular facilmente as ações de ocultar, eliminar e mover itens multimédia, por exemplo depois de um clique errado durante uma reunião. Depois de cada uma destas alterações, o M³ mostra um botão **Anular** durante alguns segundos, e Ctrl+Z (Cmd+Z num Mac) anula as alterações recentes, uma de cada vez, até às últimas 20, enquanto não for mostrado outro dia ou perfil. Mover inclui mudar a ordem, ao arrastar ou com **Mover para cima**/**Mover para baixo**, bem como **Mover para a secção** e **Repor a ordem**. Nos campos de texto, Ctrl+Z continua a anular o texto escrito. Está desativada por defeito, em Interface e Atalhos, nas Definições.
- ✨ **Preparar a Multimédia**: Passa a ser possível preparar um item multimédia na janela principal do M³ antes de alguém o ver. **Preparar**, no menu de cada vídeo, ficheiro de áudio e imagem, e a duração na miniatura de um vídeo ou ficheiro de áudio abrem o item numa vista própria, com a indicação de que não está em direto e uma moldura verde tracejada, onde nada chega à janela de multimédia. Substitui a janela para definir horários de início e fim personalizados. Aí, um vídeo é reproduzido sem som, com uma barra de tempo e botões (ou as teclas ← e →) para recuar ou avançar um fotograma de cada vez. O respetivo início e fim definem-se ao arrastar as alças de uma barra verde (a imagem acompanha-as), com **Começar aqui** e **Terminar aqui** ou ao introduzir tempos exatos, e a vista mostra durante quanto tempo é reproduzido no ecrã. Aí, também é possível fazer zoom numa imagem e deslocá-la, num tamanho maior do que na miniatura, que a acompanha, com as setas e o arrastar com a tecla Shift das novas definições de Zoom/Deslocamento, quando estão ativadas. As alterações são aplicadas de imediato, e **Anular alterações** repõe o que o item tinha quando a vista foi aberta. Depois, **Mostrar no ecrã** mostra o item, tal como o respetivo botão de reprodução.

## v26.12.0

### ✨ Novas Funcionalidades

- ✨ **Vista Remota**: O temporizador remoto passa a ser a vista remota, com uma secção própria nas Definições. Além do temporizador, pode mostrar a contagem decrescente para a reunião (a partir do horário das reuniões), os nomes dos participantes do Zoom que levantaram a mão e, em versão beta, as imagens e os vídeos que a janela de multimédia mostra (o dispositivo reprodu-los ele próprio, sem som e a par do M³, com o tempo restante nos vídeos), cada um com o seu próprio interruptor. Mantém o ecrã do dispositivo ligado, a menos que **Manter o ecrã ligado** esteja desativado no M³, e é preta, sejam quais forem as cores da janela do temporizador. Agora, um tablet ou telemóvel tem de ser emparelhado antes de poder ver alguma coisa: leia o código QR que o M³ mostra, ou abra o endereço e introduza o código de 6 dígitos, que muda a cada minuto e só funciona enquanto o M³ o mostrar. Os dispositivos emparelhados ficam memorizados, podem mudar de nome ou ser esquecidos, e um novo botão da vista remota na ilha de ações mostra se algum está ligado e abre a respetiva janela pop-up, com o código QR, o código e os dispositivos emparelhados. Nos dias de reunião, o M³ abre essa janela pop-up sozinho depois dos passos do Zoom e da verificação dos cânticos, até que se ligue um dispositivo emparelhado. Os perfis que usavam o temporizador remoto mantêm-no ativado, na mesma porta; o tablet de cada um só tem de ser emparelhado uma vez.

## v26.11.6

### ✨ Novas Funcionalidades

- ✨ **Zoom na Televisão**: Antes de cada reunião, o M³ passa a perguntar se alguma das partes do dia vai ser apresentada por alguém no Zoom (na reunião de fim de semana, se o orador vai estar no Zoom). Se for o caso, ajuda-o a preparar a janela do Zoom na televisão, para que todos no salão possam ver quem estiver no Zoom quando chegar a altura da sua parte: oculta a janela de multimédia por um momento para que possa verificar se a janela do Zoom está na televisão e ocupa o ecrã todo, explica como a colocar em ecrã inteiro se não ocupar, volta a mostrar a janela de multimédia por cima da janela do Zoom, indica os botões que ocultam e mostram a janela de multimédia quando chegar a altura de mostrar a janela do Zoom e, por fim, avisa-o quando estiver tudo pronto. Com o Gestor de Reuniões do Zoom ativado, o M³ também move a segunda janela do Zoom para a televisão e coloca-a ele próprio em ecrã inteiro. Para deixar de ver a pergunta, escolha **Não voltar a perguntar** ou desative **Ajudar a configurar o Zoom para os participantes remotos** nas Definições, em Reuniões da Congregação.
- ✨ **Verificação dos Cânticos Antes da Reunião**: Num dia de reunião, o M³ passa a verificar os cânticos do dia assim que a multimédia estiver carregada, e de novo sempre que mudarem, até a reunião começar. Se um cântico aparecer mais do que uma vez na reunião, se a reunião de fim de semana ainda não tiver um cântico para o discurso público ou se, durante a visita do superintendente de circuito, o cântico depois do discurso dele ainda não tiver sido adicionado, avisa-o num ecrã que cobre a janela inteira. A partir daí, **Mostrar** leva ao cântico, **É propositado** e **Não há discurso público esta semana** fazem com que deixe de perguntar sobre isso nesse dia, e **Adicionar o cântico** abre o seletor de cânticos para essa parte da reunião. O ecrã mantém-se até responder, mesmo que a reunião comece. Depois de **Mais tarde**, volta a perguntar uma vez 5 minutos antes da reunião, se ainda houver algo por corrigir. Ao adicionar um cântico que já está na reunião, passa a ser pedida confirmação primeiro, e o aviso sobre cânticos que aparecem mais do que uma vez passa também a ser mostrado na reunião de semana.
- ✨ **Temporizador do Conselho**: Uma nova definição, **Cronometrar o conselho separadamente**, cronometra como uma parte separada o minuto de conselho depois da Leitura da Bíblia e de cada parte da secção Empenhe-se no Ministério, e mostra-o por baixo da parte que o antecede. **Parte seguinte** passa da parte do estudante para o conselho e depois para a parte seguinte, para que o presidente veja quanto resta do minuto, enquanto o tempo do próprio estudante continua a ser registado para o relatório de tempos, onde o conselho tem uma linha própria. O programa da reunião, as horas de início previstas e o indicador de reunião adiantada/atrasada mantêm-se iguais. Está desativada por defeito, em Temporizador da Reunião, nas Definições.

## v26.11.5

### ✨ Novas Funcionalidades

- ✨ **Visita do Superintendente de Circuito e Semana do Memorial**: Durante a visita do superintendente de circuito e a semana do Memorial, uma etiqueta ao lado da data, no topo da janela, indica-o. Passe o rato sobre ela para ver o que muda no dia selecionado, como a passagem da reunião de semana para terça-feira, a multimédia que o M³ oculta nessa altura ou a reunião que o Memorial substitui. No dia habitual da reunião de semana durante a visita, ou no dia de reunião que o Memorial substitui, a página vazia passa a explicar por que razão não há reunião, com um botão que leva à terça-feira ou ao Memorial. No calendário, os dias de reunião dessa semana ficam com a cor da semana, e o nome da semana aparece por baixo das datas.
- ✨ **Linux em ARM**: O M³ passa também a estar disponível para computadores Linux com processador ARM de 64 bits (arm64), como um Raspberry Pi 4 ou 5 com o respetivo sistema de 64 bits, ou um portátil com processador Snapdragon a executar Linux: como AppImage, que se atualiza sozinho tal como o de x86_64, e na Snap Store. É uma novidade, por isso, por favor, comunique tudo o que não funcionar no seu computador.

## v26.11.4

### ✨ Novas Funcionalidades

- ✨ **Mover para Outra Secção**: O menu de um item multimédia passa a ter um submenu **Mover** com Mover para cima, Mover para baixo e as outras secções do dia, para enviar o item para outra secção com um clique, em vez de o arrastar até lá. Com vários itens selecionados, **Mover para a secção** junta-os todos no fim da secção que escolher; uma secção onde todos já estejam não é proposta.

## v26.11.3

### ✨ Novas Funcionalidades

- ✨ **Multimédia que o Seu Computador Não Consegue Reproduzir**: Em alguns computadores, certos vídeos são reproduzidos sem imagem ou sem som: um vídeo HEVC numa placa gráfica que não o consegue descodificar, um vídeo AVI ou MPEG-4 antigo, ou um filme com som AC-3 ou DTS. O M³ passa a avisá-lo assim que encontra um, no item multimédia e num aviso, e o painel antes da reunião lembra-o disso, para que possa resolver o problema bem antes de precisar dele. Também deixa de sugerir que desative a aceleração de hardware para esse tipo de vídeo, o que só pioraria as coisas. A opção Converter cria uma cópia que pode ser reproduzida em qualquer computador e, sempre que possível, usa a sua placa gráfica, para que o M³ e a reunião continuem a decorrer sem problemas. O progresso aparece no item multimédia e na janela pop-up Sincronização de multimédia, onde também pode cancelar a conversão. Um ficheiro que importou é substituído pela cópia convertida; um ficheiro da sua pasta partilhada fica como está, e o M³ reproduz uma cópia convertida guardada neste computador.

## v26.11.2

### ✨ Novas Funcionalidades

- ✨ **PIN das Definições**: As definições de um perfil já podem ser protegidas com um PIN, para que nada seja alterado por engano. Defina um em Definições > Avançado. Também é necessário para eliminar o perfil. Se for esquecido, alguém autorizado a alterar as definições pode removê-lo através dos passos indicados no Guia do utilizador.

## v26.11.0

### ✨ Novas Funcionalidades

- ✨ **Temporizador Remoto**: A página do temporizador para o tablet na tribuna tem uma disposição de foco opcional, que se ativa nas Definições. Mostra o tempo num grande anel de progresso que fica amarelo no último minuto e depois vermelho, com o tempo excedido (+02:18), e mostra ao lado os participantes do Zoom com a mão levantada, pela ordem em que a levantaram: os quatro primeiros pelo nome, com uma contagem dos restantes. Cada nova mão faz piscar "Mão levantada" durante três segundos, e a lista é atualizada à medida que as mãos são levantadas e baixadas. A apresentação atual continua a ser a predefinida.
- ✨ **Gestor de Reuniões do Zoom (beta, Windows)**: As mãos levantadas já podem ser comunicadas sem qualquer controlo sobre os participantes. Com "Só me avisar das mãos levantadas" ativado (no auxiliar de mãos levantadas, nas Definições), o M³ continua a detetar quem levanta a mão, na sua notificação e na janela do temporizador para o presidente, mas não mostra botões para ligar o som de um participante ou baixar-lhe a mão: isso fica a cargo do operador de áudio e vídeo, no próprio Zoom. Útil quando o Zoom não mostra os controlos dos participantes de que o M³ precisa, ou quando o operador prefere manter o controlo.

## v26.10.2

### ✨ Novas Funcionalidades

- ✨ **Sugestões de Funcionalidades**: De vez em quando, o M³ sugere uma funcionalidade que um perfil ainda não utiliza, numa pequena janela "Sabia que…?" que explica o que essa funcionalidade faz. Mostra no máximo uma sugestão de cada vez que um perfil é aberto, nunca desde 15 minutos antes de uma reunião até ao fim dela, e memoriza cada resposta: "Lembrar-me mais tarde" envia a sugestão para o fim da fila, "Não, obrigado" oculta-a de vez e "Deixar de sugerir funcionalidades" desativa todas as sugestões para o perfil. Um "Não" no assistente de configuração inicial também conta, e as respostas podem ser repostas nas Definições, em Avançado.
- ✨ **Gestor de Reuniões do Zoom (beta, Windows)**: O M³ já pode organizar a própria janela e a janela da reunião do Zoom nos seus ecrãs. Dois novos passos no assistente de configuração do Zoom perguntam onde deve ficar a reunião do Zoom. Num mapa dos seus ecrãs, escolhe o ecrã do Zoom (nunca aquele que a janela de multimédia ocupa) e se o Zoom o ocupa sozinho ou o partilha com o M³. Depois, num desenho desse ecrã com a sua forma real, arrasta um divisor para o dividir entre as duas janelas; o divisor encaixa nas proporções habituais. Assim que a reunião abre, o M³ abre a lista de participantes do Zoom, se o tiver pedido, coloca depois as duas janelas no lugar e, a partir daí, mantém o Zoom nessa posição: quando o Zoom move ou redimensiona a janela sozinho (depois de uma partilha de ecrã ou quando a lista de participantes abre ou fecha), o M³ volta a pô-lo no lugar, enquanto uma janela que mova manualmente fica onde a colocou até à próxima reunião. Sempre que o M³ move o Zoom por iniciativa própria, uma notificação avisa-o e permite-lhe parar isso de imediato, até o M³ ser reiniciado ou de vez. Enquanto o Zoom partilha a janela de multimédia, o que oculta a janela da reunião do Zoom, o M³ abre a lista de participantes do Zoom no lugar dela, para que continue a ver quem levanta a mão para comentar. Com a opção "Meeting window view" do Zoom definida como "Dual window" ("Use dual monitors" nas versões mais antigas do Zoom), a segunda janela do Zoom fica em ecrã inteiro atrás da janela de multimédia, por isso basta ocultar a janela de multimédia para a ver. O M³ também pode ajustar as duas janelas lado a lado com a função Ajustar do próprio Windows, para que, ao arrastar o limite entre elas, ambas sejam redimensionadas. Um botão "Organizar janelas" na janela pop-up do Zoom volta a pôr tudo no lugar a qualquer momento, e a disposição pode ser alterada mais tarde nas Definições, em Gestor de Reuniões do Zoom. A disposição é guardada para cada computador, pois depende dos respetivos ecrãs.

## v26.10.1

### ✨ Novas Funcionalidades

- ✨ **Gestor de Reuniões do Zoom (beta, Windows)**: Uma nova integração que controla o Zoom por si em cada reunião. Pode abrir a reunião do Zoom da sua congregação quando a música de fundo começa antes da reunião. Quando a música para, pouco antes do início da reunião, liga o áudio do computador, liga o microfone, liga o vídeo do anfitrião e silencia todos, sem lhes permitir ligar o som. Quando há música antes ou depois de uma reunião, faz o contrário: desliga o áudio do computador, desliga o vídeo do anfitrião e volta a permitir que todos liguem o som (e pede-lhes que o façam). Também pode partilhar automaticamente a janela de multimédia no Zoom enquanto é mostrada multimédia, e garante que o que é partilhado é a janela de multimédia e nunca outra coisa do seu ecrã. Um novo botão do Zoom na ilha de ações mostra se foi encontrada uma janela de reunião do Zoom e permite-lhe executar estes passos manualmente. Um assistente de configuração, proposto quando ativa a opção (no Windows, o assistente de configuração inicial passa a propô-lo em vez da partilha de ecrã por atalho de teclado) e disponível a qualquer momento através do botão do Zoom ou das Definições, verifica o seu Zoom, identifica os nomes dos botões do microfone e da câmara na sua língua e testa cada passo consigo. Quando o M³ é iniciado, também verifica se tudo o que automatiza no Zoom funciona e, se necessário, abre a reunião nos dias de reunião, na hora e quinze minutos que antecedem o início (se já houver outras pessoas na reunião, limita-se a observar, sem premir nada); se algo não funcionar, avisa-o e põe em pausa as automatizações do Zoom até ser reiniciado ou até uma nova verificação ser bem-sucedida, para que nada corra mal durante a reunião. Esta verificação está ativada por defeito e pode ser desativada nas Definições. À medida que cada um destes passos é bem-sucedido, os lembretes correspondentes nas listas de verificação antes e depois da reunião das ações rápidas da reunião são marcados sem que tenha de o fazer, com a indicação de que foram feitos automaticamente no Zoom. Como não pode ser usado em conjunto com a partilha de ecrã por atalho de teclado, as Definições indicam-no na opção que estiver indisponível, com o nome da que deve ser desativada. Funciona seja qual for a língua do Zoom e não precisa de nada instalado além do próprio Zoom.

- ✨ **Temporizador da Reunião**: Agora também é possível adicionar partes personalizadas nos dias de reunião, para atualizações do Corpo Governante, programas especiais e tudo o que não faça parte do programa habitual. Cada uma é cronometrada como qualquer outra parte, e o nome e a duração podem ser alterados na janela pop-up do temporizador ou na lista de partes.

- ✨ **Temporizador da Reunião**: Acesso mais rápido ao temporizador. Ao passar o rato sobre o botão do temporizador na ilha de ações, passa a ser mostrada a parte que está a ser cronometrada, com os botões Iniciar, Pausar, Parar e Parte seguinte, sem abrir a janela pop-up (uma definição, ativada por defeito). Uma nova definição também mantém a lista completa de partes e os controlos do temporizador num painel fixo do lado direito da janela principal, sempre à vista.

- ✨ **Temporizador da Reunião**: Uma nova apresentação da contagem decrescente, "Relógio analógico com arco de tempo", mostra o tempo restante de uma parte como um setor no mostrador de um relógio analógico, do ponteiro dos minutos até ao fim previsto, para que, com um só olhar, veja a hora atual e o tempo que falta. O tempo excedido aparece como um setor vermelho. Também funciona na contagem decrescente antes da reunião e no modo de contagem crescente.

- ✨ **Temporizador da Reunião**: A contagem decrescente antes da reunião passa a ter o rótulo "A reunião começa daqui a", e a janela do temporizador mostra o nome da parte que está a ser cronometrada, para que "4:59" já não possa ser confundido com a hora atual.

- ✨ **Temporizador da Reunião**: Os tempos registados de cada dia podem ser apagados de uma só vez, após uma confirmação, na janela pop-up do temporizador ou no painel fixo.

- ✨ **Gestor de Reuniões do Zoom (beta, Windows)**: Um novo auxiliar de mãos levantadas. Durante uma reunião, o M³ vigia a lista de participantes do Zoom para detetar mãos levantadas. Quando alguém levanta a mão, uma notificação no M³ permite ao operador ligar o som desse participante com um clique e, quando ele terminar de falar, voltar a silenciá-lo e baixar-lhe a mão com outro; o botão do Zoom na ilha de ações mostra as mãos levantadas com os mesmos botões. Cada ação é feita na própria linha desse participante no Zoom, pelo seu nome exato, e o M³ não mexe em ninguém quando dois participantes têm o mesmo nome. Se o temporizador da reunião estiver ativado, aparece também uma mão grande com o nome do participante na janela do temporizador, para o presidente, e esta pode ser mostrada manualmente a partir das janelas pop-up do temporizador ou do Zoom. O M³ identifica como o Zoom assinala as mãos levantadas na sua língua com um único botão (que levanta e baixa a sua própria mão), também proposto no assistente de configuração.

- ✨ **Temporizador da Reunião**: Um novo temporizador remoto opcional. Quando ativado, o M³ disponibiliza uma cópia só de leitura da janela do temporizador como página web na rede local, para que um tablet ou telemóvel na tribuna mostre ao orador o tempo restante sem que este apareça no ecrã da congregação nem numa partilha do Zoom. A página acompanha o temporizador em tempo real (partes, contagem decrescente antes da reunião, relógio, cores de tempo excedido, alerta de mão levantada) e todos os controlos continuam no M³. Os endereços a abrir são mostrados na janela pop-up do temporizador, com um botão para copiar.

- ✨ **Assistente de Configuração Inicial**: O assistente de configuração inicial passa a perguntar se guarda os ficheiros das reuniões numa aplicação de armazenamento na nuvem, como Dropbox, OneDrive, iCloud Drive ou Google Drive. Se for o caso, ajuda-o a escolher aí uma pasta partilhada e mostra como funciona: o M³ cria uma pasta para cada uma das próximas reuniões, com a data da reunião no nome, e os ficheiros colocados nela são adicionados automaticamente a essa reunião, em todos os computadores que usam a pasta.

## v26.9.0

### ✨ Novas Funcionalidades

- ✨ **Ações Rápidas Antes/Depois da Reunião**: Um novo painel com botões grandes ajuda nos momentos que antecedem cada reunião e logo a seguir a ela — uma contagem decrescente em tempo real, iniciar/parar a música de fundo com um toque, iniciar/parar a gravação e uma lista de verificação por congregação, agrupada em categorias e editável nas Definições. O painel antes da reunião fecha-se automaticamente quando a reunião começa e a lista de verificação está concluída (ou após um curto período de tolerância), e pode sempre ser fechado manualmente.

## v26.8.0

### ✨ Novas Funcionalidades

- ✨ **Redesenho de Toda a Aplicação**: Uma ampla renovação visual e de interação nas caixas de diálogo, na lista de multimédia e no cabeçalho, nas Definições e no assistente de configuração inicial. O assistente de configuração inicial passa a mostrar uma pergunta por ecrã, com uma barra de progresso. Todos os pedidos ao utilizador foram substituídos por uma caixa de diálogo uniforme, com a identidade visual da aplicação, e a seleção de intervalos de páginas de PDF (nas importações de publicações e por arrastar e largar) passa a usar uma grelha de miniaturas em vez de um campo de texto livre. Adicionada uma nova visita guiada de início rápido depois de concluído o assistente de configuração inicial. Inclui também um novo estilo para cartões e cabeçalhos, com sombras adaptadas ao modo escuro, e várias correções de contraste no modo escuro (rótulos de campos em foco, percentagens do progresso de download).
- ✨ **Página de Definições**: Reorganizada numa disposição de dois painéis, com uma nova secção Preferências globais para as opções de atualização automática e de atualizações beta, que saíram da caixa de diálogo Sobre esta aplicação (agora apenas informativa).
- ✨ **Botão Adicionar Mais Multimédia**: Adicionada uma definição para escolher exatamente que secções da reunião mostram o botão de atalho "Adicionar mais multimédia", bem como uma definição para um modo compacto (só com o ícone).
- ✨ **Lista de Multimédia**: Os itens passam a mostrar marcadores de carregamento enquanto são adicionados, em vez de aparecerem vazios; os grupos de multimédia mostram no seu indicador o número de itens ocultos (por exemplo, "9 itens (ocultos: 2)"); os itens dentro de um grupo podem ser reordenados com arrastar e largar; e, em janelas muito estreitas, os itens recolhem-se em etiquetas compactas com dica, em vez de sobrecarregarem a linha.

## v26.7.7

### ✨ Novas Funcionalidades

- ✨ **Qualidade da Pré-visualização da Multimédia**: A pré-visualização da multimédia passa a renderizar os fotogramas de vídeo através de canvas, com redução de escala de alta qualidade, o que corrige as pré-visualizações serrilhadas ou desfocadas (sobretudo em conteúdos com muito texto, como os cânticos). A pré-visualização também se desativa automaticamente se tiver de corrigir repetidamente o desfasamento da reprodução num mesmo vídeo, com uma forma de a voltar a ativar com um clique.

## v26.7.6

### ✨ Novas Funcionalidades

- ✨ **Exclusão de Vídeos do Estudo bíblico de congregação**: Adicionada uma definição para excluir os vídeos de determinadas publicações no Estudo bíblico de congregação (por defeito, o livro **Seja Corajoso e Ande com Deus**), com um seletor de publicações que permite pesquisar.
- ✨ **Números de Página dos Documentos**: As listas de Multimédia de publicações e de importação de JWPUB passam a mostrar o número de página de cada documento (ou os números, quando tem várias páginas) a seguir ao título. Isto pode ajudá-lo a encontrar rapidamente determinada multimédia quando sabe o número da página onde se encontra.

## v26.7.4

### ✨ Novas Funcionalidades

- ✨ **Recuperação de Multimédia em Falta**: Os itens multimédia cujo ficheiro local desapareceu (por exemplo, apagado pela limpeza automática da cache ou removido manualmente) passam a mostrar um botão de reprodução desativado, uma legenda "em falta" com o nome do ficheiro a procurar e uma nova ação "Localizar ficheiro" para voltar a associar o item a um ficheiro no disco.
- ✨ **Aviso de Compatibilidade**: Adicionado um banner, que pode ser fechado, a avisar os utilizadores de combinações de sistema operativo/arquitetura que em breve deixarão de ser suportadas (macOS 12 Monterey e Windows de 32 bits) para que atualizem o sistema antes de as futuras atualizações da aplicação exigirem um sistema mais recente.

## v26.7.0

### ✨ Novas Funcionalidades

- ✨ **Reprodução de Áudio Associado**: Adicionado suporte para reproduzir o áudio de um ficheiro juntamente com o vídeo de outro ficheiro. Isto pode ser útil para reproduzir apresentações de diapositivos em vídeo com música de acompanhamento.
- ✨ **Disposição da Multimédia da Pasta Partilhada**: Adicionada a memorização da ordem dos itens multimédia e das secções nas pastas partilhadas. Isto garante que a lista de multimédia é apresentada da mesma forma, mesmo quando a pasta partilhada é sincronizada entre dispositivos.

## v26.6.1

### ✨ Novas Funcionalidades

- ✨ **Pré-visualização da Multimédia**: Adicionada uma sobreposição com a pré-visualização da multimédia em tempo real, que pode ser ativada ou desativada nas definições ou no menu da janela de multimédia.
- ✨ **Pesquisar multimédia**: Adicionada uma caixa de pesquisa rápida na lista de multimédia, que permite encontrar rapidamente a multimédia pelo título. Para a usar, basta premir o atalho de teclado habitual de pesquisa (Ctrl+F ou Cmd+F).
- ✨ **Filtrar definições**: Adicionada uma caixa de filtro na página de definições, que permite encontrar definições por palavra-chave ou categoria. Para a usar, basta clicar no botão Pesquisar no canto superior direito da página de definições ou premir o atalho de teclado habitual de pesquisa (Ctrl+F ou Cmd+F).
- ✨ **Aviso de Sobreposição da Música de Fundo**: Adicionada uma notificação de aviso quando é iniciada multimédia enquanto a música de fundo está a tocar. Os utilizadores podem optar por parar a música de fundo a partir da notificação.

## v26.6.0

### ✨ Novas Funcionalidades

- ✨ **Temporizador**: Adicionados modos de apresentação analógicos e o estado no relatório de tempos.
- ✨ **Perfis**: Adicionadas a importação e a exportação das definições do perfil nas definições avançadas e no assistente de configuração inicial.
- ✨ **Janela de Multimédia**: Adicionado suporte para ocultar automaticamente a janela de multimédia após a reprodução, quando esta estava inicialmente oculta. Isto é prático, por exemplo, quando um orador remoto pretende mostrar imagens.

## v26.5.0

### ✨ Novas Funcionalidades

- ✨ **Importação de PDF**: Adicionado um novo processo de importação de PDF à caixa de diálogo Multimédia de publicações, que permite importar automaticamente a versão em PDF de uma publicação como imagens individuais, quando pretendido.

## v26.4.8

### ✨ Novas Funcionalidades

- ✨ **JW Stream**: Adicionado o JW Stream à lista de sites que podem ser espelhados.

## v26.4.0

### ✨ Novas Funcionalidades

- ✨ **Temporizador da Reunião**: Foi adicionada uma nova funcionalidade de temporizador da reunião. É opcional e pode ser ativada nas definições avançadas, se pretender. O temporizador pode ser usado para permitir que o operador de multimédia acompanhe o tempo gasto nas partes da reunião, ou para mostrar o tempo gasto na parte atual da reunião num ecrã dedicado, visível apenas para o orador.

## v26.3.0

### ✨ Novas Funcionalidades

- ✨ **Multimédia do Memorial**: A obtenção automática da multimédia do Memorial já não está em beta! A aplicação vai descarregar automaticamente o vídeo de boas-vindas do Memorial e a imagem a mostrar durante o Memorial, quando estiverem disponíveis na língua configurada.
- ✨ **Velocidade de Reprodução**: Adicionado o controlo da velocidade de reprodução, com indicador visual e reposição manual. Esta funcionalidade só está visível se for ativada nas definições avançadas.
- ✨ **Cânticos em Pinyin**: Adicionada uma opção para substituir os cânticos pelas versões em pinyin nas reuniões realizadas em chinês.

## v26.2.0

### ✨ Novas Funcionalidades

- ✨ **Verificação do Espaço em Disco**: Adicionada uma funcionalidade para monitorizar o espaço em disco e avisar quando há pouco espaço.

## v26.1.5

### ✨ Novas Funcionalidades

- ✨ **Multimédia do Memorial**: Obtém automaticamente o banner e o vídeo de introdução do Memorial nas línguas suportadas quando a data do Memorial é selecionada.

## v26.1.0

### ✨ Novas Funcionalidades

- ✨ **Sincronização Automática do Horário das Reuniões**: Adicionada a possibilidade de sincronizar automaticamente as datas e horas das reuniões com o site oficial. Esta funcionalidade está ativada por defeito e pode ser acionada manualmente ou desativada nas definições avançadas.
- ✨ **Alterações Futuras do Horário**: Ao criar uma congregação através da pesquisa no site, a aplicação passa a incluir as alterações futuras do horário, se estiverem disponíveis.
- ✨ **Cache Partilhada nas Instalações para Todo o Computador**: As instalações para todo o computador passam a partilhar, por defeito, uma pasta de dados comum, o que otimiza a utilização do armazenamento e da largura de banda entre vários utilizadores do mesmo computador.

## v25.12.2

### ✨ Novas Funcionalidades

- ✨ **Botões de zoom/deslocamento**: Adicionada a possibilidade de manter premidos os botões de zoom e de deslocamento para um ajuste contínuo.

## v25.12.0

### ✨ Novas Funcionalidades

- ✨ **Menu de Contexto com Seleção Múltipla**: Adicionado suporte para as ações do menu do botão do lado direito do rato quando há vários itens multimédia selecionados.
- ✨ **Atalhos de Teclado**: Adicionados `Ctrl/Cmd+A` para selecionar toda a multimédia, `H` para ocultar a multimédia selecionada e `Shift+Up/Down` para navegar na seleção com o teclado.
- ✨ **Definições de Vídeos do Estudo de A Sentinela**: Adicionada uma definição para excluir os vídeos adicionais do Estudo de A Sentinela.
- ✨ **Secções Recolhíveis**: Adicionada a possibilidade de recolher as secções nos dias sem reunião, para uma vista mais limpa.
- ✨ **Site JW Events**: Adicionada a possibilidade de apresentar o site JW Events, além do site oficial principal.
- ✨ **Personalização da Importação de Listas de Reprodução**: Adicionada a possibilidade de personalizar o prefixo que é acrescentado aos itens multimédia ao importar listas de reprodução JW.
- ✨ **Navegação após o Espelhamento do Site**: Adicionada uma opção para ir automaticamente para a lista de multimédia depois de parar o espelhamento do site.
- ✨ **Controlos de Gravação do OBS**: Adicionada a possibilidade de controlar as gravações do OBS.
- ✨ **Pré-visualização do Texto do Ano**: Adicionada a possibilidade de pré-visualizar o texto do ano seguinte a partir de dezembro de cada ano.
- ✨ **Notificações de Atualização**: Adicionadas notificações de aviso quando é executada uma versão beta ou quando as atualizações estão desativadas, e melhorada a apresentação do progresso do download das atualizações.
- ✨ **Definições de Aceleração de Hardware**: Adicionada uma opção para desativar permanentemente a aceleração de hardware, se necessário.

## v25.11.0

### ✨ Novas Funcionalidades

- ✨ **Seleção de Multimédia de JWPUB**: Adicionada uma forma de selecionar itens multimédia individuais de ficheiros JWPUB.
- ✨ **Foco Automático da Janela de Multimédia**: Adicionada uma definição opcional para focar automaticamente a janela de multimédia após a partilha de ecrã do Zoom.
- ✨ **Sobreposição do Cursor na Televisão**: Melhorada a sobreposição do cursor na janela do site, para que o cursor do rato fique mais visível nas televisões.
- ✨ **Gravação da Reunião**: Adicionada uma nova funcionalidade de gravação da reunião, para controlar uma aplicação de gravação externa.
- ✨ **Pesquisa no Site**: Adicionada a possibilidade de pesquisar multimédia ou publicações no site com a pesquisa inteligente.
- ✨ **Importação Manual Fácil de Publicações**: Adicionada a possibilidade de importar facilmente publicações do site oficial, como revistas, livros, programas e convites.
- ✨ **Melhorias para Línguas Gestuais**: Adicionada uma confirmação antes de reproduzir ficheiros inteiros nas línguas gestuais e o suporte para selecionar vários clipes, por exemplo, quando vários parágrafos devem ser lidos seguidos.
- ✨ **Navegação nos Clipes**: Adicionada a duração aos itens da lista de clipes e melhorada a navegação nos clipes.
- 🛠️ **Janela de Multimédia**: Garantido que a janela de multimédia fica visível quando a reprodução começa, mesmo que antes estivesse oculta.

## v25.10.1

### ✨ Novas Funcionalidades

- ✨ **Assistente de Configuração Inicial – Passo do Zoom**: Adicionado um passo de integração com o Zoom ao assistente de configuração inicial, para facilitar a primeira configuração.
- ✨ **Melhorias no Seletor de Ecrã**: Mostra uma representação visual exata de todos os ecrãs, bem como o tamanho e a posição atuais da janela principal, no menu da janela de multimédia. Assim, é mais fácil escolher o ecrã correto onde a janela de multimédia deve ser mostrada.
- ✨ **Preferência da Janela de Multimédia**: A aplicação passa a memorizar o ecrã preferido para mostrar a janela de multimédia, se o utilizador o tiver indicado.

## v25.10.0

### ✨ Novas Funcionalidades

- ✨ **Iniciar Reprodução em Pausa**: Adicionada uma nova definição que permite iniciar a reprodução em pausa, o que pode ser útil para os operadores de áudio e vídeo prepararem tudo (por exemplo, iniciar a partilha no Zoom) antes de a multimédia começar a ser reproduzida na janela de multimédia.
- ✨ **Notificações de Atualização**: Os utilizadores passam a ser avisados das atualizações através de um banner na aplicação, que também permite instalar as atualizações de imediato, em vez de esperar pelo próximo reinício da aplicação.
- ✨ **Eventos Personalizados**: Adicionados hooks de eventos opcionais, que podem acionar atalhos de teclado quando são detetados determinados eventos. Isto pode ser útil para os operadores de áudio e vídeo executarem ações automaticamente fora da aplicação. Por exemplo, as luzes inteligentes poderiam ser ligadas e desligadas antes e depois da reprodução de multimédia em auditórios onde são usados projetores; ou pode ser executado um script depois de ser reproduzido o último cântico de uma reunião, para automatizar várias ações numa reunião do Zoom.

## v25.9.1

### ✨ Novas Funcionalidades

- ✨ **Janela de Multimédia Sempre em Primeiro Plano e Comportamento em Ecrã Inteiro**: Corrigido e melhorado o comportamento de manter a janela de multimédia sempre em primeiro plano, que agora se ajusta dinamicamente consoante o estado de ecrã inteiro.
- ✨ **Definição do Formato da Data**: Adicionada uma definição de utilizador para configurar o formato de apresentação das datas.
- ✨ **Transição Cruzada da Multimédia**: Implementadas transições cruzadas (crossfade) na janela de multimédia, em vez da transição mais brusca com desvanecimento para preto que existia antes.
- ✨ **Paragem Automática da Música**: Otimizado o comportamento da paragem automática da música de fundo, para funcionar da mesma forma quer a música tenha sido iniciada automaticamente ou não
- ✨ **Clique em Janelas Inativas no macOS**: Ativada a passagem dos cliques do rato na janela principal no macOS, o que deverá facilitar o controlo da aplicação mesmo quando esta não está em foco.

## v25.9.0

### ✨ Novas Funcionalidades

- ✨ **Melhorias na Janela Pop-up de Downloads**: Adicionados um botão para atualizar e o agrupamento dos downloads por data na janela pop-up de downloads.
- ✨ **Memória da Ordem da Multimédia da Pasta Partilhada**: Adicionada a memorização da ordem das secções para os itens multimédia da pasta partilhada.

## v25.8.3

### ✨ Novas Funcionalidades

- ✨ **Transições de Desvanecimento da Janela de Multimédia**: Adicionada uma nova definição avançada para fazer a janela de multimédia aparecer e desaparecer gradualmente, com transições visuais mais suaves.
- ✨ **Controlo da Duração das Imagens e Acompanhamento do Progresso**: Adicionados o controlo da duração das imagens e o acompanhamento do progresso nas secções repetidas.

## v25.8.1

### ✨ Novas Funcionalidades

- ✨ **Secções de Multimédia Personalizadas**: Sistema completo para criar, editar e gerir secções de multimédia personalizadas, com personalização de cores e reordenação por arrastar e largar.
- ✨ **Divisores de Multimédia**: Adicione divisores com título nas listas de multimédia para uma melhor organização, com opções para os posicionar no topo ou no fundo.
- ✨ **Modo de Repetição de Secção**: Ative a reprodução contínua em secções específicas para repetir a multimédia sem interrupções.
- ✨ **Integração com o Zoom**: Início e paragem automáticos da partilha de ecrã, coordenados com a reprodução de multimédia.

## v25.7.0

### ✨ Novas Funcionalidades

- Não há novas funcionalidades nesta versão!

## 25.6.0

### ✨ Novas Funcionalidades

- ✨ **Definição de ligação limitada**: Adicionada uma nova definição para reduzir a utilização da largura de banda de download em ligações limitadas.
- ✨ **Melhoria do tratamento de multimédia em fluxo contínuo**: Melhor suporte para multimédia em fluxo contínuo, reduzindo os problemas relacionados com a latência.

## 25.5.0

### ✨ Novas Funcionalidades

- 🖼️ **Opção de atraso de OBS para imagens**: Adicionar uma definição OBS Studio para atrasar as alterações de cena ao apresentar imagens, melhorando as transições.
- 🔊 **Suporte para o formato de áudio `.m4a`**: Adicionar compatibilidade para ficheiros de áudio `.m4a` para expandir os tipos de multimédia suportados.

## 25.4.0

### ✨ Novas Funcionalidades

- 🇵🇭 **Nova Língua: Tagalo**: Adicionado suporte para tagalo, o que alarga as capacidades multilingues da aplicação.
- 🎞 **Suporte para o formato de vídeo `.m4v`**: Agora é possível reproduzir ficheiros `.m4v`, melhorando a compatibilidade com diferentes tipos de multimédia.

## 25.3.1

### ✨ Novas Funcionalidades

- 🌏 **Nova Língua: Coreano**: Adicionado suporte para a língua coreana, o que torna a aplicação acessível a mais utilizadores.

## 25.3.0

### ✨ Novas Funcionalidades

- 🎵 **Reproduzir Música de Fundo com Vídeos**: Permite que a música de fundo continue a tocar enquanto os vídeos são reproduzidos.
- 🎥 **Transmissão de Câmara para Multimédia em Língua Gestual**: Permite exibir a transmissão da câmara na janela de multimédia, especificamente para utilizadores de língua gestual.
- 📅 **Data e Imagem de Fundo do Memorial Automáticas**: Deteta e define automaticamente a data do Memorial e prepara a imagem de fundo correspondente.
- 📜 **Notas de Lançamento na Aplicação**: Mostra as notas de lançamento diretamente na aplicação, permitindo aos utilizadores rever facilmente as alterações após uma atualização.

## 25.2.1

### ✨ Novas Funcionalidades

- 🔄 **Permitir Tentativas de Restabelecer a Ligação ao OBS**: Introduzida a possibilidade de forçar manualmente o OBS a restabelecer a ligação quando necessário.
- 🗑 **Limpeza Automática das Pastas Antigas de Datas de Exportação**: Remove automaticamente as pastas de datas de exportação desatualizadas, para manter o armazenamento organizado.

## 25.2.0

### ✨ Novas Funcionalidades

- 🌍 **Usar as Definições Regionais do Sistema por Defeito**: Deteta e usa automaticamente as definições regionais do sistema, para uma experiência mais personalizada.
- 🏷 **Suporte para Etiquetas na Multimédia Exportada**: Adiciona etiquetas de metadados aos ficheiros de multimédia exportados, para uma melhor organização.
- 🔄 **Regresso Automático da Versão Beta à Estável**: Permite regressar automaticamente das versões beta às versões estáveis quando necessário.
- 🌐 **Extrair os Índices de Línguas MEPS Mais Recentes**: Obtém os índices de línguas MEPS mais recentes diretamente do site oficial, para garantir um suporte atualizado das línguas.

## 25.1.0

### ✨ Novas Funcionalidades

- 📅 **Abrir Datas Anteriores**: Permite abrir datas anteriores da semana atual, o que é útil quando o dia da reunião passa para mais tarde na semana.
- 🛑 **Banner de Erro para o OBS Studio**: Adiciona um banner de erro quando o OBS Studio não está ligado num dia de reunião, para garantir que os utilizadores são alertados.
- 📚 **Agrupar Multimédia por Publicação**: Agrupa a multimédia da mesma publicação referida, para uma vista geral da multimédia mais limpa e organizada.
- 🎵 **Aviso de Cântico Duplicado**: Mostra um aviso se algum cântico aparecer mais do que uma vez na lista de multimédia das reuniões de fim de semana.
- 🔄 **Planeamento de Horários Futuros**: Permite planear alterações futuras do horário das reuniões, o que é útil para as alterações anuais de horário ou para a visita do superintendente de circuito a uma congregação vizinha.

## 24.11.0

### ✨ Novas Funcionalidades

- 🖥️ **Apresentação de Sites no macOS**: Já é possível apresentar o site no macOS 🚀
- ⌨️ **Atalhos de Teclado para a Reprodução**: Introduzidos atalhos de teclado para parar, pausar e retomar a reprodução de multimédia 🚀
- 🌐 **Endereço Personalizado para Descarregar Multimédia**: Adicionado suporte para definir o endereço web a partir do qual a multimédia deve ser descarregada 🚀
- 🎬 **Seletor Instantâneo de Cenas do OBS**: Adicionado o seletor instantâneo de cenas do OBS Studio e reformulado o funcionamento do seletor de cenas nas definições
- 📖 **Documentação em Mais Línguas**: O site da documentação foi alargado para suportar mais línguas

## 24.10.10

### ✨ Novas Funcionalidades

- ⌨️ **Atalhos de Navegação na Multimédia**: Adicionados atalhos de teclado para passar para o item multimédia seguinte/anterior
- 🖱️ **Menu do Botão Direito nos Itens Multimédia**: Adicionado um menu do botão do lado direito do rato aos itens multimédia, para os ocultar e lhes mudar o nome
- ✂️ **Importação de Listas de Reprodução da JW Library com Cortes**: Os tempos de corte dos vídeos passam a ser respeitados nas listas de reprodução da JW Library importadas

## 24.10.9

### ✨ Novas Funcionalidades

- 🗑️ **Eliminar a Multimédia Adicional de um Dia**: Adicionada uma opção para eliminar todos os ficheiros de multimédia adicionais do dia atualmente selecionado
