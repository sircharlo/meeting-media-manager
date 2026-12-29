# Zoom і OBS Studio {#zoom-obs}

M³ може показувати медіа тим, хто присутній через Zoom, одночасно з показом на телевізорі. Як це зробити, залежить від того, чим користуються у вашому залі.

## Що з цього вам потрібно? {#which}

- **Лише Zoom, у Windows**: користуйтеся [Менеджером конференцій Zoom](#zoom-manager). Він передає зображення та звук і бере на себе керування Zoom до, під час і після зібрання.
- **Лише Zoom, на Mac**: користуйтеся [Менеджером конференцій Zoom](#zoom-manager), щоб демонструвати медіа й керувати Zoom до, під час і після зібрання, або [комбінацією клавіш для демонстрації](#zoom-shortcut).
- **Лише Zoom, у Linux**: користуйтеся [комбінацією клавіш для демонстрації](#zoom-shortcut).
- **OBS Studio передає відео із залу в Zoom**: [підключіть M³ до OBS Studio](#obs). M³ сам перемикатиме сцени, але звук так не передається.
- **OBS Studio, але в Zoom відео йде ривками або без звуку**: користуйтеся і тим, і тим. [OBS Studio показує зображення, а Zoom — відео](#both).

## Менеджер конференцій Zoom {#zoom-manager}

У Windows і macOS M³ може натискати кнопки Zoom за вас: відкривати конференцію, вмикати мікрофон і камеру, вимикати всім звук на початку зібрання, дозволяти вмикати його після зібрання, демонструвати медіа й повідомляти про підняті руки. Розташовувати вікна можна лише у Windows. Коли Zoom уперше передає звук на Mac, він може попросити пароль адміністратора цього комп’ютера, щоб установити свій аудіопристрій. Це нова функція, поки що в бета-версії.

1. Відкрийте в Zoom конференцію вашого збору як організатор.
2. У налаштуваннях, у розділі `app:integrations`, увімкніть параметр [`app:zoomMeetingManagerEnable`](/settings-guide#zoom-meeting-manager-enable).
3. Виконуйте вказівки помічника. Він усе випробує разом із вами, а потім запитає, що має робити M³.

Перед кожним зібранням M³ може перевіряти, чи все досі працює. Якщо щось не працює, він скаже, що саме, і залишить керування Zoom вам. Поки M³ натискає кнопки Zoom, не торкайтеся миші: це триває лише кілька секунд.

Якщо Zoom оновився або в ньому змінили мову, M³ може попросити вас знову пройти налаштування з помічником.

## Демонстрація за допомогою комбінації клавіш {#zoom-shortcut}

У будь-якій системі M³ може натискати комбінацію клавіш Zoom, щоб починати й зупиняти демонстрацію екрана:

1. У налаштуваннях Zoom, у розділі **Keyboard shortcuts** (комбінації клавіш), знайдіть ту, що починає й зупиняє демонстрацію екрана. Увімкніть для неї **Global shortcut** (глобальна комбінація клавіш).
2. У налаштуваннях M³, у розділі `app:integrations`, увімкніть параметр [`app:zoomEnable`](/settings-guide#enable-zoom) і введіть ту саму комбінацію.
3. Увімкніть відео. Першого разу Zoom запитає, що демонструвати: виберіть екран або вікно, де показуються медіа, і ввімкніть **Share sound** (передавання звуку).

На Mac потрібно також, щоб macOS дозволяла M³ натискати клавіші в інших програмах. Якщо в Zoom нічого не відбувається, відкрийте **Системні параметри**, а потім **Приватність і безпека**:

- **macOS 27.3 і новіші**: відкрийте **System & App Protection Override**, натисніть **+**, додайте Meeting Media Manager, натисніть **Choose Apps** і виберіть Zoom.
- **macOS 27.0–27.2**: відкрийте **Device Control and Data Access** й увімкніть Meeting Media Manager.
- **macOS 26 і старіші**: відкрийте **Доступність** (Accessibility) й увімкніть Meeting Media Manager.

Потім закрийте M³ і відкрийте знову.

Під час зібрання нехай демонстрацію зупиняє M³. Якщо ви самі зупините її в Zoom, M³ про це не дізнається, і з наступним медіафайлом усе вийде навпаки.

## OBS Studio {#obs}

1. В OBS Studio відкрийте **Інструменти**, потім **Налаштування сервера WebSocket**. Увімкніть сервер і скопіюйте його порт і пароль. Установлювати нічого не треба: він входить до OBS Studio, починаючи з версії 28.
2. В OBS Studio має бути щонайменше дві сцени: одна показує подіум, а інша захоплює вікно медіа M³.
3. У налаштуваннях M³, у розділі `app:integrations`, увімкніть параметр [`app:obsEnable`](/settings-guide#enable-obs). Введіть порт і пароль.
4. Виберіть сцени. Коли щось відтворюється, M³ перемикається на сцену з медіа, а потім повертається до подіуму.

Щоб спершу показувати зображення лише в залі, а в Zoom — коли ви вирішите, увімкніть параметр [`app:obsPostponeImages`](/settings-guide#obs-advanced-options).

## Звук відео {#sound}

- **Коли медіа демонструє Zoom**, він передає і звук, якщо у вікні демонстрації Zoom увімкнено **Share sound**.
- **Коли медіа показує OBS Studio**, Zoom отримує зображення без звуку, як із будь-якої камери. Звук має надходити через мікрофон Zoom: зазвичай його передає туди мікшерний пульт залу.

Якщо в Zoom музика звучить погано, уривками, то Zoom сприймає її як шум. У налаштуваннях Zoom, у розділі **Audio** (аудіо), виберіть **Original sound for musicians** (оригінальний звук для музикантів). Zoom запам’ятає цей вибір.

Якщо звук чути двічі або з відлунням, увімкніть параметр [`app:zoomMeetingManagerMuteHostMicDuringMedia`](/settings-guide#zoom-meeting-manager-mute-host-mic-during-media) або вимикайте мікрофон залу в Zoom на час відео.

## І те, і те разом {#both}

Якщо M³ підключено до OBS Studio й налаштовано на демонстрацію в Zoom, увімкніть параметр [`app:obsSplitMediaWithZoom`](/settings-guide#obs-split-media-with-zoom). Тоді OBS Studio показуватиме зображення, а Zoom — відео зі звуком.

## Коли хтось виступає через Zoom {#remote-part}

Вікно Zoom чекає на телевізорі, позаду вікна медіа. Якщо приховати вікно медіа, його стане видно.

1. Перед зібранням M³ запитає, чи виступатиме хтось через Zoom. Дайте відповідь «так» і виберіть частини.
2. M³ puts Zoom's window full screen on the TV.
3. When the part starts, click `app:zoom-on-tv-show` beside its title in the media list. For the public talk or the Watchtower Study, the button is beside the section's title. The TV shows Zoom, and an orange bar at the bottom of M³'s window says so.
4. When it's over, click `app:show-media-display`, beside the title or in the bar.

If you play a picture or video of the part, the TV shows it, then goes back to Zoom. If you play a song, or media of another part, the part from Zoom is over.

[Спробуйте в браузері](/zoom-display-setup-demo), щоб побачити, як це відбувається.

Every part has this button once Zoom is set up in M³, even without media, so you can also use it for a part you didn't choose. To choose the parts for any day, choose `app:extra-media`, then `app:zoom-parts`.

If a speaker turns out to be on Zoom at the last minute and Zoom's window isn't on the TV yet, choose `app:extra-media`, then `app:zoom-display-setup-run-again`.

Найкраще це працює з двома вікнами Zoom. У налаштуваннях Zoom виберіть для параметра **Meeting window view** значення **Dual window**.

## Підняті руки {#raised-hands}

З Менеджером конференцій Zoom M³ може повідомляти, хто підняв руку. Одним натисканням ви ввімкнете цьому учаснику звук, а потім вимкнете його й опустите руку. Увімкніть параметр [`app:zoomMeetingManagerHandAlert`](/settings-guide#zoom-meeting-manager-hand-alert). Імена можуть показуватися й [на таймері та планшеті](/timer) у промовця.
