# Adicionar e preparar mídia {#add-media}

O M³ encontra sozinho a mídia das reuniões normais. Veja como adicionar o restante e deixar tudo pronto antes que alguém veja.

## Adicionar algo {#add}

Escolha o dia no topo da janela e clique em `app:extra-media`:

- `app:song`: do cancioneiro.
- `app:video`: do site oficial.
- `app:publication-media`: as imagens e os vídeos de uma revista, uma brochura ou um livro.
- `app:study-bible`: as imagens, os vídeos e os mapas de um capítulo da Bíblia.
- `app:audio-bible`: versículos lidos em voz alta.
- `app:pt-media`: a mídia de um discurso público. [Veja abaixo](#public-talk).

Você também pode arrastar arquivos do computador para a lista: imagens, vídeos, áudios, arquivos PDF, arquivos JWPUB e listas de reprodução do JW Library.

## O discurso público {#public-talk}

O M³ não tem como saber qual discurso será feito, então é você quem adiciona a mídia dele:

1. Tenha em mãos o número do esboço do orador e o arquivo S-34 ou S-34mp da congregação.
2. Escolha o dia da reunião do fim de semana, depois `app:extra-media` e depois `app:pt-media`.
3. Na primeira vez, selecione o arquivo. O M³ o guarda para os próximos discursos.
4. Clique no discurso para adicionar a mídia dele.

Se o orador trouxer suas próprias imagens ou vídeos, arraste os arquivos para a lista.

## Uma pasta compartilhada {#shared-folder}

Com uma pasta no Dropbox, OneDrive, iCloud Drive ou Google Drive, você pode preparar a mídia em casa ou receber a de outras pessoas:

1. Nas configurações, em `app:integrations`, ative a opção [`app:enableFolderWatcher`](/settings-guide#enable-folder-watcher) e escolha uma pasta. O melhor é criar uma nova, só para isso.
2. O M³ cria nela uma pasta para cada reunião futura, com a data no nome, como `2026-03-25 Quarta-feira`.
3. Coloque arquivos na pasta de uma reunião, em qualquer computador. Eles são adicionados sozinhos a essa reunião.

Se a data de uma reunião mudar, o M³ move a pasta dela para a nova data, com os arquivos que estão nela.

Configure a pasta para ficar sempre no computador do salão ("disponível off-line"), para que os arquivos estejam lá mesmo sem internet.

Quando a semana termina, o M³ exclui as pastas dessa semana **para todos que as compartilham**. Para manter essas pastas, desative a opção [`app:deletePastWatchedFolders`](/settings-guide#delete-past-watched-folders).

## Organizar a lista {#order}

- **Mover um item**: arraste-o, ou escolha `app:more-options` e depois `app:move-to-section`.
- **Voltar tudo à ordem original**: clique em `app:reset-sort-order`, no topo da janela.
- **Ocultar um item que não será usado**: escolha `app:hide-from-list` no menu dele. Para trazê-lo de volta, escolha `app:extra-media` e depois `app:show-hidden-media`.
- **Remover algo que você adicionou**: escolha `app:delete-media` no menu do item.
- **Lembrar o momento de mostrar**: com a opção [`app:enableMediaItemNotes`](/settings-guide#enable-media-item-notes) ativada, escreva uma nota que só você vê, como as últimas palavras do orador antes do vídeo.
- **Desfazer um erro**: com a opção [`app:enableMediaListUndo`](/settings-guide#enable-media-list-undo) ativada, pressione **Ctrl+Z**.

<AppPicture name="item-menu" />

Em um dia sem reunião, `app:edit-sections` permite dividir a lista como você quiser, por exemplo para um programa especial.

## Reproduzir só uma parte de um vídeo {#trim}

1. Escolha `app:media-prepare` no menu do item, ou clique na duração que aparece na miniatura.
2. Vá até o momento em que o vídeo deve começar e clique em `app:media-prepare-start-here`.
3. Vá até o momento em que ele deve terminar e clique em `app:media-prepare-end-here`.

Ninguém mais vê nem ouve o que você faz ali. As setas do teclado avançam ou voltam um quadro de cada vez, ou um segundo com **Shift**. Você também pode digitar um tempo exato, como `1:05.5`.

Para reproduzir o vídeo inteiro de novo, clique em `app:reset` nessa mesma tela.

## Dar zoom em uma imagem com antecedência {#zoom-in}

Escolha `app:media-prepare` no menu da imagem. Dê zoom com a roda do mouse e arraste a imagem até a parte que interessa. Ela vai aparecer na TV exatamente assim.

<AppPicture name="prepare" />

## Salvar a mídia em uma pasta {#export}

Para ter uma cópia da mídia de cada reunião, por exemplo em um pen drive, ative a opção [`app:enableMediaAutoExport`](/settings-guide#enable-media-auto-export). O M³ mantém a pasta atualizada, com uma subpasta para cada dia.

O M³ também pode transformar ali as imagens em vídeos, para [reproduzir tudo pelo Zoom](/everyone-on-zoom) quando toda a reunião é pelo Zoom.
