# Adicionar e preparar multimédia {#add-media}

O M³ encontra sozinho a multimédia das reuniões habituais. Veja como adicionar o resto e deixar tudo pronto antes de alguém o ver.

## Adicionar algo {#add}

Escolha o dia no topo da janela e clique em `app:extra-media`:

- `app:song`: do cancioneiro.
- `app:video`: do site oficial.
- `app:publication-media`: as imagens e os vídeos de uma revista, de uma brochura ou de um livro.
- `app:study-bible`: as imagens, os vídeos e os mapas de um capítulo da Bíblia.
- `app:audio-bible`: versículos lidos em voz alta.
- `app:pt-media`: a multimédia de um discurso público. [Veja abaixo](#public-talk).

Também pode arrastar ficheiros do computador para a lista: imagens, vídeos, ficheiros de áudio, ficheiros PDF, ficheiros JWPUB e listas de reprodução da JW Library.

## O discurso público {#public-talk}

O M³ não pode saber que discurso vai ser proferido, por isso a multimédia tem de ser adicionada por si:

1. Obtenha o número do esboço do orador e o ficheiro S-34 ou S-34mp da congregação.
2. Escolha o dia da reunião de fim de semana, depois `app:extra-media` e, a seguir, `app:pt-media`.
3. Da primeira vez, selecione o ficheiro. O M³ guarda-o para os próximos discursos.
4. Clique no discurso para adicionar a respetiva multimédia.

Se o orador trouxer as suas próprias imagens ou vídeos, arraste os ficheiros para a lista.

## Uma pasta partilhada {#shared-folder}

Com uma pasta na Dropbox, no OneDrive, no iCloud Drive ou no Google Drive, pode preparar a multimédia em casa ou receber a que outros lhe enviam:

1. Nas definições, em `app:integrations`, ative a opção [`app:enableFolderWatcher`](/settings-guide#enable-folder-watcher) e escolha uma pasta. O ideal é uma pasta nova, usada só para isto.
2. O M³ cria nela uma pasta para cada reunião futura, com a data no nome, como `2026-03-25 Quarta`.
3. Coloque ficheiros na pasta de uma reunião, a partir de qualquer computador. São adicionados automaticamente a essa reunião.

Se a data de uma reunião mudar, o M³ move a pasta dessa reunião para a nova data, com os ficheiros que contém.

Defina a pasta para ficar sempre no computador do salão ("disponível offline"), para que os ficheiros lá estejam mesmo sem Internet.

Quando uma semana termina, o M³ elimina as pastas dessa semana **para todos os que as partilham**. Para as manter, desative a opção [`app:deletePastWatchedFolders`](/settings-guide#delete-past-watched-folders).

## Organizar a lista {#order}

- **Mover um item**: arraste-o, ou escolha `app:more-options` e depois `app:move-to-section`.
- **Voltar a pôr tudo por ordem**: clique em `app:reset-sort-order`, no topo da janela.
- **Ocultar um item que não vai usar**: escolha `app:hide-from-list` no menu do item. Para o recuperar, escolha `app:extra-media` e depois `app:show-hidden-media`.
- **Remover algo que adicionou**: escolha `app:delete-media` no menu do item.
- **Lembrar-se de quando o mostrar**: com a opção [`app:enableMediaItemNotes`](/settings-guide#enable-media-item-notes) ativada, escreva uma nota que mais ninguém vê, como as últimas palavras do orador antes do vídeo.
- **Anular um erro**: com a opção [`app:enableMediaListUndo`](/settings-guide#enable-media-list-undo) ativada, prima **Ctrl+Z**.

<AppPicture name="item-menu" />

Num dia sem reunião, `app:edit-sections` permite dividir a lista como quiser, por exemplo para um programa especial.

## Reproduzir só uma parte de um vídeo {#trim}

1. Escolha `app:media-prepare` no menu do item, ou clique na duração indicada na miniatura.
2. Vá até ao momento em que o vídeo deve começar e clique em `app:media-prepare-start-here`.
3. Vá até ao momento em que deve terminar e clique em `app:media-prepare-end-here`.

Mais ninguém vê nem ouve o que ali fizer. As teclas de seta avançam ou recuam um fotograma de cada vez, ou um segundo com **Shift**. Também pode introduzir um tempo exato, como `1:05.5`.

Para voltar a reproduzir o vídeo completo, clique em `app:reset` na mesma vista.

## Aproximar uma imagem com antecedência {#zoom-in}

Escolha `app:media-prepare` no menu da imagem. Aproxime com a roda do rato e arraste a imagem para o que interessa. Vai aparecer na televisão exatamente assim.

<AppPicture name="prepare" />

## Guardar a multimédia numa pasta {#export}

Para ter uma cópia da multimédia de cada reunião, por exemplo numa pen USB, ative a opção [`app:enableMediaAutoExport`](/settings-guide#enable-media-auto-export). O M³ mantém a pasta atualizada, com uma subpasta por dia.

O M³ também pode transformar aí as imagens em vídeos, para [reproduzir tudo a partir do Zoom](/everyone-on-zoom) quando toda a reunião é no Zoom.
