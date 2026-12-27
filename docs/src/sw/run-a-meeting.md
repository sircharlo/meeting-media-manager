# Endesha mkutano {#run-a-meeting}

Mambo ya kufanya kabla, wakati na baada ya mkutano, kwa utaratibu utakaoyahitaji.

## Kabla ya mkutano {#before}

Fungua M³ mapema vya kutosha ili urekebishe kinachoweza kukosekana, kwa mfano nusu saa kabla. Hufunguka kwenye siku ya mkutano.

1. **Angalia orodha.** Kila kipengele huonyesha picha yake na kitufe chake cha kucheza. Ikiwa M³ inasema kwamba kuna kitu kinachokosekana, [hivi ndivyo unavyopaswa kufanya](/fix-a-problem#media-missing).
2. **Angalia TV.** Inapaswa kuonyesha andiko la mwaka.
3. **Acha muziki ucheze.** Muziki wa chinichini huanza wenyewe kabla ya mkutano na huacha muda mfupi tu kabla haujaanza. Kitufe chake kilicho chini ya dirisha huonyesha muda uliobaki.
4. **Pitia orodha ya ukaguzi.** M³ huonyesha paneli yenye mambo yaliyobaki kufanywa kabla ya mkutano. Unaweza [kubadilisha kazi zake](/settings-guide#before-after-meeting-quick-actions) ili zifae jumba lako.

## Onyesha kitu {#show}

Bofya kitufe cha kucheza cha kipengele. Huonekana kwenye TV mara moja.

<AppPicture name="main-window" />

- **Video au wimbo** unapoisha, andiko la mwaka hurudi. Ili kumaliza mapema, bofya kitufe cha kusimamisha.
- **Picha** hubaki hadi uisimamishe, au hadi uonyeshe kipengele kinachofuata.
- **Ili kukuza picha**, tumia vitufe vilivyo kwenye kijipicha chake, au shikilia **Ctrl** na uzungushe gurudumu la kipanya. Kisha buruta kijipicha ili kusogeza picha.

Ili kwenda kutoka kipengele kimoja hadi kingine, kucheza, kusitisha na kusimamisha kwa kutumia kibodi, washa [`app:enableKeyboardShortcuts`](/settings-guide#enable-keyboard-shortcuts) na uchague vitufe. Hufanya kazi hata programu nyingine ikiwa mbele.

## Ficha skrini ya media {#hide}

Ili kuonyesha kilicho nyuma ya M³ kwenye TV, kama vile dirisha la Zoom, bofya kitufe chenye skrini kilicho chini ya dirisha, kisha `app:hide-media-display`. Kitufe hichohicho hurudisha andiko la mwaka.

Kwa sehemu inayotolewa na mtu aliye kwenye Zoom, [M³ inaweza kufanya mengi zaidi](/zoom-obs#remote-part).

## Wasilisha tovuti {#website}

1. Upande wa kushoto, bofya `app:titles.presentWebsite`.
2. Bofya `app:open-website`. Tovuti hufunguka kwenye dirisha lake yenyewe, ambalo ni wewe tu unayeliona.
3. Nenda kwenye ukurasa unaohitaji.
4. Bofya `app:start-mirroring`. Sasa TV inaonyesha dirisha hilo, pamoja na kielekezi kikubwa ambacho ni rahisi kufuata.
5. Ukimaliza, bofya `app:stop-mirroring`.

Ni tovuti rasmi ya Mashahidi wa Yehova tu inayoweza kuwasilishwa.

## Baada ya mkutano {#after}

Baada ya sala ya kumalizia, anzisha muziki tena kwa kitufe ambacho M³ huonyesha, au kwa kitufe cha muziki kilicho chini ya dirisha. Orodha ya pili ya ukaguzi hukusaidia kuliacha jumba likiwa katika hali inayofaa.

## Rekodi mkutano {#record}

M³ hairekodi yenyewe, lakini inaweza kuanzisha na kusimamisha programu inayorekodi:

- **OBS Studio**: washa [`app:obsEnableRecordingControls`](/settings-guide#obs-enable-recording-controls).
- **Programu nyingine**: washa [`app:recordingEnable`](/settings-guide#enable-external-recording-app-integration), kisha uweke njia za mkato zinazoianzisha na kuisimamisha.
