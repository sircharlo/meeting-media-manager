import { spawn } from 'node:child_process';
import {
  copyFileSync,
  existsSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createInterface } from 'node:readline';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';

import { ZoomHelperProcess } from '../zoom-helper-process';

// Runs the real Zoom helper (Windows PowerShell + the C# it compiles), so a
// compile error, an encoding problem or a protocol slip shows up here rather
// than in a congregation's meeting. None of it needs Zoom: anything that
// depends on Zoom's state is covered by `yarn test:zoom-live`.

const SCRIPT = join(process.cwd(), 'src-electron/zoom-helper/zoom-helper.ps1');
const SOURCE = join(process.cwd(), 'src-electron/zoom-helper/ZoomHelper.cs');
const TIMEOUT = 120_000;

// --- The Participants button's name --------------------------------------
// Zoom's toolbar as MMM-V2-3MJ's reports showed it (Zoom 7.2.1 in French),
// with the panel closed: its Participants button reads "participant·es",
// under a panel heading "Participants (5)", and was moved to Ctrl+4, so
// Zoom's own Alt+U finds nothing.
const MOVED_SHORTCUTS_TOOLBAR = [
  'Couper le son, son actuellement rétabli, Ctrl+5, La suppression du bruit est activée. Couper mon audio (Ctrl+5)',
  'Démarrer ma vidéo, Alt+V',
  'Outils de l’hôte, ouvrir le panneau',
  'Lever la main',
  'participant·es, ouvrir le panneau, 5 participant·es, Ctrl+4',
  'Partager, Ctrl+Z',
  'Fin, Alt+Q',
];
// The same toolbar with the panel open: French Zoom then starts the button's
// name with a capital and says it closes the panel, as MMM-V2-3NC's and
// MMM-V2-3MF's reports showed (with Alt+U there).
const PANEL_OPEN_MOVED_SHORTCUTS_TOOLBAR = MOVED_SHORTCUTS_TOOLBAR.map(
  (name) =>
    name.startsWith('participant·es')
      ? 'Participant·es, fermer le panneau, 5 participant·es, Ctrl+4'
      : name,
);
// The same toolbar with Zoom's own shortcuts.
const ZOOM_SHORTCUTS_TOOLBAR = [
  'Couper le son, son actuellement rétabli, Alt+A',
  'Démarrer ma vidéo, Alt+V',
  'participant·es, ouvrir le panneau, 5 participant·es, Alt+U',
  'Chat, ouvrir le panneau, Alt+H',
  'Fin, Alt+Q',
];
const PANEL_HEADING = 'Participants (5)';
// French Zoom 7.2.5 moves its Participants button between the toolbar and
// "More" as it's used. Opened from "More" (where it's named after the panel),
// the panel leaves a button in the toolbar that reads otherwise...
const PANEL_OPEN_7_2_5_TOOLBAR = [
  'Couper le son, son actuellement rétabli, Alt+A, La suppression du bruit est activée. Couper mon audio (Alt+A)',
  'Arrêter ma vidéo, Alt+V',
  'Chat, ouvrir le panneau, Alt+H',
  'Lever la main',
  'Partager, Ctrl+Alt+Shift+A',
  'Participant·es, fermer le panneau, 1 participant·es, Alt+U',
  'Fin, Alt+Q',
];
// ...which Zoom drops again once the panel closed through it.
const MORE_ONLY_7_2_5_TOOLBAR = PANEL_OPEN_7_2_5_TOOLBAR.filter(
  (name) => !name.startsWith('Participant·es'),
);
// "More"'s entries then (see GridEntries).
const MORE_7_2_5_ENTRIES = [
  'Participants',
  'Enregistrer',
  'Afficher les sous-titres',
  'Salles de répartition',
  'Docs',
  'Tableaux blancs',
  'Applis',
  'Assistance',
  'Informations sur la réunion',
  'Outils de l’hôte',
  'Paramètres',
];

/**
 * What came of a request (see ParticipantsRequest): the button's place in
 * the toolbar (-1: not found), and in the toolbar to open the panel again
 * with (`reopened`), its entry's place in "More" (`inMore`), the name the
 * helper learned for the button, and the names M³ keeps: the button's and
 * the panel's title.
 */
interface ParticipantsReply {
  found: null | number;
  inMore?: number;
  learned: null | string;
  reopened?: null | number;
  saved: null | string;
  savedPanel: null | string;
}

/**
 * One request to the helper, as far as the Participants button goes: it
 * looks for the button in the toolbar (`toolbar`), and once the panel is
 * open, it reads its heading (`heading`). For the setup assistant, which
 * has an open panel closed through that button and opened again through it
 * (see CloseParticipantsPanelFirst), `toolbar` is the toolbar with the
 * panel open, and `reopenToolbar` the toolbar once it closed; `more`, the
 * entries of "More" to open it from then. `entry` is the one the user
 * picked in the setup assistant.
 */
interface ParticipantsRequest {
  entry?: string;
  heading?: string;
  more?: string[];
  reopenToolbar?: string[];
  toolbar?: string[];
}

// Sends each request as M³ does (see sendCommand and
// tryZoomParticipantsEntry in src/helpers/zoom.ts): with the names kept, or
// the picked entry instead, then keeps what the helper learned, then the
// picked entry once it found the button (to close and reopen the panel).
// Then looks for the Share button in each toolbar of $ShareIn.
const NAMES_PROBE = String.raw`
param([string]$Interop, [string]$Source, [string]$In, [string]$Out, [string]$ShareIn, [string]$ShareOut, [string]$JoinIn, [string]$JoinOut, [string]$RowsIn, [string]$RowsOut)
$ErrorActionPreference = 'Stop'
[Reflection.Assembly]::LoadFrom($Interop) | Out-Null
Add-Type -Path $Source -ReferencedAssemblies $Interop, 'System.Web.Extensions', 'WindowsBase'
Add-Type -AssemblyName System.Web.Extensions
$json = New-Object System.Web.Script.Serialization.JavaScriptSerializer
$scenarios = $json.DeserializeObject([IO.File]::ReadAllText($In, [Text.Encoding]::UTF8))
$replies = New-Object System.Collections.ArrayList
foreach ($scenario in $scenarios) {
  $saved = $scenario['saved']
  $savedPanel = $scenario['savedPanel']
  $scenarioReplies = New-Object System.Collections.ArrayList
  foreach ($request in $scenario['requests']) {
    $sent = if ($request.ContainsKey('entry')) { $request['entry'] } else { $saved }
    # Deserialized like the helper's own requests: PowerShell would wrap a
    # dictionary built here, which the helper then wouldn't read.
    [M3.ZoomHelper.Known]::Load($json.DeserializeObject($json.Serialize(@{ titles = @{ participants = $sent; participantsPanel = $savedPanel } })))
    $found = $null
    if ($request.ContainsKey('toolbar')) { $found = [M3.ZoomHelper.Helper]::FindParticipantsButton([string[]]$request['toolbar']) }
    $opened = $found -ge 0
    $reply = @{}
    if ($request.ContainsKey('reopenToolbar')) {
      $reopened = [M3.ZoomHelper.Helper]::FindParticipantsButton([string[]]$request['reopenToolbar'])
      $reply['reopened'] = $reopened
      $opened = $opened -and $reopened -ge 0
    }
    if ($request.ContainsKey('heading')) { [M3.ZoomHelper.Helper]::LearnPanelHeading([string]$request['heading']) }
    if ($request.ContainsKey('more')) { $reply['inMore'] = [M3.ZoomHelper.Helper]::FindParticipantsEntry([string[]]$request['more']) }
    $learned = $null
    if ([M3.ZoomHelper.Known]::Learned.ContainsKey('participants')) { $learned = [M3.ZoomHelper.Known]::Learned['participants'] }
    if ($learned) { $saved = $learned }
    if ($request.ContainsKey('entry') -and $opened) { $saved = $request['entry'] }
    if ([M3.ZoomHelper.Known]::Learned.ContainsKey('participantsPanel')) { $savedPanel = [M3.ZoomHelper.Known]::Learned['participantsPanel'] }
    $reply['savedPanel'] = $savedPanel
    $reply['found'] = $found
    $reply['learned'] = $learned
    $reply['saved'] = $saved
    [void]$scenarioReplies.Add($reply)
  }
  [void]$replies.Add($scenarioReplies)
}
[IO.File]::WriteAllText($Out, $json.Serialize($replies), (New-Object Text.UTF8Encoding $false))
$shareButtons = New-Object System.Collections.ArrayList
foreach ($toolbar in $json.DeserializeObject([IO.File]::ReadAllText($ShareIn, [Text.Encoding]::UTF8))) {
  [void]$shareButtons.Add([M3.ZoomHelper.Helper]::FindShareButton([string[]]$toolbar))
}
[IO.File]::WriteAllText($ShareOut, $json.Serialize($shareButtons), (New-Object Text.UTF8Encoding $false))
$joinAudioShown = New-Object System.Collections.ArrayList
foreach ($scenario in $json.DeserializeObject([IO.File]::ReadAllText($JoinIn, [Text.Encoding]::UTF8))) {
  [M3.ZoomHelper.Known]::Load($json.DeserializeObject($json.Serialize(@{ titles = @{ joinAudio = $scenario['joinAudio'] } })))
  [void]$joinAudioShown.Add([M3.ZoomHelper.Helper]::ShareToolbarShowsJoinAudio([string[]]$scenario['toolbar']))
}
[IO.File]::WriteAllText($JoinOut, $json.Serialize($joinAudioShown), (New-Object Text.UTF8Encoding $false))
$rowButtons = New-Object System.Collections.ArrayList
foreach ($types in $json.DeserializeObject([IO.File]::ReadAllText($RowsIn, [Text.Encoding]::UTF8))) {
  [void]$rowButtons.Add([M3.ZoomHelper.Helper]::PlainRowButtons([int[]]$types))
}
[IO.File]::WriteAllText($RowsOut, $json.Serialize($rowButtons), (New-Object Text.UTF8Encoding $false))
`;

const PARTICIPANTS_SCENARIOS: {
  expected: ParticipantsReply[];
  name: string;
  requests: ParticipantsRequest[];
  saved: null | string;
  savedPanel?: string;
}[] = [
  {
    expected: [
      { found: -1, learned: null, saved: 'Participants', savedPanel: null },
      {
        found: 4,
        learned: null,
        saved: 'participant·es',
        savedPanel: 'Participants',
      },
      {
        found: null,
        learned: null,
        saved: 'participant·es',
        savedPanel: 'Participants',
      },
      {
        found: 4,
        learned: null,
        saved: 'participant·es',
        savedPanel: 'Participants',
      },
    ],
    name: 'opens the panel by the button the setup assistant was shown, for the startup check and the assistant run again, though the panel heading reads otherwise (MMM-V2-3MJ)',
    requests: [
      // The startup check, with the panel closed: the name kept is the
      // heading's, and Alt+U isn't Zoom's shortcut for it any more.
      { toolbar: MOVED_SHORTCUTS_TOOLBAR },
      // The setup assistant: the user picks the button, which opens the panel.
      {
        entry: 'participant·es',
        heading: PANEL_HEADING,
        toolbar: MOVED_SHORTCUTS_TOOLBAR,
      },
      // Its checks, run again with the panel open.
      { heading: PANEL_HEADING },
      // The next startup check, or the assistant run again, with the panel
      // closed again.
      { toolbar: MOVED_SHORTCUTS_TOOLBAR },
    ],
    saved: 'Participants',
  },
  {
    expected: [
      {
        found: 2,
        learned: 'participant·es',
        saved: 'participant·es',
        savedPanel: 'Participants',
      },
      {
        found: null,
        learned: null,
        saved: 'participant·es',
        savedPanel: 'Participants',
      },
    ],
    name: "goes by Zoom's own shortcut first, keeping the button's own name apart from the heading's",
    requests: [
      { heading: PANEL_HEADING, toolbar: ZOOM_SHORTCUTS_TOOLBAR },
      { heading: PANEL_HEADING },
    ],
    saved: 'Participants',
  },
  {
    expected: [
      { found: null, learned: null, saved: null, savedPanel: 'Participants' },
    ],
    name: "learns the panel's title from its heading, apart from the button's name (the panel opened by hand)",
    requests: [{ heading: PANEL_HEADING }],
    saved: null,
  },
  {
    expected: [
      { found: -1, learned: null, saved: 'Participants', savedPanel: null },
      {
        found: 4,
        learned: null,
        reopened: 4,
        saved: 'Participant·es',
        savedPanel: 'Participants',
      },
      {
        found: 4,
        learned: null,
        reopened: 4,
        saved: 'Participant·es',
        savedPanel: 'Participants',
      },
      {
        found: 4,
        learned: null,
        saved: 'Participant·es',
        savedPanel: 'Participants',
      },
    ],
    name: 'with the panel open, the name lost and the shortcut moved, finds no button to close it, then closes and reopens it through the one the user picks (MMM-V2-3MJ)',
    requests: [
      // The setup assistant's checks: no button to close the panel with,
      // so it asks which one opens the participants list.
      { toolbar: PANEL_OPEN_MOVED_SHORTCUTS_TOOLBAR },
      // The user picks it from the toolbar as it is with the panel open.
      {
        entry: 'Participant·es',
        heading: PANEL_HEADING,
        reopenToolbar: MOVED_SHORTCUTS_TOOLBAR,
        toolbar: PANEL_OPEN_MOVED_SHORTCUTS_TOOLBAR,
      },
      // The checks, run again.
      {
        heading: PANEL_HEADING,
        reopenToolbar: MOVED_SHORTCUTS_TOOLBAR,
        toolbar: PANEL_OPEN_MOVED_SHORTCUTS_TOOLBAR,
      },
      // The startup check, with the panel closed.
      { toolbar: MOVED_SHORTCUTS_TOOLBAR },
    ],
    saved: 'Participants',
  },
  {
    expected: [
      {
        found: 4,
        learned: null,
        reopened: 4,
        saved: 'participant·es',
        savedPanel: 'Participants',
      },
    ],
    name: 'with the panel open, closes and reopens it through a button the user picked with the panel closed',
    requests: [
      {
        heading: PANEL_HEADING,
        reopenToolbar: MOVED_SHORTCUTS_TOOLBAR,
        toolbar: PANEL_OPEN_MOVED_SHORTCUTS_TOOLBAR,
      },
    ],
    saved: 'participant·es',
  },
  {
    expected: [
      {
        found: 5,
        inMore: 0,
        learned: 'Participant·es',
        saved: 'Participant·es',
        savedPanel: 'Participants',
      },
      {
        found: -1,
        inMore: 0,
        learned: null,
        saved: 'Participant·es',
        savedPanel: 'Participants',
      },
    ],
    name: 'reopens the panel from "More" by its title once the toolbar\'s button taught another name (Zoom 7.2.5, whose toolbar changes as it\'s used)',
    requests: [
      // The setup assistant's checks, with the panel open from "More", where
      // the user picked it: closed through the toolbar's button, then
      // reopened from "More", Zoom having dropped that button again.
      {
        heading: 'Participants (1)',
        more: MORE_7_2_5_ENTRIES,
        toolbar: PANEL_OPEN_7_2_5_TOOLBAR,
      },
      // The next startup check, with the panel closed.
      { more: MORE_7_2_5_ENTRIES, toolbar: MORE_ONLY_7_2_5_TOOLBAR },
    ],
    saved: 'Participants',
  },
];

// --- The Share button, before its name is learned -------------------------
// With no Share entry learned, the helper presses the toolbar button with
// Zoom's Share shortcut rather than typing it, which only reaches Zoom when
// Zoom comes to the front (MMM-V2-3NC). Its index in each toolbar, -1: none.
const SHARE_SCENARIOS: { expected: number; name: string; toolbar: string[] }[] =
  [
    {
      expected: 4,
      name: 'finds it by its shortcut, in Russian Zoom 7.1.9 as MMM-V2-3NC showed it',
      toolbar: [
        'Включить звук, сейчас отключен, Alt+A, Используйте функцию «Включить мой звук» (Alt+A). Или нажмите и удерживайте клавишу Space, чтобы временно включить звук. ',
        'Включить мое видео, Alt+V',
        'Чат, открыть панель, Alt+H',
        'Поднять руку',
        'Поделиться, Alt+S',
        'Участники, закрыть панель, 2 участников, Alt+U',
        'Выйти, Alt+Q',
      ],
    },
    {
      expected: -1,
      name: "doesn't take a longer shortcut that starts the same (Alt+Shift+S)",
      toolbar: [
        'Couper le son, son actuellement rétabli, Alt+A',
        'Nouveau partage (Alt+Shift+S)',
        'Fin, Alt+Q',
      ],
    },
    {
      expected: -1,
      name: 'finds none once the user moved its shortcut',
      toolbar: MOVED_SHORTCUTS_TOOLBAR,
    },
  ];

// --- The host microphone on the share toolbar ------------------------------
// Not joined to computer audio, the host can't be joined to it from the share
// toolbar: Zoom shows "Join audio" in place of the microphone button, so
// there's no microphone to mute or unmute for media (MMM-V2-3PQ).
const SHARE_JOIN_AUDIO_SCENARIOS: {
  expected: boolean;
  joinAudio: null | string;
  name: string;
  toolbar: string[];
}[] = [
  {
    expected: true,
    joinAudio: 'Conectar áudio',
    name: 'finds Join audio in place of the microphone in Portuguese Zoom 7.2.5, as MMM-V2-3PQ showed it',
    toolbar: [
      'Conectar áudio',
      'Configurações de Áudio',
      'Iniciar vídeo (Alt+V)',
      'Opção de compartilhamento',
      'Interromper compartilhamento (Alt+S)',
    ],
  },
  {
    expected: false,
    joinAudio: 'Conectar áudio',
    name: 'takes the microphone button for a microphone, not for Join audio',
    toolbar: [
      'Ativar som, som desativado no momento, Alt+A, Ativar meu áudio (Alt+A)',
      'Configurações de Áudio',
      'Iniciar vídeo (Alt+V)',
    ],
  },
  {
    expected: false,
    joinAudio: null,
    name: "doesn't guess Join audio when its name isn't learned",
    toolbar: ['Conectar áudio', 'Configurações de Áudio'],
  },
];

// --- Masking numbers in control texts -------------------------------------
// A control's text can show the meeting's ID, its passcode or a dial-in
// number: what M³ leaves out of its reports.
const MASK_PROBE = String.raw`
param([string]$Interop, [string]$Source, [string]$Out)
$ErrorActionPreference = 'Stop'
[Reflection.Assembly]::LoadFrom($Interop) | Out-Null
Add-Type -Path $Source -ReferencedAssemblies $Interop, 'System.Web.Extensions', 'WindowsBase'
$json = New-Object System.Web.Script.Serialization.JavaScriptSerializer
$inputs = @(
  'Meeting ID: 123 4567 8901',
  'Passcode: 123456',
  'Call +1 (555) 123-4567',
  'Participants, open panel, 3 participants',
  'Couper le son, Alt+A'
)
$outputs = New-Object System.Collections.ArrayList
foreach ($text in $inputs) { [void]$outputs.Add([M3.ZoomHelper.Helper]::MaskNumbers($text)) }
[IO.File]::WriteAllText($Out, $json.Serialize($outputs), (New-Object Text.UTF8Encoding $false))
`;

// --- Masking a participant's name in their row's buttons ------------------
// When a row's buttons can't be told apart, the report lists them (#11760):
// Zoom may name them after the person, whose name must not reach it.
// UI Automation's control types for a participant row's buttons.
const BUTTON = 50000;
const SPLIT_BUTTON = 50031;
const ROW_BUTTONS_SCENARIOS: {
  /** The positions of the buttons that aren't "More". */
  expected: number[];
  name: string;
  types: number[];
}[] = [
  {
    expected: [0, 1, 2],
    name: 'leaves out "More" by its split button',
    types: [BUTTON, BUTTON, BUTTON, SPLIT_BUTTON],
  },
  {
    // Lower hand, ask to unmute, video, "More".
    expected: [0, 1, 2],
    name: 'leaves out the last button when Zoom shows no split button',
    types: [BUTTON, BUTTON, BUTTON, BUTTON],
  },
  {
    expected: [0],
    name: 'keeps the microphone of a row without video',
    types: [BUTTON, SPLIT_BUTTON],
  },
  {
    expected: [],
    name: 'keeps nothing of a row with a single button',
    types: [BUTTON],
  },
];

// --- Telling a participant row's buttons apart ----------------------------
// Runs the helper's private ReadRowLayout on made-up buttons, "More" being a
// split button: which one it takes for the microphone and for "Lower hand",
// and the names it learns from them.
const ROW_LAYOUT_PROBE = String.raw`
param([string]$Interop, [string]$Source, [string]$Cases, [string]$Out)
$ErrorActionPreference = 'Stop'
[Reflection.Assembly]::LoadFrom($Interop) | Out-Null
Add-Type -Path $Source -ReferencedAssemblies $Interop, 'System.Web.Extensions', 'WindowsBase'
$json = New-Object System.Web.Script.Serialization.JavaScriptSerializer
$elType = [M3.ZoomHelper.El]
$read = [M3.ZoomHelper.Helper].GetMethod('ReadRowLayout', [Reflection.BindingFlags]'NonPublic, Static')
$outputs = New-Object System.Collections.ArrayList
foreach ($case in $json.DeserializeObject([IO.File]::ReadAllText($Cases, [Text.Encoding]::UTF8))) {
  $buttons = New-Object 'System.Collections.Generic.List[M3.ZoomHelper.El]'
  $last = $case['buttons'].Count - 1
  for ($i = 0; $i -le $last; $i++) {
    $el = [Runtime.Serialization.FormatterServices]::GetUninitializedObject($elType)
    $elType.GetField('Name').SetValue($el, [string]$case['buttons'][$i])
    $type = ${BUTTON}
    if ($i -eq $last) { $type = ${SPLIT_BUTTON} }
    $elType.GetField('ControlType').SetValue($el, $type)
    $buttons.Add($el)
  }
  $layout = $read.Invoke($null, [object[]]@($buttons.PSObject.BaseObject, [string]$case['name'], 'Mute', 'Unmute', [string]$case['lowerHand'], [string]$case['ask'], [bool]$case['handRaised']))
  if ($null -eq $layout) { [void]$outputs.Add($null); continue }
  $result = @{}
  foreach ($field in $layout.GetType().GetFields()) {
    $value = $field.GetValue($layout)
    if ($value -is $elType) { $value = $value.Name }
    $result[$field.Name] = $value
  }
  [void]$outputs.Add($result)
}
[IO.File]::WriteAllText($Out, $json.Serialize($outputs), (New-Object Text.UTF8Encoding $false))
`;

interface RowLayout {
  AskToUnmuteTitle: null | string;
  LowerHand: null | string;
  LowerHandTitle: null | string;
  Mic: null | string;
  Unmuted: boolean;
}

const rowLayout = (layout: Partial<RowLayout>): RowLayout => ({
  AskToUnmuteTitle: null,
  LowerHand: null,
  LowerHandTitle: null,
  Mic: null,
  Unmuted: false,
  ...layout,
});

const PERSON = 'Ann Example';
const PROFILE = `${PERSON} Profile`;
const LOWER = 'Lower hand';
const ASK = 'Ask to unmute';
const VIDEO = 'Ask to start video';
const MORE = `More options for ${PERSON}`;
const UNMUTED_HAND_UP = rowLayout({
  LowerHand: LOWER,
  LowerHandTitle: LOWER,
  Mic: 'Mute',
  Unmuted: true,
});
const MUTED_HAND_UP = rowLayout({
  AskToUnmuteTitle: ASK,
  LowerHand: LOWER,
  LowerHandTitle: LOWER,
  Mic: ASK,
});

const ROW_LAYOUT_SCENARIOS: {
  /** The learned "Ask to unmute" name. */
  ask?: string;
  buttons: string[];
  /** Null: the row is left alone. */
  expected: null | RowLayout;
  handRaised: boolean;
  /** The learned "Lower hand" name. */
  lowerHand?: string;
  name: string;
  /** The participant's name. */
  person?: string;
}[] = [
  {
    // The row a debug package showed on Zoom 7.3.0.55624.
    buttons: [PROFILE, LOWER, 'Mute', VIDEO, MORE],
    expected: UNMUTED_HAND_UP,
    handRaised: true,
    name: 'leaves out Profile, with the hand up',
  },
  {
    buttons: [PROFILE, LOWER, ASK, VIDEO, MORE],
    expected: MUTED_HAND_UP,
    handRaised: true,
    name: 'leaves out Profile, muted with the hand up',
  },
  {
    buttons: [PROFILE, LOWER, 'Mute', MORE],
    expected: UNMUTED_HAND_UP,
    handRaised: true,
    name: 'leaves out Profile, with the hand up and no video button',
  },
  {
    buttons: [PROFILE, LOWER, ASK, MORE],
    expected: MUTED_HAND_UP,
    handRaised: true,
    name: 'leaves out Profile, muted with the hand up and no video button',
  },
  {
    buttons: [PROFILE, ASK, VIDEO, MORE],
    expected: rowLayout({ AskToUnmuteTitle: ASK, Mic: ASK }),
    handRaised: false,
    name: 'leaves out Profile, muted with the hand down',
  },
  {
    buttons: [PROFILE, ASK, MORE],
    expected: rowLayout({ AskToUnmuteTitle: ASK, Mic: ASK }),
    handRaised: false,
    name: 'leaves out Profile, muted with the hand down and no video button',
  },
  {
    buttons: [
      '山田太郎さんのプロフィール',
      '手を下ろす',
      'ミュート解除を求める',
      'ビデオ',
      'その他',
    ],
    expected: rowLayout({
      AskToUnmuteTitle: 'ミュート解除を求める',
      LowerHand: '手を下ろす',
      LowerHandTitle: '手を下ろす',
      Mic: 'ミュート解除を求める',
    }),
    handRaised: true,
    name: 'leaves out Profile in another language, by its place for a short name',
    person: '山田太郎',
  },
  {
    buttons: [PROFILE, 'Mute', VIDEO, MORE],
    expected: null,
    handRaised: true,
    name: "doesn't take Profile for Lower hand when the hand just went down",
  },
  // Names learned by an earlier M³, which took Profile for "Lower hand" and
  // "Lower hand" for the microphone.
  {
    ask: LOWER,
    buttons: [PROFILE, LOWER, ASK, VIDEO, MORE],
    expected: MUTED_HAND_UP,
    handRaised: true,
    lowerHand: PROFILE,
    name: 'replaces the names learned from a Profile button',
  },
  {
    ask: LOWER,
    buttons: [PROFILE, LOWER, ASK, MORE],
    expected: rowLayout({
      AskToUnmuteTitle: ASK,
      LowerHand: LOWER,
      Mic: ASK,
    }),
    handRaised: true,
    lowerHand: LOWER,
    name: 'replaces Lower hand learned as the microphone',
  },
  {
    ask: PROFILE,
    buttons: [PROFILE, ASK, MORE],
    expected: rowLayout({ AskToUnmuteTitle: ASK, Mic: ASK }),
    handRaised: false,
    name: 'replaces Profile learned as the microphone',
  },
  // Names that a button's own title can hold.
  {
    buttons: ['M Profile', LOWER, 'Mute', 'More options for M'],
    expected: UNMUTED_HAND_UP,
    handRaised: true,
    name: "tells a very short name's Profile by the microphone's place",
    person: 'M',
  },
  {
    buttons: ['M Profile', LOWER, ASK, 'More options for M'],
    expected: null,
    handRaised: true,
    name: "leaves a very short name's row alone when nothing tells",
    person: 'M',
  },
  {
    buttons: ['M Profile', LOWER, ASK, 'More options for M'],
    expected: rowLayout({ AskToUnmuteTitle: ASK, LowerHand: LOWER, Mic: ASK }),
    handRaised: true,
    lowerHand: LOWER,
    name: "tells a very short name's Profile once Lower hand is learned",
    person: 'M',
  },
  {
    buttons: ['Mute', VIDEO, 'More options for M'],
    expected: rowLayout({ Mic: 'Mute', Unmuted: true }),
    handRaised: false,
    name: "keeps the microphone of a participant called 'M'",
    person: 'M',
  },
  {
    buttons: ['Mute', VIDEO, 'More options for Mute'],
    expected: rowLayout({ Mic: 'Mute', Unmuted: true }),
    handRaised: false,
    name: "keeps the microphone of a participant called 'Mute'",
    person: 'Mute',
  },
  {
    buttons: ['Lower Hand', 'Mute', VIDEO, 'More'],
    expected: rowLayout({
      LowerHand: 'Lower Hand',
      LowerHandTitle: 'Lower Hand',
      Mic: 'Mute',
      Unmuted: true,
    }),
    handRaised: true,
    name: "keeps Lower Hand for a participant called 'Hand'",
    person: 'Hand',
  },
  {
    buttons: ['Lower Hand', ASK, VIDEO, 'More'],
    expected: null,
    handRaised: true,
    name: "leaves a muted participant called 'Hand' alone, since nothing tells",
    person: 'Hand',
  },
  {
    buttons: [LOWER, ASK, VIDEO, 'More'],
    expected: null,
    handRaised: true,
    name: "leaves a muted participant called 'Lower hand' alone, since nothing tells",
    person: LOWER,
  },
  // Rows without Profile.
  {
    buttons: [LOWER, 'Mute', VIDEO, MORE],
    expected: UNMUTED_HAND_UP,
    handRaised: true,
    name: 'reads a row without Profile, with the hand up',
  },
  {
    buttons: [LOWER, ASK, MORE],
    expected: MUTED_HAND_UP,
    handRaised: true,
    name: 'reads a row without Profile, muted with the hand up and no video button',
  },
  {
    buttons: [ASK, VIDEO, MORE],
    expected: rowLayout({ AskToUnmuteTitle: ASK, Mic: ASK }),
    handRaised: false,
    name: 'reads a row without Profile, muted with the hand down',
  },
  {
    buttons: ['Something', LOWER, 'Mute', VIDEO, MORE],
    expected: null,
    handRaised: true,
    name: "leaves a row alone when the extra button doesn't name the person",
  },
];

const PARTICIPANT_MASK_PROBE = String.raw`
param([string]$Interop, [string]$Source, [string]$Cases, [string]$Out)
$ErrorActionPreference = 'Stop'
[Reflection.Assembly]::LoadFrom($Interop) | Out-Null
Add-Type -Path $Source -ReferencedAssemblies $Interop, 'System.Web.Extensions', 'WindowsBase'
$json = New-Object System.Web.Script.Serialization.JavaScriptSerializer
$outputs = New-Object System.Collections.ArrayList
foreach ($case in $json.DeserializeObject([IO.File]::ReadAllText($Cases, [Text.Encoding]::UTF8))) {
  [void]$outputs.Add([M3.ZoomHelper.Helper]::MaskParticipantName([string]$case['text'], [string]$case['name']))
}
[IO.File]::WriteAllText($Out, $json.Serialize($outputs), (New-Object Text.UTF8Encoding $false))
`;
const PARTICIPANT_MASK_CASES = [
  {
    expected: 'Spusti roko, [participant]',
    name: 'Občina Novo mesto',
    text: 'Spusti roko, Občina Novo mesto',
  },
  // In any case, accented letters included.
  {
    expected: 'Vklopi zvok za [participant]',
    name: 'Občina Novo mesto',
    text: 'Vklopi zvok za OBČINA NOVO MESTO',
  },
  // A name with regular expression characters is taken as it is.
  {
    expected: 'Lower hand, [participant]',
    name: 'Ann (phone) +1',
    text: 'Lower hand, Ann (phone) +1',
  },
  { expected: 'Več', name: 'Občina Novo mesto', text: 'Več' },
  // Long numbers are masked too, as in every report.
  { expected: 'Call [number]', name: 'Ann', text: 'Call 555 123 4567' },
  { expected: 'Lower hand', name: '', text: 'Lower hand' },
];

// --- Zoom's version --------------------------------------------------------
const SUSPENDED_FAKE_ZOOMS = 5;

// Starts $Fake (a Zoom.exe) once running and SUSPENDED_FAKE_ZOOMS times
// suspended, then writes to $Out how many of the suspended ones couldn't be
// read (all, or the test proves nothing) and the version the helper reads.
// Ends them all.
const VERSION_PROBE = String.raw`
param([string]$Interop, [string]$Source, [string]$Fake, [string]$Out)
$ErrorActionPreference = 'Stop'
[Reflection.Assembly]::LoadFrom($Interop) | Out-Null
Add-Type -Path $Source -ReferencedAssemblies $Interop, 'System.Web.Extensions', 'WindowsBase'
Add-Type -AssemblyName System.Web.Extensions
Add-Type -TypeDefinition @'
using System;
using System.Runtime.InteropServices;
public static class SuspendedProcess {
    [StructLayout(LayoutKind.Sequential, CharSet = CharSet.Unicode)]
    struct StartupInfo { public int cb; public string reserved, desktop, title; public int x, y, xSize, ySize, xCountChars, yCountChars, fillAttribute, flags; public short showWindow, reserved2; public IntPtr reserved3, stdIn, stdOut, stdErr; }
    [StructLayout(LayoutKind.Sequential)]
    public struct Info { public IntPtr process, thread; public int pid, tid; }
    [DllImport("kernel32.dll", CharSet = CharSet.Unicode, SetLastError = true)]
    static extern bool CreateProcess(string app, string cmd, IntPtr pa, IntPtr ta, bool inherit, uint flags, IntPtr env, string dir, ref StartupInfo si, out Info pi);
    [DllImport("kernel32.dll")] public static extern bool TerminateProcess(IntPtr process, uint code);
    [DllImport("kernel32.dll")] public static extern bool CloseHandle(IntPtr handle);
    // CREATE_SUSPENDED | CREATE_NO_WINDOW
    public static Info Start(string exe) {
        var si = new StartupInfo(); si.cb = Marshal.SizeOf(si);
        Info pi;
        if (!CreateProcess(exe, "\"" + exe + "\" -n 1 127.0.0.1", IntPtr.Zero, IntPtr.Zero, false, 0x08000004, IntPtr.Zero, null, ref si, out pi)) throw new System.ComponentModel.Win32Exception();
        return pi;
    }
    public static bool CanRead(int pid) {
        try { using (var p = System.Diagnostics.Process.GetProcessById(pid)) return p.MainModule != null; }
        catch (Exception) { return false; }
    }
}
'@
$running = Start-Process -FilePath $Fake -ArgumentList '-n', '120', '127.0.0.1' -WindowStyle Hidden -PassThru
$suspended = @()
try {
  for ($i = 0; $i -lt ${SUSPENDED_FAKE_ZOOMS}; $i++) { $suspended += [SuspendedProcess]::Start($Fake) }
  $unreadable = 0
  foreach ($info in $suspended) { if (-not [SuspendedProcess]::CanRead($info.pid)) { $unreadable++ } }
  $json = New-Object System.Web.Script.Serialization.JavaScriptSerializer
  $result = @{ unreadable = $unreadable; version = [M3.ZoomHelper.Helper]::ZoomVersion() }
  [IO.File]::WriteAllText($Out, $json.Serialize($result), (New-Object Text.UTF8Encoding $false))
} finally {
  foreach ($info in $suspended) {
    [void][SuspendedProcess]::TerminateProcess($info.process, 1)
    [void][SuspendedProcess]::CloseHandle($info.thread)
    [void][SuspendedProcess]::CloseHandle($info.process)
  }
  Stop-Process -Id $running.Id -Force -ErrorAction SilentlyContinue
}
`;

/** Runs PowerShell to the end: its exit code and what it wrote to stderr. */
const runPowerShell = (args: string[]) =>
  new Promise<{ code: null | number; stderr: string }>((resolve) => {
    const child = spawn(
      'powershell.exe',
      ['-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass', ...args],
      { windowsHide: true },
    );
    let stderr = '';
    child.stderr.on('data', (chunk: Buffer) => {
      stderr += chunk.toString('utf8');
    });
    child.on('exit', (code) => resolve({ code, stderr }));
  });

/** Talks to the helper directly, to send what ZoomHelperProcess never would. */
const rawSession = async (cacheDir: string, lines: string[]) => {
  const child = spawn(
    'powershell.exe',
    [
      '-NoProfile',
      '-NonInteractive',
      '-ExecutionPolicy',
      'Bypass',
      '-File',
      SCRIPT,
      '-CacheDir',
      cacheDir,
    ],
    { windowsHide: true },
  );
  const replies: Record<string, unknown>[] = [];
  const done = new Promise<void>((resolve) => {
    createInterface({ input: child.stdout }).on('line', (line) => {
      replies.push(JSON.parse(line) as Record<string, unknown>);
    });
    child.on('exit', () => resolve());
  });
  for (const line of lines) child.stdin.write(`${line}\n`, 'utf8');
  child.stdin.end();
  await done;
  return replies;
};

describe.runIf(process.platform === 'win32')(
  'Zoom helper (real PowerShell)',
  () => {
    const cacheDir = mkdtempSync(join(tmpdir(), 'm3-zoom-helper-test-'));
    const helpers: ZoomHelperProcess[] = [];

    const newHelper = (
      options: Partial<ConstructorParameters<typeof ZoomHelperProcess>[0]> = {},
    ) => {
      const helper = new ZoomHelperProcess({
        cacheDir,
        scriptPath: SCRIPT,
        ...options,
      });
      helpers.push(helper);
      return helper;
    };

    // Stopped helpers release the interop DLL once they've exited.
    const removeWhenReleased = (dir: string) =>
      rm(dir, {
        force: true,
        maxRetries: 20,
        recursive: true,
        retryDelay: 250,
      });

    afterAll(async () => {
      helpers.forEach((helper) => helper.stop());
      await removeWhenReleased(cacheDir);
    });

    // The interop generated by the first start, and when it was written.
    let interopPath = '';
    let interopWrittenAt = 0;

    it(
      'starts on a fresh computer, generating its UI Automation interop',
      async () => {
        const stages: string[] = [];
        const helper = newHelper({ onLog: (line) => stages.push(line) });
        const started = await helper.start();

        expect(started).toEqual({ ok: true });
        const [versionFolder] = readdirSync(cacheDir);
        expect(readdirSync(join(cacheDir, versionFolder ?? ''))).toEqual([
          'Interop.UIAutomationClient.dll',
        ]);
        interopPath = join(
          cacheDir,
          versionFolder ?? '',
          'Interop.UIAutomationClient.dll',
        );
        interopWrittenAt = statSync(interopPath).mtimeMs;
        // MMM-V2-3NY: each startup stage is logged, so one that hangs shows
        // where it stopped.
        await vi.waitFor(() =>
          expect(stages).toContain('[zoom-helper] starting Zoom helper'),
        );
        expect(stages).toEqual(
          expect.arrayContaining([
            '[zoom-helper] starting',
            '[zoom-helper] reading UI Automation version',
            '[zoom-helper] generating UI Automation interop',
            '[zoom-helper] saving UI Automation interop',
            '[zoom-helper] loading UI Automation interop',
            '[zoom-helper] compiling Zoom helper',
            '[zoom-helper] starting Zoom helper',
          ]),
        );
        helper.stop();
      },
      TIMEOUT,
    );

    // That it reuses the interop, rather than how long it takes: an absolute
    // time limit (15 s) failed in a busy full test run.
    it(
      'starts again from the cached interop, without generating it again',
      async () => {
        const helper = newHelper();
        expect(await helper.start()).toEqual({ ok: true });
        expect(statSync(interopPath).mtimeMs).toBe(interopWrittenAt);
        helper.stop();
      },
      TIMEOUT,
    );

    it(
      'keeps accented and non-Latin text intact both ways',
      async () => {
        const helper = newHelper();
        const text = 'Arrêter ma vidéo · Média M³ · Видео · 视频 · ビデオ';

        expect(await helper.request({ echo: text, type: 'ping' })).toEqual({
          echo: text,
          ok: true,
          version: 1,
        });
        helper.stop();
      },
      TIMEOUT,
    );

    it(
      'answers about the meeting whether or not Zoom is open',
      async () => {
        const helper = newHelper();
        const result = await helper.request({ type: 'meeting' });

        expect(result.ok).toBe(true);
        expect(typeof result.meeting?.found).toBe('boolean');
        expect(typeof result.meeting?.sharing).toBe('boolean');
        helper.stop();
      },
      TIMEOUT,
    );

    it(
      'peeks at who is in the meeting whether or not Zoom is open, opening nothing',
      async () => {
        const helper = newHelper();
        const result = await helper.request({
          peek: true,
          type: 'participants',
        });

        // Without Zoom's participants panel open, there's nothing to read.
        expect(result.ok).toBe(true);
        expect(
          result.participants === undefined ||
            Array.isArray(result.participants),
        ).toBe(true);
        helper.stop();
      },
      TIMEOUT,
    );

    it(
      'describes what Zoom shows whether or not Zoom is open',
      async () => {
        const helper = newHelper();
        const result = await helper.request({ type: 'snapshot' });

        expect(result.ok).toBe(true);
        expect(result.snapshot?.error).toBeUndefined();
        expect(Array.isArray(result.snapshot?.windows)).toBe(true);
        expect(typeof result.snapshot?.windowControls).toBe('object');
        expect(typeof result.snapshot?.meeting).toBe('boolean');
        expect(typeof result.snapshot?.sharing).toBe('boolean');
        helper.stop();
      },
      TIMEOUT,
    );

    // Every visible Zoom window's visible controls and their text, on a
    // failed action's snapshot (MMM-V2-3NC, MMM-V2-3PT). Without Zoom open,
    // no window has controls to report.
    it(
      "attaches every visible Zoom window's controls to a failed action's snapshot",
      async () => {
        const [, reply] = await rawSession(cacheDir, [
          '{"id":1,"type":"set-mic","on":true,"onTitle":"Mute","offTitle":"Unmute"}',
        ]);
        const { error, ok, snapshot } = reply as {
          error?: string;
          ok?: boolean;
          snapshot?: { windowControls?: Record<string, string[]> };
        };

        expect(error).toBe('meeting-not-found');
        expect(ok).toBe(false);
        expect(typeof snapshot?.windowControls).toBe('object');
      },
      TIMEOUT,
    );

    it(
      'answers unknown commands and malformed lines without stopping',
      async () => {
        const replies = await rawSession(cacheDir, [
          '{"id":1,"type":"format-c-drive"}',
          'this is not JSON',
          '',
          '[1, 2, 3]',
          '{"id":"abc","type":"ping","echo":"still here"}',
        ]);

        expect(replies).toEqual([
          { ready: true, version: 1 },
          { error: 'unknown-command', id: 1, ok: false },
          { error: 'invalid-request', id: null, ok: false },
          { error: 'invalid-request', id: null, ok: false },
          { echo: 'still here', id: 'abc', ok: true, version: 1 },
        ]);
      },
      TIMEOUT,
    );

    // MMM-V2-3Q8: the error was the exception's message, in the Windows
    // language, so one failure split into an issue per language; and its
    // calls only reached Sentry in a console breadcrumb.
    it(
      'names an unexpected error by its type and code, with its message, calls and timing beside it',
      async () => {
        // A window handle that isn't a number: nothing expects that, and the
        // helper runs into it before it moves anything.
        const [, reply] = await rawSession(cacheDir, [
          '{"id":1,"type":"place-windows","m3":{"x":0,"y":0,"width":800,"height":600},"m3Handle":"abc"}',
        ]);
        const { detail, elapsedMs, snapshot } = reply as {
          detail?: string;
          elapsedMs?: number;
          snapshot?: Record<string, unknown>;
        };

        expect(reply).toMatchObject({
          error: 'unexpected:FormatException 0x80131537',
          id: 1,
          ok: false,
        });
        expect(detail).toMatch(/ in \S+ < Helper\.PlaceWindows < /);
        expect(typeof elapsedMs).toBe('number');
        expect(Array.isArray(snapshot?.windowsBefore)).toBe(true);
        expect(typeof snapshot?.snapshotMs).toBe('number');
        // Answered in so many milliseconds, didn't answer, or wasn't there.
        expect(snapshot).toHaveProperty('zoomAnswerMs');
      },
      TIMEOUT,
    );

    it(
      'reports a compile failure instead of hanging',
      async () => {
        const brokenDir = mkdtempSync(join(tmpdir(), 'm3-zoom-helper-broken-'));
        try {
          // The launcher with no C# source next to it can't compile anything.
          const brokenScript = join(brokenDir, 'zoom-helper.ps1');
          copyFileSync(SCRIPT, brokenScript);
          const helper = new ZoomHelperProcess({
            cacheDir,
            scriptPath: brokenScript,
          });
          helpers.push(helper);

          expect(await helper.start()).toMatchObject({
            error: 'helper-not-compiled',
            ok: false,
          });
        } finally {
          await removeWhenReleased(brokenDir);
        }
      },
      TIMEOUT,
    );

    /** The interop the helper generated, generated now if it isn't yet. */
    const findInterop = async () => {
      const find = () =>
        readdirSync(cacheDir)
          .map((folder) =>
            join(cacheDir, folder, 'Interop.UIAutomationClient.dll'),
          )
          .find((file) => existsSync(file));
      if (!find()) {
        const helper = newHelper();
        await helper.start();
        helper.stop();
      }
      return find();
    };

    // MMM-V2-3P9: one Zoom.exe that couldn't be read (just starting) left
    // M³'s reports without Zoom's version. Fake Zoom.exe
    // processes started suspended have no modules to read yet, every time.
    it(
      "reads Zoom's version past a Zoom process it can't read",
      async () => {
        const interop = await findInterop();
        const probeDir = mkdtempSync(join(tmpdir(), 'm3-zoom-helper-version-'));
        try {
          const fake = join(probeDir, 'Zoom.exe');
          copyFileSync(
            join(
              process.env.SystemRoot ?? 'C:\\Windows',
              'System32',
              'PING.EXE',
            ),
            fake,
          );
          const probe = join(probeDir, 'probe.ps1');
          const output = join(probeDir, 'version.json');
          writeFileSync(probe, VERSION_PROBE, 'utf8');
          const { code, stderr } = await runPowerShell([
            '-File',
            probe,
            '-Interop',
            interop ?? '',
            '-Source',
            SOURCE,
            '-Fake',
            fake,
            '-Out',
            output,
          ]);
          if (code !== 0) {
            throw new Error(`The probe exited with ${code}: ${stderr}`);
          }
          const result = JSON.parse(readFileSync(output, 'utf8')) as {
            unreadable: number;
            version: null | string;
          };

          expect(result.unreadable).toBe(SUSPENDED_FAKE_ZOOMS);
          expect(result.version).toMatch(/^\d+\.\d+/);
        } finally {
          await removeWhenReleased(probeDir);
        }
      },
      TIMEOUT,
    );

    it(
      "masks meeting IDs, passcodes and phone numbers in controls' text",
      async () => {
        const interop = await findInterop();
        const probeDir = mkdtempSync(join(tmpdir(), 'm3-zoom-helper-mask-'));
        try {
          const probe = join(probeDir, 'probe.ps1');
          const output = join(probeDir, 'masked.json');
          writeFileSync(probe, MASK_PROBE, 'utf8');
          const { code, stderr } = await runPowerShell([
            '-File',
            probe,
            '-Interop',
            interop ?? '',
            '-Source',
            SOURCE,
            '-Out',
            output,
          ]);
          if (code !== 0) {
            throw new Error(`The probe exited with ${code}: ${stderr}`);
          }

          expect(JSON.parse(readFileSync(output, 'utf8'))).toEqual([
            'Meeting ID: [number]',
            'Passcode: [number]',
            'Call +[number]',
            'Participants, open panel, 3 participants',
            'Couper le son, Alt+A',
          ]);
        } finally {
          await removeWhenReleased(probeDir);
        }
      },
      TIMEOUT,
    );

    it(
      "masks a participant's name in their row's buttons",
      async () => {
        const interop = await findInterop();
        const probeDir = mkdtempSync(
          join(tmpdir(), 'm3-zoom-helper-participant-'),
        );
        try {
          const probe = join(probeDir, 'probe.ps1');
          const cases = join(probeDir, 'cases.json');
          const output = join(probeDir, 'masked.json');
          writeFileSync(probe, PARTICIPANT_MASK_PROBE, 'utf8');
          writeFileSync(cases, JSON.stringify(PARTICIPANT_MASK_CASES), 'utf8');
          const { code, stderr } = await runPowerShell([
            '-File',
            probe,
            '-Interop',
            interop ?? '',
            '-Source',
            SOURCE,
            '-Cases',
            cases,
            '-Out',
            output,
          ]);
          if (code !== 0) {
            throw new Error(`The probe exited with ${code}: ${stderr}`);
          }

          expect(JSON.parse(readFileSync(output, 'utf8'))).toEqual(
            PARTICIPANT_MASK_CASES.map((c) => c.expected),
          );
        } finally {
          await removeWhenReleased(probeDir);
        }
      },
      TIMEOUT,
    );

    describe("a participant row's layout", () => {
      let layouts: (null | RowLayout)[] = [];

      // Compiles the helper's C# once for every row.
      beforeAll(async () => {
        const interop = await findInterop();
        const probeDir = mkdtempSync(join(tmpdir(), 'm3-zoom-helper-row-'));
        try {
          const probe = join(probeDir, 'probe.ps1');
          const cases = join(probeDir, 'cases.json');
          const output = join(probeDir, 'layouts.json');
          writeFileSync(probe, ROW_LAYOUT_PROBE, 'utf8');
          writeFileSync(
            cases,
            JSON.stringify(
              ROW_LAYOUT_SCENARIOS.map((scenario) => ({
                ask: scenario.ask ?? '',
                buttons: scenario.buttons,
                handRaised: scenario.handRaised,
                lowerHand: scenario.lowerHand ?? '',
                name: scenario.person ?? PERSON,
              })),
            ),
            'utf8',
          );
          const { code, stderr } = await runPowerShell([
            '-File',
            probe,
            '-Interop',
            interop ?? '',
            '-Source',
            SOURCE,
            '-Cases',
            cases,
            '-Out',
            output,
          ]);
          if (code !== 0) {
            throw new Error(`The probe exited with ${code}: ${stderr}`);
          }
          layouts = JSON.parse(
            readFileSync(output, 'utf8'),
          ) as (null | RowLayout)[];
        } finally {
          await removeWhenReleased(probeDir);
        }
      }, TIMEOUT);

      it.each(
        ROW_LAYOUT_SCENARIOS.map((scenario, index) => ({ ...scenario, index })),
      )('$name', ({ expected, index }) => {
        expect(layouts[index]).toEqual(expected);
      });
    });

    describe("Zoom's toolbar names", () => {
      let replies: ParticipantsReply[][] = [];
      let shareButtons: number[] = [];
      let joinAudioShown: boolean[] = [];
      let rowButtons: number[][] = [];

      // Compiles the helper's C# once for every scenario.
      beforeAll(async () => {
        const interop = await findInterop();
        if (!interop) {
          throw new Error(
            `No UI Automation interop in ${cacheDir}, which holds: ${readdirSync(cacheDir).join(', ') || 'nothing'}`,
          );
        }
        const probeDir = mkdtempSync(join(tmpdir(), 'm3-zoom-helper-names-'));
        try {
          const probe = join(probeDir, 'probe.ps1');
          const input = join(probeDir, 'scenarios.json');
          const output = join(probeDir, 'replies.json');
          const shareInput = join(probeDir, 'share-toolbars.json');
          const shareOutput = join(probeDir, 'share-buttons.json');
          const joinInput = join(probeDir, 'join-audio-toolbars.json');
          const joinOutput = join(probeDir, 'join-audio-shown.json');
          const rowsInput = join(probeDir, 'rows.json');
          const rowsOutput = join(probeDir, 'row-buttons.json');
          writeFileSync(
            rowsInput,
            JSON.stringify(ROW_BUTTONS_SCENARIOS.map(({ types }) => types)),
            'utf8',
          );
          writeFileSync(probe, NAMES_PROBE, 'utf8');
          writeFileSync(
            shareInput,
            JSON.stringify(SHARE_SCENARIOS.map(({ toolbar }) => toolbar)),
            'utf8',
          );
          writeFileSync(
            joinInput,
            JSON.stringify(
              SHARE_JOIN_AUDIO_SCENARIOS.map(({ joinAudio, toolbar }) => ({
                joinAudio,
                toolbar,
              })),
            ),
            'utf8',
          );
          writeFileSync(
            input,
            JSON.stringify(
              PARTICIPANTS_SCENARIOS.map(({ requests, saved, savedPanel }) => ({
                requests,
                saved,
                savedPanel: savedPanel ?? null,
              })),
            ),
            'utf8',
          );
          const { code, stderr } = await runPowerShell([
            '-File',
            probe,
            '-Interop',
            interop,
            '-Source',
            SOURCE,
            '-In',
            input,
            '-Out',
            output,
            '-ShareIn',
            shareInput,
            '-ShareOut',
            shareOutput,
            '-JoinIn',
            joinInput,
            '-JoinOut',
            joinOutput,
            '-RowsIn',
            rowsInput,
            '-RowsOut',
            rowsOutput,
          ]);
          if (code !== 0) {
            throw new Error(`The probe exited with ${code}: ${stderr}`);
          }
          replies = JSON.parse(
            readFileSync(output, 'utf8'),
          ) as ParticipantsReply[][];
          shareButtons = JSON.parse(
            readFileSync(shareOutput, 'utf8'),
          ) as number[];
          joinAudioShown = JSON.parse(
            readFileSync(joinOutput, 'utf8'),
          ) as boolean[];
          rowButtons = JSON.parse(
            readFileSync(rowsOutput, 'utf8'),
          ) as number[][];
        } finally {
          await removeWhenReleased(probeDir);
        }
      }, TIMEOUT);

      describe('the Participants button', () => {
        it.each(
          PARTICIPANTS_SCENARIOS.map((scenario, index) => ({
            ...scenario,
            index,
          })),
        )('$name', ({ expected, index }) => {
          expect(replies[index]).toEqual(expected);
        });
      });

      describe('the Share button, before its name is learned', () => {
        it.each(
          SHARE_SCENARIOS.map((scenario, index) => ({ ...scenario, index })),
        )('$name', ({ expected, index }) => {
          expect(shareButtons[index]).toBe(expected);
        });
      });

      describe("the buttons of a participant's row", () => {
        it.each(
          ROW_BUTTONS_SCENARIOS.map((scenario, index) => ({
            ...scenario,
            index,
          })),
        )('$name', ({ expected, index }) => {
          expect(rowButtons[index]).toEqual(expected);
        });
      });

      describe('the host microphone on the share toolbar', () => {
        it.each(
          SHARE_JOIN_AUDIO_SCENARIOS.map((scenario, index) => ({
            ...scenario,
            index,
          })),
        )('$name', ({ expected, index }) => {
          expect(joinAudioShown[index]).toBe(expected);
        });
      });
    });
  },
);
