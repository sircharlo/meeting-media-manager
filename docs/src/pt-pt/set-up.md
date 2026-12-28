# Configurar o M³ no seu salão {#set-up}

Demora cerca de dez minutos. Tenha à mão o nome da sua congregação e, antes de começar, ligue a televisão ou o projetor.

## Instalar o M³ {#install}

[Descarregue o M³](/download) no computador que mostra a multimédia e abra-o. Se várias pessoas utilizarem esse computador, cada uma com a sua conta, instale o M³ para todos os utilizadores.

## Responder às perguntas {#first-questions}

Da primeira vez que é aberto, o M³ faz algumas perguntas. Pode alterar todas as respostas mais tarde, nas [definições](/settings-guide).

1. **Língua do M³**: a língua dos botões e dos menus. Pode ser diferente da língua da multimédia.
2. **Tipo de perfil**: escolha `app:regular` para uma congregação. `app:other` destina-se a uma assembleia ou a uma escola, em que toda a multimédia é adicionada por si.
3. **A sua congregação**: clique em `app:congregation-lookup` e escreva o nome e a cidade. O M³ preenche então a língua, os dias e as horas das reuniões. Se a congregação não for encontrada, introduza esses dados manualmente.
4. **Língua da multimédia**: a língua dos vídeos, dos cânticos e das imagens.
5. **Dias e horas das reuniões**: confirme se estão certos, pois é a partir deles que o M³ prepara a multimédia, a música e a contagem decrescente.
6. **Vídeos do cancioneiro**: se os descarregar todos com antecedência, a multimédia de cada semana fica pronta mais cedo. São precisos mais alguns gigabytes no disco.
7. **Pasta partilhada**: responda que sim se a sua congregação guarda ficheiros para as reuniões na Dropbox, no OneDrive, no iCloud Drive ou no Google Drive. [Veja como funciona](/add-media#shared-folder).
8. **Zoom e OBS Studio**: responda que sim ao que o seu salão utiliza, ou configure-o mais tarde. [De qual precisa?](/zoom-obs)

Depois, o M³ descarrega a multimédia das próximas reuniões.

## Mostrar a multimédia na televisão {#tv}

1. Nas definições de ecrã do computador, escolha **expandir** o ambiente de trabalho para a televisão ou o projetor, em vez de o duplicar.
2. No M³, clique no botão com um ecrã, na parte inferior da janela.
3. Em `app:window-type`, escolha `app:full-screen`. Se houver mais de dois ecrãs, escolha também o que se destina à multimédia.

<AppPicture name="media-display" />

A televisão mostra agora o texto do ano. É isso que todos veem entre um item e outro.

Se esse botão não existir, ative a opção [`app:enableMediaDisplayButton`](/settings-guide#media-display-button).

## Adicionar as datas que o M³ não pode saber {#dates}

Nas definições, em `app:congregationMeetings`:

- [`app:coWeek`](/settings-guide#circuit-overseer-week): nessa semana, o M³ passa a reunião de semana para terça-feira e deixa de fora o Estudo bíblico de congregação e os cânticos finais.
- [`app:memorialDate`](/settings-guide#memorial-date): o M³ prepara a imagem a mostrar durante o Memorial.
- [`app:meetingScheduleChangeDate`](/settings-guide#meeting-schedule-changes): novos dias ou horas das reuniões, a partir dessa data. Se for só por uma semana, ative também `app:meetingScheduleChangeOnce`.

## Experimentar antes da reunião {#try-it}

1. Abra o dia da próxima reunião. A multimédia dessa reunião deve lá estar, sem avisos.
2. Reproduza um vídeo e verifique a imagem na televisão e o som no salão.
3. Mostre uma imagem e depois pare-a. O texto do ano deve voltar a aparecer.
4. Se utilizam o Zoom, confirme com alguém que esteja em casa se consegue ver e ouvir o vídeo.

## Mais do que uma congregação ou um computador {#more}

- **Várias congregações ou grupos**: clique em `app:titles.profileSelection`, no canto inferior esquerdo. Cada um tem o seu próprio perfil, com as suas reuniões e definições.
- **Outro computador**: nas definições, em `app:advanced`, escolha `app:export-profile-settings`. No outro computador, escolha `app:import-profile-settings` na primeira pergunta.
- **Definições que não devem ser alteradas**: em `app:advanced`, [`app:settings-pin-title`](/settings-guide#settings-pin).

## Num Mac {#mac}

Para apresentar o site, o M³ precisa de permissão para gravar o ecrã. Se a televisão ficar preta enquanto apresenta o site, mesmo que antes de uma atualização funcionasse:

1. Abra as **Definições do Sistema** do Mac, depois **Privacidade e segurança** e, a seguir, **Gravação de ecrã**.
2. Remova o M³ da lista com o botão de menos e volte a adicioná-lo com o botão de mais.
3. Volte a abrir o M³.
