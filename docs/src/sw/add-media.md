# Ongeza na utayarishe media {#add-media}

M³ hupata media ya mikutano ya kawaida yenyewe. Hivi ndivyo unavyoweza kuongeza media nyingine, na kuitayarisha kabla mtu yeyote hajaiona.

## Ongeza kitu {#add}

Chagua siku juu ya dirisha, kisha bofya `app:extra-media`:

- `app:song`: kutoka kitabu cha nyimbo.
- `app:video`: kutoka tovuti rasmi.
- `app:publication-media`: picha na video za gazeti, broshua au kitabu.
- `app:study-bible`: picha, video na ramani za sura ya Biblia.
- `app:audio-bible`: mistari inayosomwa kwa sauti.
- `app:pt-media`: media ya hotuba ya watu wote. [Ona hapa chini](#public-talk).

Unaweza pia kuburuta faili kutoka kwenye kompyuta yako hadi kwenye orodha: picha, video, faili za sauti, faili za PDF, faili za JWPUB na orodha za kucheza za JW Library.

## Hotuba ya watu wote {#public-talk}

M³ haiwezi kujua ni hotuba gani itakayotolewa, kwa hiyo ni juu yako kuongeza media yake:

1. Pata nambari ya muhtasari wa mzungumzaji na faili ya S-34 au S-34mp ya kutaniko.
2. Chagua siku ya Mkutano wa Watu Wote, kisha `app:extra-media`, kisha `app:pt-media`.
3. Mara ya kwanza, chagua faili hiyo. M³ huihifadhi kwa ajili ya hotuba zinazofuata.
4. Bofya hotuba ili kuongeza media yake.

Mzungumzaji akileta picha au video zake mwenyewe, buruta faili hizo hadi kwenye orodha.

## Folda inayoshirikiwa {#shared-folder}

Folda iliyo kwenye Dropbox, OneDrive, iCloud Drive au Google Drive hukuwezesha kutayarisha media nyumbani, au huwawezesha wengine wakutumie yao:

1. Kwenye mipangilio, chini ya `app:integrations`, washa [`app:enableFolderWatcher`](/settings-guide#enable-folder-watcher) na uchague folda. Ni bora kutumia folda mpya, ya kazi hii tu.
2. Ndani yake, M³ huunda folda kwa ajili ya kila mkutano unaokuja, yenye jina la tarehe yake, kama vile `2026-03-25 Jumatano`.
3. Weka faili kwenye folda ya mkutano, kutoka kompyuta yoyote. Zinaongezwa kwenye mkutano huo zenyewe.

Tarehe ya mkutano ikibadilika, M³ huhamisha folda yake kwenye tarehe mpya, pamoja na faili zilizomo.

Weka folda hiyo ibaki kwenye kompyuta ya jumba, “available offline”, ili faili zake ziwepo hata kama hakuna intaneti.

Wiki inapoisha, M³ hufuta folda za wiki hiyo **kwa kila mtu anayezishiriki**. Ili zibaki, zima [`app:deletePastWatchedFolders`](/settings-guide#delete-past-watched-folders).

## Panga orodha {#order}

- **Sogeza kipengele**: kiburute, au chagua `app:more-options`, kisha `app:move-to-section`.
- **Rudisha mpangilio wa mwanzo**: bofya `app:reset-sort-order` juu ya dirisha.
- **Ficha kipengele ambacho hutatumia**: chagua `app:hide-from-list` kwenye menyu yake. Ili kukirudisha, chagua `app:extra-media`, kisha `app:show-hidden-media`.
- **Ondoa kitu ulichoongeza**: chagua `app:delete-media` kwenye menyu yake.
- **Kumbuka wakati wa kukionyesha**: [`app:enableMediaItemNotes`](/settings-guide#enable-media-item-notes) ikiwa imewashwa, andika dokezo ambalo ni wewe tu unayeliona, kama vile maneno ya mwisho ya mzungumzaji kabla ya video.
- **Tendua kosa**: [`app:enableMediaListUndo`](/settings-guide#enable-media-list-undo) ikiwa imewashwa, bonyeza **Ctrl+Z**.

<AppPicture name="item-menu" />

Katika siku isiyo na mkutano, `app:edit-sections` hukuwezesha kugawanya orodha upendavyo, kwa mfano kwa ajili ya programu ya pekee.

## Cheza sehemu tu ya video {#trim}

1. Chagua `app:media-prepare` kwenye menyu ya kipengele, au bofya muda ulio kwenye kijipicha chake.
2. Nenda mahali inapopaswa kuanza na ubofye `app:media-prepare-start-here`.
3. Nenda mahali inapopaswa kuishia na ubofye `app:media-prepare-end-here`.

Hakuna mtu mwingine anayeona wala kusikia unachofanya hapo. Vitufe vya mishale husogeza fremu moja kwa wakati mmoja, au sekunde moja pamoja na **Shift**. Unaweza pia kuandika wakati hususa, kama vile `1:05.5`.

Ili kucheza tena video nzima, bofya `app:reset` hapohapo.

## Kuza picha mapema {#zoom-in}

Chagua `app:media-prepare` kwenye menyu ya picha. Kuza kwa gurudumu la kipanya, kisha buruta picha hadi kwenye jambo la muhimu. Itaonekana hivyohivyo kwenye TV.

<AppPicture name="prepare" />

## Hifadhi media kwenye folda {#export}

Ili uwe na nakala ya media ya kila mkutano, kwa mfano kwenye USB, washa [`app:enableMediaAutoExport`](/settings-guide#enable-media-auto-export). M³ husasisha folda hiyo kila wakati, ikiwa na folda moja kwa kila siku.

M³ inaweza pia kubadilisha picha ziwe video humo, ili [ucheze kila kitu kutoka Zoom](/everyone-on-zoom) mkutano wote unapokuwa kwenye Zoom.
