# Tatua tatizo {#fix-a-problem}

Tafuta unachoona hapa chini. Wakati wa mkutano, anza na hatua ya kwanza ya kila tatizo: ndiyo ya haraka zaidi.

## Baadhi ya media inakosekana {#media-missing}

1. Bofya kitufe chenye wingu kilicho chini ya dirisha, kisha `app:refresh-all-meeting-media`.
2. Ikiwa una faili hiyo, iburute hadi kwenye orodha, au chagua `app:locate-missing-media` kwenye menyu ya kipengele.
3. Angalia muunganisho wa intaneti wa kompyuta.
4. Kwenye mipangilio, angalia [`app:lang`](/settings-guide#meeting-language) na siku zako za mikutano. Ikiwa mara nyingi media haipatikani katika lugha yako, chagua [`app:langFallback`](/settings-guide#fallback-language).

Huenda media ya wiki za baadaye bado haijachapishwa. M³ huitafuta tena kila inapofunguliwa.

**Ikiwa kipengele ulichotarajia hakipo kwenye orodha**, huenda kimefichwa: chagua `app:extra-media`, kisha `app:show-hidden-media`. Wakati wa ziara ya mwangalizi wa mzunguko, baadhi ya vipengele huachwa kimakusudi. Media ya hotuba ya watu wote [unapaswa kuiongeza mwenyewe](/add-media#public-talk).

## Hakuna kitu kwenye TV, au kinaonekana kitu kisicho sahihi {#tv}

1. Bofya kitufe chenye skrini kilicho chini ya dirisha. Ukiona `app:show-media-display`, bofya hapo.
2. **Media inaonekana kwenye skrini isiyo sahihi**: chagua ile nyingine mahali hapohapo.
3. **Huwezi kuchagua skrini**: kompyuta inaona moja tu. Angalia kebo na kama TV imewashwa, kisha uweke kompyuta **ipanue** eneo-kazi lake. Kwenye Windows, bonyeza **Windows+P**.
4. **TV inaonyesha eneo-kazi la kompyuta**: skrini ya media imefichwa, au iko katika dirisha. Chagua `app:full-screen`.
5. **TV ni nyeusi au inametameta**: chagua hali nyingine chini ya [`app:graphicsMode`](/settings-guide#disable-hardware-acceleration), kisha uanzishe M³ upya.
6. **Ni nyeusi unapowasilisha tovuti tu, kwenye Mac**: [ipe M³ ruhusa yake tena](/set-up#mac).

## Hakuna sauti jumbani {#hall-sound}

1. Angalia kiwango cha sauti cha kompyuta na cha mitambo ya sauti.
2. Kwenye mipangilio ya sauti ya kompyuta, chagua njia ya kutoa sauti inayoenda kwenye mitambo ya sauti. Mara nyingi hubadilika TV inapounganishwa.
3. Anzisha M³ upya baada ya kubadilisha njia ya kutoa sauti.

## Walio kwenye Zoom hawaoni media {#zoom-picture}

- **Ukitumia Kidhibiti cha Mikutano cha Zoom**: bofya kitufe chake kilicho chini ya dirisha, kisha `app:zoom-check-test-again`. M³ hukuambia tatizo ni nini.
- **Ukitumia njia ya mkato ya kushiriki**: simamisha kushiriki katika Zoom, simamisha media katika M³, kisha uicheze tena. Njia ya mkato lazima iwe ileile katika zote mbili, na **Global shortcut** lazima iwe imewashwa katika Zoom. Kwenye Mac, [macOS pia lazima iruhusu M³ kubonyeza vitufe](/zoom-obs#zoom-shortcut).
- **Ukitumia OBS Studio**: hakikisha kwamba kamera ya Zoom ni **OBS Virtual Camera**, na kwamba imeanzishwa katika OBS Studio.

## Walio kwenye Zoom hawasikii media {#zoom-sound}

1. Ikiwa Zoom ndiyo inayoshiriki media, simamisha kushiriki, anza tena na uwashe **Share sound**.
2. Ikiwa OBS Studio ndiyo inayoonyesha media, sauti lazima itoke kwenye maikrofoni ya Zoom. [Hii hapa sababu, na la kufanya](/zoom-obs#sound).
3. Ikiwa wanaisikia vibaya au ikikatika-katika, chagua **Original sound for musicians** kwenye mipangilio ya Zoom, chini ya **Audio**.

## M³ haiwezi kuunganisha na OBS Studio {#obs}

1. Fungua OBS Studio. M³ isipounganisha ndani ya sekunde chache, bofya kitufe cha OBS Studio kilicho chini ya dirisha la M³: itajaribu tena.
2. Katika OBS Studio, fungua **Tools**, kisha **WebSocket Server Settings**. Seva lazima iwe imewashwa.
3. Linganisha bandari na nenosiri lake na yale yaliyo [kwenye mipangilio ya M³](/settings-guide#settings-guide-obs-integration).
4. Ikiwa scene hazibadiliki, zichague tena kwenye mipangilio ya M³. Huenda zimepewa majina mapya au zimefutwa.

## Video au faili ya sauti haichezi {#wont-play}

Baadhi ya faili kutoka kwenye simu ziko katika muundo ambao si kila kompyuta inaweza kucheza. Chagua `app:convert-media-to-play` kwenye menyu ya kipengele.

Ikiwa faili iko kwenye folda ya wingu, huenda bado haijafika kwenye kompyuta. Kwenye OneDrive, Dropbox, iCloud Drive au Google Drive, iweke ipatikane nje ya mtandao.

## M³ haifunguki baada ya sasisho {#update}

Huenda sasisho liliishia katikati, kwa mfano kwa sababu kompyuta ilizimwa. Mipangilio yako bado ipo.

1. [Pakua M³](/download) tena.
2. Endesha kisakinishi. Hurekebisha M³ na kutunza mipangilio yako.

**Usiondoe M³ kwanza**: kufanya hivyo hufuta mipangilio yake.

Ikiwa kompyuta haiwezi kuwa mtandaoni, kwa kawaida kisakinishi bado kipo ndani yake. Kwenye Windows, bonyeza **Windows+R**, weka `%LOCALAPPDATA%\meeting-media-manager-updater\pending`, kisha uendeshe kisakinishi kilicho kwenye folda itakayofunguka.

## Programu ya kuzuia virusi inaizuia M³ {#antivirus}

Wakati mwingine programu ya kuzuia virusi huondoa faili ambazo M³ inahitaji ili kudhibiti Zoom, au huzuia sasisho lake. Iruhusu M³ katika programu ya kuzuia virusi, kisha uisakinishe tena juu ya toleo ulilo nalo.

## M³ ni ya polepole {#slow}

1. Funga programu usizohitaji, hasa kivinjari.
2. Acha upakuaji umalizike kabla ya mkutano: fungua M³ mapema zaidi.
3. Chagua [`app:maxRes`](/settings-guide#maximum-resolution) ya chini zaidi.
4. Hakikisha kwamba diski haijajaa. Kwenye mipangilio, `app:remove-unused-cache` hupunguza nafasi iliyotumika.
5. Zima [`app:enableMediaPreview`](/settings-guide#enable-media-preview).

## Umesahau PIN ya mipangilio {#pin}

Ni mtu anayeruhusiwa kubadilisha mipangilio ya M³ tu anayepaswa kufanya hivi.

1. Weka PIN isiyo sahihi mara tatu, kisha uchague `app:settings-pin-forgot`. M³ huonyesha folda ya kompyuta hii. Acha dirisha hilo likiwa wazi.
2. Nenda kwenye folda hiyo na ufungue faili ya `M3 settings PIN reset code.txt`.
3. Andika msimbo wake katika M³.

M³ huondoa PIN na kufuta faili hiyo. Unaweza kuweka PIN mpya chini ya `app:advanced`.

## Tatizo lingine {#report}

1. Bofya nembo ya M³ juu kushoto, kisha `app:debug-package`. Huwaambia wasanidi kile ambacho M³ ilikuwa ikifanya, bila chochote kinachokutambulisha wewe au kutaniko lako. Unaweza kukiangalia kabla ya kukituma. Kisha M³ hukupa msimbo mfupi.
2. Bofya `app:debug-package-report-on-github`. Eleza kilichotokea na ulichotarajia.

Unaweza pia [kusoma yale ambayo wengine wameuliza](https://github.com/sircharlo/meeting-media-manager/discussions).
