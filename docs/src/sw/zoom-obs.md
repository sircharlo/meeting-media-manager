# Zoom na OBS Studio {#zoom-obs}

M³ inaweza kuwaonyesha media wale wanaohudhuria kupitia Zoom wakati uleule inapoonyeshwa kwenye TV. Jinsi ya kufanya hivyo inategemea kile ambacho jumba lako hutumia.

## Unahitaji ipi? {#which}

- **Zoom peke yake, kwenye Windows**: tumia [Kidhibiti cha Mikutano cha Zoom](#zoom-manager). Hushiriki picha na sauti, na hushughulikia Zoom kabla, wakati na baada ya mkutano.
- **Zoom peke yake, kwenye Mac**: tumia [Kidhibiti cha Mikutano cha Zoom](#zoom-manager) kushiriki media na kushughulikia Zoom kabla, wakati na baada ya mkutano, au [njia ya mkato ya kushiriki](#zoom-shortcut).
- **Zoom peke yake, kwenye Linux**: tumia [njia ya mkato ya kushiriki](#zoom-shortcut).
- **OBS Studio hutuma video ya jumba kwenye Zoom**: [unganisha M³ na OBS Studio](#obs). Hukubadilishia scene, lakini haipitishi sauti.
- **OBS Studio, lakini video zinakwama-kwama au hazina sauti kwenye Zoom**: tumia zote mbili. [OBS Studio huonyesha picha na Zoom hushiriki video](#both).

Ikiwa hakuna mtu kwenye Jumba la Ufalme, huenda usihitaji lolote kati ya haya: ona [Wakati kila mtu yuko kwenye Zoom](/everyone-on-zoom).

## Kidhibiti cha Mikutano cha Zoom {#zoom-manager}

Kwenye Windows na macOS, M³ inaweza kukubonyezea vitufe vya Zoom: kufungua mkutano, kuwasha maikrofoni na kamera, kunyamazisha kila mtu mkutano unapoanza, kuwaruhusu waondoe ukimya baadaye, kushiriki media, na kukujulisha kuhusu mikono iliyoinuliwa. Kupanga madirisha kunawezekana kwenye Windows tu. Mara ya kwanza Zoom inaposhiriki sauti kwenye Mac, inaweza kuomba nenosiri la msimamizi wa Mac hiyo, ili kusakinisha kifaa chake cha sauti. Ni kipya na bado kiko katika beta.

1. Fungua mkutano wa kutaniko lako katika Zoom, ukiwa mwenyeji wake.
2. Kwenye mipangilio, chini ya `app:integrations`, washa [`app:zoomMeetingManagerEnable`](/settings-guide#zoom-meeting-manager-enable).
3. Fuata maagizo ya msaidizi. Hujaribu kila kitu pamoja nawe, kisha huuliza M³ inapaswa kufanya nini.

Kabla ya kila mkutano, M³ inaweza kuhakikisha kwamba kila kitu bado kinafanya kazi. Ikiwa kitu fulani hakifanyi kazi, hukuambia ni nini, na kukuachia Zoom uiendeshe mwenyewe. M³ inapobonyeza vitufe vya Zoom, usiguse kipanya: inachukua sekunde chache tu.

Zoom ikisasishwa au lugha yake ikibadilishwa, huenda M³ ikakuomba umpitie msaidizi tena.

## Kushiriki kwa njia ya mkato {#zoom-shortcut}

Kwenye mfumo wowote, M³ inaweza kubonyeza njia ya mkato ya Zoom ili kuanza na kuacha kushiriki:

1. Kwenye mipangilio ya Zoom, chini ya **Keyboard shortcuts**, tafuta ile inayoanzisha na kusimamisha kushiriki skrini. Iwashie **Global shortcut**.
2. Kwenye mipangilio ya M³, chini ya `app:integrations`, washa [`app:zoomEnable`](/settings-guide#enable-zoom) na uweke njia hiyohiyo ya mkato.
3. Cheza video. Mara ya kwanza, Zoom huuliza ushiriki nini: chagua skrini au dirisha linaloonyesha media, na uwashe **Share sound**.

Kwenye Mac, macOS pia lazima iruhusu M³ kubonyeza vitufe katika programu nyingine. Ikiwa hakuna kinachotokea katika Zoom, fungua **System Settings**, kisha **Privacy & Security**:

- **macOS 27.3 na matoleo mapya zaidi**: fungua **System & App Protection Override**, bofya **+**, ongeza Meeting Media Manager, bofya **Choose Apps** na uchague Zoom.
- **macOS 27.0 hadi 27.2**: fungua **Device Control and Data Access** na uwashe Meeting Media Manager.
- **macOS 26 na matoleo ya zamani zaidi**: fungua **Accessibility** na uwashe Meeting Media Manager.

Kisha funga M³ na uifungue tena.

Wakati wa mkutano, acha M³ isimamishe kushiriki. Ukisimamisha mwenyewe katika Zoom, M³ haijui, na kipengele kinachofuata kitafanya kinyume cha unachotarajia.

## OBS Studio {#obs}

1. Katika OBS Studio, fungua **Tools**, kisha **WebSocket Server Settings**. Washa seva na unakili bandari na nenosiri lake. Hakuna cha kusakinisha: ni sehemu ya OBS Studio tangu toleo la 28.
2. Katika OBS Studio, uwe na angalau scene mbili: moja inayoonyesha jukwaa, na moja inayonasa dirisha la media la M³.
3. Kwenye mipangilio ya M³, chini ya `app:integrations`, washa [`app:obsEnable`](/settings-guide#enable-obs). Weka bandari na nenosiri.
4. Chagua scene. M³ huenda kwenye scene ya media kitu kinapocheza, kisha hurudi kwenye jukwaa.

Ili kuonyesha picha jumbani kwanza, na kwenye Zoom pale tu unapoamua, washa [`app:obsPostponeImages`](/settings-guide#obs-advanced-options).

## Sauti ya video {#sound}

- **Zoom inaposhiriki media**, hushiriki pia sauti, mradi tu **Share sound** imewashwa kwenye dirisha la Zoom la kushiriki.
- **OBS Studio inapoonyesha media**, Zoom hupata picha bila sauti, kama kutoka kamera yoyote. Sauti lazima ipitie maikrofoni ya Zoom: kwa kawaida mitambo ya sauti ya jumba huituma huko.

Ikiwa walio kwenye Zoom wanasikia muziki vibaya, ukikatika-katika, ni kwa sababu Zoom inauona kuwa kelele. Kwenye mipangilio ya Zoom, chini ya **Audio**, chagua **Original sound for musicians**. Zoom hukumbuka chaguo hili.

Wakiisikia mara mbili au ikiwa na mwangwi, washa [`app:zoomMeetingManagerMuteHostMicDuringMedia`](/settings-guide#zoom-meeting-manager-mute-host-mic-during-media), au nyamazisha maikrofoni ya jumba katika Zoom wakati wa video.

## Zote mbili pamoja {#both}

M³ ikiwa imeunganishwa na OBS Studio na imewekwa ishiriki katika Zoom, washa [`app:obsSplitMediaWithZoom`](/settings-guide#obs-split-media-with-zoom). Kisha OBS Studio huonyesha picha, na Zoom hushiriki video pamoja na sauti yake.

## Mtu aliye kwenye Zoom anapokuwa na sehemu {#remote-part}

Dirisha la Zoom husubiri kwenye TV, nyuma ya skrini ya media. Ukificha skrini ya media, dirisha hilo huonekana.

1. Kabla ya mkutano, M³ huuliza kama kuna mtu atakayetoa sehemu kutoka Zoom. Jibu ndiyo, na uchague sehemu.
2. M³ huweka dirisha la Zoom likiwa skrini nzima kwenye TV.
3. Sehemu inapoanza, bofya `app:zoom-on-tv-show` kando ya kichwa chake kwenye orodha ya media. Kwa hotuba ya watu wote au Funzo la Mnara wa Mlinzi, kitufe kiko kando ya kichwa cha sehemu kuu. TV inaonyesha Zoom, na upau wa rangi ya chungwa chini ya dirisha la M³ huonyesha hivyo.
4. Inapoisha, bofya `app:show-media-display`, kando ya kichwa au kwenye upau.

Ukicheza picha au video ya sehemu hiyo, TV huionyesha, kisha hurudi kwenye Zoom. Ukicheza wimbo, au media ya sehemu nyingine, sehemu ya kutoka Zoom huwa imeisha.

[Ijaribu kwenye kivinjari chako](/zoom-display-setup-demo) ili uone inavyokuwa.

Zoom ikiisha kusanidiwa katika M³, kila sehemu huwa na kitufe hiki, hata isipokuwa na media, kwa hiyo unaweza pia kukitumia kwa sehemu ambayo hukuchagua. Ikiwa hakuna mtu anayewasilisha sehemu kutoka Zoom katika kutaniko lenu, zima `app:zoomDisplaySetupHelp`: basi vitufe huonekana siku tu ambazo umechagua sehemu. Ili kuchagua sehemu za siku yoyote, chagua `app:extra-media`, kisha `app:zoom-parts`.

Ikiwa dakika ya mwisho inajulikana kwamba mzungumzaji atakuwa kwenye Zoom na dirisha la Zoom bado haliko kwenye TV, chagua `app:extra-media`, kisha `app:zoom-display-setup-run-again`.

Hii hufanya kazi vizuri zaidi kukiwa na madirisha mawili ya Zoom. Kwenye mipangilio ya Zoom, weka **Meeting window view** kuwa **Dual window**.

## Mikono iliyoinuliwa {#raised-hands}

Kwa kutumia Kidhibiti cha Mikutano cha Zoom, M³ inaweza kukuambia ni nani anayeinua mkono, kukuwezesha kumwondolea ukimya kwa mbofyo mmoja, kisha kumnyamazisha na kushusha mkono wake. Washa [`app:zoomMeetingManagerHandAlert`](/settings-guide#zoom-meeting-manager-hand-alert). Majina yanaweza pia kuonekana kwenye [kipima muda na kompyuta kibao](/timer) jukwaani.

M³ husoma mikono iliyoinuliwa kwenye orodha ya washiriki ya Zoom, kwa hiyo acha dirisha la Zoom na orodha hiyo vikiwa wazi. Dirisha linaweza kubaki nyuma ya M³. Ukipunguza dirisha la Zoom au ukifunga orodha, M³ huviacha hivyo na kukuambia kwamba haiwezi kuona mikono iliyoinuliwa.
