# Resolver um problema {#fix-a-problem}

Procure abaixo o que está acontecendo. Durante uma reunião, comece pelo primeiro passo de cada lista: é o mais rápido.

## Está faltando mídia {#media-missing}

1. Clique no botão com uma nuvem, na parte de baixo da janela, e depois em `app:refresh-all-meeting-media`.
2. Se você tem o arquivo, arraste-o para a lista ou escolha `app:locate-missing-media` no menu do item.
3. Verifique a conexão do computador com a internet.
4. Nas configurações, confira o [`app:lang`](/settings-guide#meeting-language) e os dias das reuniões. Se muitas vezes a mídia não está disponível no seu idioma, escolha um [`app:langFallback`](/settings-guide#fallback-language).

A mídia das próximas semanas talvez ainda não tenha sido publicada. O M³ procura de novo toda vez que é aberto.

**Se um item que você esperava não está na lista**, ele pode estar oculto: escolha `app:extra-media` e depois `app:show-hidden-media`. Durante a visita do superintendente de circuito, alguns itens são deixados de fora de propósito. A mídia do discurso público [é você quem adiciona](/add-media#public-talk).

## A TV não mostra nada ou mostra a coisa errada {#tv}

1. Clique no botão com uma tela, na parte de baixo da janela. Se aparecer `app:show-media-display`, clique ali.
2. **A mídia aparece na tela errada**: escolha a outra tela nesse mesmo lugar.
3. **Não dá para escolher uma tela**: o computador está vendo só uma. Verifique o cabo e se a TV está ligada, e configure o computador para **estender** a área de trabalho. No Windows, pressione **Windows+P**.
4. **A TV mostra a área de trabalho do computador**: a janela de mídia está oculta ou não está em tela cheia. Escolha `app:full-screen`.
5. **A TV fica preta ou piscando**: escolha outro modo em [`app:graphicsMode`](/settings-guide#disable-hardware-acceleration) e reinicie o M³.
6. **Ela só fica preta quando você apresenta o site, em um Mac**: [dê a permissão ao M³ de novo](/set-up#mac).

## Sem som no salão {#hall-sound}

1. Verifique o volume do computador e da mesa de som.
2. Nas configurações de som do computador, escolha a saída que vai para a mesa de som. Conectar uma TV muitas vezes muda essa saída.
3. Reinicie o M³ depois de mudar a saída.

## Quem está no Zoom não vê a mídia {#zoom-picture}

- **Com o Gerenciador de Reuniões do Zoom**: clique no botão dele, na parte de baixo da janela, e depois em `app:zoom-check-test-again`. O M³ diz o que está errado.
- **Com o atalho de compartilhamento**: pare o compartilhamento no Zoom, pare a mídia no M³ e reproduza de novo. O atalho precisa ser o mesmo nos dois, e a opção **Atalho global** precisa estar ativada no Zoom. No Mac, [o macOS também precisa permitir que o M³ pressione teclas](/zoom-obs#zoom-shortcut).
- **Com o OBS Studio**: verifique se a câmera do Zoom é a **OBS Virtual Camera** e se ela foi iniciada no OBS Studio.

## Quem está no Zoom não ouve a mídia {#zoom-sound}

1. Se é o Zoom que compartilha a mídia, pare o compartilhamento, inicie-o de novo e ative **Compartilhar som**.
2. Se é o OBS Studio que mostra a mídia, o som precisa vir do microfone do Zoom. [Veja por que isso acontece e o que fazer](/zoom-obs#sound).
3. Se o som chegar ruim ou cortado, escolha **Som original para músicos** nas configurações do Zoom, em **Áudio**.

## O M³ não consegue se conectar ao OBS Studio {#obs}

1. Abra o OBS Studio. Se o M³ não se conectar em alguns segundos, clique no botão do OBS Studio, na parte de baixo da janela do M³: ele tenta de novo.
2. No OBS Studio, abra **Ferramentas** e depois **Configurações do Servidor de WebSocket**. O servidor precisa estar ativado.
3. Compare a porta e a senha dele com as que estão [nas configurações do M³](/settings-guide#settings-guide-obs-integration).
4. Se as cenas não mudam, escolha-as de novo nas configurações do M³. Talvez tenham sido renomeadas ou excluídas.

## Um vídeo ou áudio não é reproduzido {#wont-play}

Alguns arquivos de celular têm um formato que nem todo computador consegue reproduzir. Escolha `app:convert-media-to-play` no menu do item.

Se o arquivo está em uma pasta na nuvem, talvez ainda não esteja no computador. No OneDrive, Dropbox, iCloud Drive ou Google Drive, deixe-o disponível off-line.

## O M³ não abre depois de uma atualização {#update}

Provavelmente a atualização parou na metade, por exemplo porque o computador foi desligado. Suas configurações ainda estão lá.

1. [Baixe o M³](/download) de novo.
2. Execute o instalador. Isso conserta o M³ e mantém as suas configurações.

**Não desinstale o M³ antes**: isso apaga as configurações.

Se o computador está sem internet, o instalador geralmente ainda está nele. No Windows, pressione **Windows+R**, digite `%LOCALAPPDATA%\meeting-media-manager-updater\pending` e execute o instalador que está na pasta que se abre.

## Um antivírus bloqueia o M³ {#antivirus}

Às vezes, um antivírus remove os arquivos de que o M³ precisa para controlar o Zoom ou impede a atualização dele. Permita o M³ no antivírus e instale-o de novo por cima da versão que você tem.

## O M³ está lento {#slow}

1. Feche os programas de que você não precisa, principalmente o navegador.
2. Deixe os downloads terminarem antes da reunião: abra o M³ mais cedo.
3. Escolha um valor menor em [`app:maxRes`](/settings-guide#maximum-resolution).
4. Verifique se o disco não está cheio. Nas configurações, `app:remove-unused-cache` libera um pouco de espaço.
5. Desative a opção [`app:enableMediaPreview`](/settings-guide#enable-media-preview).

## Você esqueceu o PIN das configurações {#pin}

Só faça isso se você tem autorização para mudar as configurações do M³.

1. Digite um PIN errado três vezes e escolha `app:settings-pin-forgot`. O M³ mostra uma pasta deste computador. Deixe essa janela aberta.
2. Vá até essa pasta e abra o arquivo `M3 settings PIN reset code.txt`.
3. Digite no M³ o código que está nele.

O M³ remove o PIN e exclui o arquivo. Você pode definir um novo PIN em `app:advanced`.

## Outro problema {#report}

1. Clique no logotipo do M³, no canto superior esquerdo, e depois em `app:debug-package`. Isso mostra aos desenvolvedores o que o M³ estava fazendo, sem nada que identifique você ou a sua congregação. Você pode ver o conteúdo antes de enviar. Depois disso, o M³ fornece um código curto.
2. Clique em `app:debug-package-report-on-github`. Descreva o que aconteceu e o que você esperava.

Você também pode [ler o que outras pessoas já perguntaram](https://github.com/sircharlo/meeting-media-manager/discussions).
