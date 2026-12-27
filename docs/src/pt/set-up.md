# Configurar o M³ no seu salão {#set-up}

Leva uns dez minutos. Tenha à mão o nome da sua congregação e, antes de começar, conecte a TV ou o projetor.

## Instalar o M³ {#install}

[Baixe o M³](/download) no computador que mostra a mídia e abra o programa. Se várias pessoas usam esse computador, cada uma com a própria conta, instale o M³ para todos os usuários.

## Responder às perguntas {#first-questions}

Quando é aberto pela primeira vez, o M³ faz algumas perguntas. Você pode mudar qualquer resposta depois, nas [configurações](/settings-guide).

1. **Idioma do M³**: o idioma dos botões e menus. Pode ser diferente do idioma da mídia.
2. **Tipo de perfil**: escolha `app:regular` para uma congregação. `app:other` serve para uma assembleia ou uma escola, em que você mesmo adiciona toda a mídia.
3. **Sua congregação**: clique em `app:congregation-lookup` e digite o nome e a cidade dela. O M³ então preenche o idioma, os dias e os horários das reuniões. Se ela não for encontrada, digite você mesmo esses dados.
4. **Idioma da mídia**: o idioma dos vídeos, cânticos e imagens.
5. **Dias e horários das reuniões**: confira se estão certos, porque é com base neles que o M³ prepara a mídia, os cânticos de fundo e a contagem regressiva.
6. **Vídeos do cancioneiro**: se você baixar todos com antecedência, a mídia de cada semana fica pronta mais cedo. Isso ocupa mais alguns gigabytes no disco.
7. **Pasta compartilhada**: responda que sim se a sua congregação guarda arquivos para as reuniões no Dropbox, OneDrive, iCloud Drive ou Google Drive. [Veja como funciona](/add-media#shared-folder).
8. **Zoom e OBS Studio**: responda que sim para o que o seu salão usa, ou configure isso depois. [De qual deles você precisa?](/zoom-obs)

Depois disso, o M³ baixa a mídia das próximas reuniões.

## Mostrar a mídia na TV {#tv}

1. Nas configurações de tela do computador, escolha **estender** a área de trabalho para a TV ou o projetor, em vez de duplicar.
2. No M³, clique no botão com uma tela, na parte de baixo da janela.
3. Em `app:window-type`, escolha `app:full-screen`. Se houver mais de duas telas, escolha também a que vai mostrar a mídia.

<AppPicture name="media-display" />

A TV agora mostra o texto do ano. É isso que todos veem entre um item e outro.

Se esse botão não aparecer, ative a opção [`app:enableMediaDisplayButton`](/settings-guide#media-display-button).

## Adicionar as datas que o M³ não tem como saber {#dates}

Nas configurações, em `app:congregationMeetings`:

- [`app:coWeek`](/settings-guide#circuit-overseer-week): nessa semana, o M³ passa a reunião do meio de semana para terça-feira e deixa de fora o Estudo bíblico de congregação e os cânticos finais.
- [`app:memorialDate`](/settings-guide#memorial-date): o M³ prepara a imagem que será mostrada durante a Celebração.
- [`app:meetingScheduleChangeDate`](/settings-guide#meeting-schedule-changes): novos dias ou horários das reuniões, a partir dessa data. Se for só por uma semana, ative também `app:meetingScheduleChangeOnce`.

## Testar antes da reunião {#try-it}

1. Abra o dia da próxima reunião. A mídia dela deve estar lá, sem nenhum aviso.
2. Reproduza um vídeo e confira a imagem na TV e o som no salão.
3. Mostre uma imagem e depois pare. O texto do ano deve voltar a aparecer.
4. Se vocês usam o Zoom, confirme com alguém que esteja em casa se ele consegue ver e ouvir o vídeo.

## Mais de uma congregação ou computador {#more}

- **Várias congregações ou grupos**: clique em `app:titles.profileSelection`, no canto inferior esquerdo. Cada um tem o próprio perfil, com suas reuniões e configurações.
- **Outro computador**: nas configurações, em `app:advanced`, escolha `app:export-profile-settings`. No outro computador, escolha `app:import-profile-settings` na primeira pergunta.
- **Configurações que ninguém deve mudar**: em `app:advanced`, [`app:settings-pin-title`](/settings-guide#settings-pin).

## No Mac {#mac}

Para apresentar o site, o M³ precisa de permissão para gravar a tela. Se a TV ficar preta quando você apresentar o site, mesmo que antes de uma atualização funcionasse:

1. Abra os **Ajustes do Sistema** do Mac, depois **Privacidade e Segurança** e depois **Gravação de Tela**.
2. Remova o M³ da lista com o botão de menos e adicione-o de novo com o botão de mais.
3. Abra o M³ de novo.
