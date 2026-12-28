# Zoom і OBS Studio {#zoom-obs}

M³ може показувати медіа тим, хто присутній через Zoom, одночасно з показом на телевізорі. Як це зробити, залежить від того, чим користуються у вашому залі.

## Що з цього вам потрібно? {#which}

- **Лише Zoom, у Windows**: користуйтеся [Менеджером конференцій Zoom](#zoom-manager). Він передає зображення та звук і бере на себе керування Zoom до, під час і після зібрання.
- **Zoom alone, on a Mac**: use the [Zoom Meeting Manager](#zoom-manager) to share the media and take care of Zoom around the meeting, or the [sharing shortcut](#zoom-shortcut).
- **Zoom alone, on Linux**: use the [sharing shortcut](#zoom-shortcut).
- **OBS Studio передає відео із залу в Zoom**: [підключіть M³ до OBS Studio](#obs). M³ сам перемикатиме сцени, але звук так не передається.
- **OBS Studio, але в Zoom відео йде ривками або без звуку**: користуйтеся і тим, і тим. [OBS Studio показує зображення, а Zoom — відео](#both).

## Менеджер конференцій Zoom {#zoom-manager}

On Windows and macOS, M³ can work Zoom's buttons for you: open the meeting, turn on the microphone and the camera, mute everyone when the meeting starts, let them unmute afterwards, share the media, and tell you about raised hands. Arranging the windows is only on Windows. The first time Zoom shares sound on a Mac, it may ask for the Mac's administrator password, to install its audio device. Це нова функція, поки що в бета-версії.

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
2. M³ розгорне вікно Zoom на весь екран телевізора й додасть до списку по два кроки для кожної частини.
3. Коли частина починається, натисніть у списку `app:hide-media-display`. На телевізорі показується Zoom.
4. Коли вона закінчиться, натисніть `app:show-media-display`.

[Спробуйте в браузері](/zoom-display-setup-demo), щоб побачити, як це відбувається.

Якщо в останню хвилину з’ясується, що промовець буде в Zoom, виберіть `app:extra-media`, а потім `app:zoom-display-setup-run-again`.

Найкраще це працює з двома вікнами Zoom. У налаштуваннях Zoom виберіть для параметра **Meeting window view** значення **Dual window**.

## Підняті руки {#raised-hands}

З Менеджером конференцій Zoom M³ може повідомляти, хто підняв руку. Одним натисканням ви ввімкнете цьому учаснику звук, а потім вимкнете його й опустите руку. Увімкніть параметр [`app:zoomMeetingManagerHandAlert`](/settings-guide#zoom-meeting-manager-hand-alert). Імена можуть показуватися й [на таймері та планшеті](/timer) у промовця.
