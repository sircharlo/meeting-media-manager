// The remote view's page (see remote-view.ts): its HTML, stylesheet and
// script, served as they are. Plain script, no build step, so older tablets
// run it too.

const HAND_PATH =
  'M22 58c-5 0-9-3-11-7L4 36c-1-3 1-6 4-6s4 2 5 4l4 8V12c0-2 2-4 4-4s4 2 4 4v18h2V7c0-2 2-4 4-4s4 2 4 4v23h2V10c0-2 2-4 4-4s4 2 4 4v20h2V17c0-2 2-4 4-4s4 2 4 4v27c0 8-6 14-14 14H22z';

// A two-second, 32x32 silent H.264 clip (1.5 KB), played hidden by the page
// when the Wake Lock API isn't available. Browsers only expose Wake Lock to
// secure pages, and the remote view is served over plain HTTP on the LAN, so
// on a tablet the video is what holds the screen awake.
export const AWAKE_VIDEO = Buffer.from(
  'AAAAIGZ0eXBpc29tAAACAGlzb21pc28yYXZjMW1wNDEAAAMxbW9vdgAAAGxtdmhkAAAAAAAAAAAAAAAAAAAD6AAAB9AAAQAAAQAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAlx0cmFrAAAAXHRraGQAAAADAAAAAAAAAAAAAAABAAAAAAAAB9AAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAABAAAAAACAAAAAgAAAAAAAkZWR0cwAAABxlbHN0AAAAAAAAAAEAAAfQAAAAAAABAAAAAAHUbWRpYQAAACBtZGhkAAAAAAAAAAAAAAAAAABAAAAAgABVxAAAAAAALWhkbHIAAAAAAAAAAHZpZGUAAAAAAAAAAAAAAABWaWRlb0hhbmRsZXIAAAABf21pbmYAAAAUdm1oZAAAAAEAAAAAAAAAAAAAACRkaW5mAAAAHGRyZWYAAAAAAAAAAQAAAAx1cmwgAAAAAQAAAT9zdGJsAAAAt3N0c2QAAAAAAAAAAQAAAKdhdmMxAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAACAAIABIAAAASAAAAAAAAAABFUxhdmM2MS4xOS4xMDEgbGlieDI2NAAAAAAAAAAAAAAAGP//AAAALWF2Y0MBQsAe/+EAFmdCwB7ZCWwEQAAAAwBAAAADAQPFi5IBAARoy4yyAAAAEHBhc3AAAAABAAAAAQAAABRidHJ0AAAAAAAAF3AAAArQAAAAGHN0dHMAAAAAAAAAAQAAAAQAACAAAAAAFHN0c3MAAAAAAAAAAQAAAAEAAAAcc3RzYwAAAAAAAAABAAAAAQAAAAQAAAABAAAAJHN0c3oAAAAAAAAAAAAAAAQAAAKWAAAACgAAAAoAAAAKAAAAFHN0Y28AAAAAAAAAAQAAA2EAAABhdWR0YQAAAFltZXRhAAAAAAAAACFoZGxyAAAAAAAAAABtZGlyYXBwbAAAAAAAAAAAAAAAACxpbHN0AAAAJKl0b28AAAAcZGF0YQAAAAEAAAAATGF2ZjYxLjcuMTAzAAAACGZyZWUAAAK8bWRhdAAAAn4GBf//etxF6b3m2Ui3lizYINkj7u94MjY0IC0gY29yZSAxNjUgcjMyMjNNIDA0ODBjYjAgLSBILjI2NC9NUEVHLTQgQVZDIGNvZGVjIC0gQ29weWxlZnQgMjAwMy0yMDI1IC0gaHR0cDovL3d3dy52aWRlb2xhbi5vcmcveDI2NC5odG1sIC0gb3B0aW9uczogY2FiYWM9MCByZWY9MyBkZWJsb2NrPTE6MDowIGFuYWx5c2U9MHgxOjB4MTExIG1lPWhleCBzdWJtZT03IHBzeT0xIHBzeV9yZD0xLjAwOjAuMDAgbWl4ZWRfcmVmPTEgbWVfcmFuZ2U9MTYgY2hyb21hX21lPTEgdHJlbGxpcz0xIDh4OGRjdD0wIGNxbT0wIGRlYWR6b25lPTIxLDExIGZhc3RfcHNraXA9MSBjaHJvbWFfcXBfb2Zmc2V0PS0yIHRocmVhZHM9MSBsb29rYWhlYWRfdGhyZWFkcz0xIHNsaWNlZF90aHJlYWRzPTAgbnI9MCBkZWNpbWF0ZT0xIGludGVybGFjZWQ9MCBibHVyYXlfY29tcGF0PTAgY29uc3RyYWluZWRfaW50cmE9MCBiZnJhbWVzPTAgd2VpZ2h0cD0wIGtleWludD0yNTAga2V5aW50X21pbj0yIHNjZW5lY3V0PTQwIGludHJhX3JlZnJlc2g9MCByY19sb29rYWhlYWQ9NDAgcmM9YWJyIG1idHJlZT0xIGJpdHJhdGU9NiByYXRldG9sPTEuMCBxY29tcD0wLjYwIHFwbWluPTAgcXBtYXg9NjkgcXBzdGVwPTQgaXBfcmF0aW89MS40MCBhcT0xOjEuMDAAgAAAABBliIQGf///D0UAAU9/J114AAAABkGaOA15YAAAAAZBmlQDXlgAAAAGQZpgGvLA',
  'base64',
);

const ICON_LOCK =
  '<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';

export const PAGE_HTML = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<title>Remote view - M³</title>
<link rel="stylesheet" href="/app.css">
</head>
<body>
<video id="awake" class="awake" aria-hidden="true" loop muted playsinline preload="none"></video>
<section id="pair" class="pair" hidden>
  <div id="pairIcon" class="pair__icon">${ICON_LOCK}</div>
  <h1 id="pairTitle" class="pair__title"></h1>
  <form id="pairForm" class="pair__form" autocomplete="off" hidden>
    <input id="pairCode" class="pair__code" aria-labelledby="pairTitle" autocomplete="one-time-code" inputmode="numeric" maxlength="7" placeholder="000 000" type="text">
  </form>
  <p id="pairMsg" class="pair__msg" role="status"></p>
  <p id="pairAlt" class="pair__alt"><span id="pairSpin" class="spin" hidden></span><span id="pairAltText"></span></p>
</section>
<main id="display" class="display" hidden>
  <div id="clock" class="clock" hidden></div>
  <div id="label" class="label"></div>
  <div id="dial" class="dial">
    <svg class="dial__ring" aria-hidden="true" focusable="false" viewBox="-10 -10 120 120">
      <circle class="dial__track" cx="50" cy="50" fill="none" r="46"/>
      <circle id="ringProgress" class="dial__progress" cx="50" cy="50" fill="none" pathLength="100" r="46"/>
    </svg>
    <div class="dial__inner">
      <div id="eyebrow" class="eyebrow"></div>
      <div id="time" class="time"><span id="timeSign" class="time__sign"></span><span id="timeValue">--:--</span></div>
    </div>
  </div>
  <div id="caption" class="caption"></div>
  <aside id="hands" class="hands" hidden>
    <div id="handBanner" class="hand-banner" role="status" hidden>
      <svg class="hand-banner__icon" aria-hidden="true" focusable="false" viewBox="0 0 64 64"><path d="${HAND_PATH}"/></svg>
      <span id="handBannerText" class="hand-banner__text"></span>
    </div>
    <div class="hands__header">
      <svg class="hands__icon" aria-hidden="true" focusable="false" viewBox="0 0 64 64"><path d="${HAND_PATH}"/></svg>
      <span id="handsTitle" class="hands__title"></span>
      <span id="handCount" class="hands__count" hidden></span>
    </div>
    <ol id="handList" class="hands__list"></ol>
    <div id="handMore" class="hands__more" hidden></div>
  </aside>
  <div id="hand" class="hand" hidden>
    <svg aria-hidden="true" focusable="false" viewBox="0 0 64 64"><path d="${HAND_PATH}"/></svg>
    <div id="handNames" class="hand-names"></div>
  </div>
  <div id="status" class="status" hidden></div>
</main>
<script src="/app.js"></script>
</body>
</html>`;

export const PAGE_CSS = `
html, body { height: 100%; margin: 0; }
/* The classes below set display, which would otherwise beat the hidden attribute. */
[hidden] { display: none !important; }
body { background: #000; color: #fff; font-family: -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif; -webkit-user-select: none; user-select: none; overflow: hidden; }
/* The silent clip that holds the screen awake where Wake Lock isn't available.
   Chromium only takes its video wake lock for muted videos that are in view,
   so it covers the page at 1% opacity, where it can't be seen. */
.awake { height: 100%; inset: 0; object-fit: cover; opacity: .01; pointer-events: none; position: fixed; width: 100%; z-index: 1; }
.display { align-items: center; box-sizing: border-box; display: flex; flex-direction: column; gap: 2vh; height: 100%; justify-content: center; position: relative; transition: background-color 700ms ease, color 700ms ease, padding 300ms ease; }
.label { font-size: clamp(1rem, 4vw, 3rem); font-weight: 600; letter-spacing: 0.04em; max-width: 94vw; opacity: 0.85; overflow: hidden; text-overflow: ellipsis; text-transform: uppercase; white-space: nowrap; }
.label:empty { display: none; }
.time { font-size: max(1rem, min(26vw, 40vh, calc(94vw / (var(--chars, 5) * .62)))); font-variant-numeric: tabular-nums; font-weight: 700; line-height: 1; white-space: nowrap; }
.time__sign { color: var(--ring, #ff453a); }
.time__sign:empty { display: none; }
.caption { font-size: clamp(0.9rem, 3vw, 2rem); opacity: 0.7; }
.caption:empty { display: none; }
.blink { animation: blink 2s infinite; }
@keyframes blink { 0%, 60% { opacity: 1; } 61%, 100% { opacity: 0.7; } }
.hand { align-items: center; display: flex; flex-direction: column; gap: 1vh; inset: 0; justify-content: center; pointer-events: none; position: absolute; }
.hand svg { animation: pulse 1.2s ease-in-out infinite; fill: #ffd60a; filter: drop-shadow(0 0 1.5vh rgba(0,0,0,.6)); height: min(45vh, 45vw); width: min(45vh, 45vw); }
.hand-names { background: rgba(0,0,0,.6); border-radius: 999px; color: #ffd60a; font-size: clamp(1rem, 4vh, 3rem); font-weight: bold; max-width: 90vw; overflow: hidden; padding: .3em 1em; text-overflow: ellipsis; white-space: nowrap; }
.hand-names:empty { display: none; }
@keyframes pulse { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: .75; transform: scale(.94); } }
.status { background: rgba(255,255,255,.12); border-radius: 999px; bottom: 2vh; font-size: clamp(0.8rem, 2.5vw, 1.2rem); left: 50%; padding: .4em 1.2em; position: absolute; transform: translateX(-50%); }

/* ---- Focus layout: a progress ring, and the raised hands beside it ---- */
.clock { display: none; font-size: clamp(0.8rem, 2.4vh, 1.3rem); font-variant-numeric: tabular-nums; opacity: .7; position: absolute; right: 2.4vw; top: 2.2vh; }
.display.focus .clock { display: block; }
.display.focus { padding: 4vh 4vw; }
.dial { display: block; position: relative; }
.dial__inner { align-items: center; display: flex; flex-direction: column; gap: 1.2vh; }
/* The ring fills 92 of the viewBox's 120 units, leaving the glow around it
   room to fade out instead of being cut off square at the SVG's edge. */
.dial__ring { display: none; height: 120%; inset: -10%; position: absolute; transform: rotate(-90deg); width: 120%; }
.dial__track { stroke: rgba(255,255,255,.10); stroke-width: 5; }
.dial__progress { filter: drop-shadow(0 0 1.2vh var(--ring, #2ee6d6)); stroke: var(--ring, #2ee6d6); stroke-linecap: round; stroke-width: 5; transition: stroke 500ms ease, stroke-dasharray 200ms linear; }
.eyebrow { color: var(--ring, #ff453a); display: none; font-size: clamp(0.75rem, 2vh, 1.3rem); font-weight: 700; letter-spacing: .18em; text-transform: uppercase; }
.display.focus.is-active .eyebrow { display: block; }
.display.focus.is-active .dial { aspect-ratio: 1; display: grid; place-items: center; width: min(58vh, 100%); }
.display.focus.is-active .dial__ring { display: block; }
.display.focus.is-active .time { font-size: min(11vh, 17vw, calc(min(58vh, 92vw) * .8 / (var(--chars, 5) * .62))); }
.display.focus.is-active .caption { display: none; }
.display.focus .label { font-size: clamp(1.1rem, 4.6vh, 2.6rem); font-weight: 800; letter-spacing: 0; opacity: 1; text-transform: none; }
.display.focus.has-hands { padding-right: calc(30vw + 6vw); }
.hands { bottom: 3vh; display: flex; flex-direction: column; gap: 1.6vh; overflow: hidden; position: absolute; right: 2.4vw; top: 7vh; width: 30vw; }
.hand-banner { align-items: center; background: rgba(255,214,10,.08); border: 2px solid #ffd60a; border-radius: 14px; box-shadow: 0 0 3vh rgba(255,214,10,.35), inset 0 0 3vh rgba(255,214,10,.12); color: #ffd60a; display: flex; gap: 1.2vw; justify-content: center; padding: 1.6vh 1vw; }
.hand-banner__icon { fill: currentColor; flex: none; height: 4.4vh; width: 4.4vh; }
.hand-banner__text { font-size: clamp(.9rem, 3vh, 2rem); font-weight: 800; letter-spacing: .14em; text-transform: uppercase; }
.hand-banner.flash { animation: banner-flash .55s steps(1, end) infinite; }
@keyframes banner-flash { 0%, 45% { opacity: 1; } 46%, 100% { opacity: .3; } }
.hands__header { align-items: center; display: flex; gap: .8vw; }
.hands__icon { fill: currentColor; flex: none; height: 3.4vh; width: 3.4vh; }
.hands__title { flex: 1; font-size: clamp(.9rem, 2.6vh, 1.6rem); font-weight: 700; }
.hands__count { align-items: center; background: #ffd60a; border-radius: 999px; color: #101820; display: flex; font-size: clamp(.8rem, 2vh, 1.2rem); font-weight: 800; height: 3.6vh; justify-content: center; min-width: 3.6vh; padding: 0 .5em; }
.hands__list { display: flex; flex-direction: column; gap: 1.2vh; list-style: none; margin: 0; overflow: hidden; padding: 0; }
.hands__row { align-items: center; background: rgba(255,255,255,.06); border: 1px solid transparent; border-radius: 12px; display: flex; gap: 1.2vw; min-height: 8.4vh; padding: 0 1.2vw; }
.hands__row--first { background: rgba(46,230,214,.10); border-color: #2ee6d6; }
.hands__index { border-right: 1px solid rgba(255,255,255,.14); color: #4fd1c5; flex: none; font-size: clamp(.8rem, 2.2vh, 1.3rem); font-weight: 800; letter-spacing: .08em; min-width: 2.4em; padding-right: 1.2vw; text-align: center; }
.hands__name { font-size: clamp(1rem, 3vh, 2rem); font-weight: 700; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.hands__more { color: rgba(255,255,255,.55); font-size: clamp(.8rem, 2.2vh, 1.3rem); font-weight: 700; text-align: center; }
@media (orientation: portrait) {
  .display.focus.is-active .dial { width: min(44vh, 100%); }
  .display.focus.has-hands { padding: 4vh 4vw 48vh; }
  .hands { gap: 1.2vh; bottom: 2vh; height: 44vh; left: 2.4vw; right: 2.4vw; top: auto; width: auto; }
  .hand-banner { padding: 1vh 1vw; }
  .hand-banner__icon { height: 3.6vh; width: 3.6vh; }
  .hands__row { min-height: 5.2vh; }
  .hands__name { font-size: clamp(.9rem, 2.2vh, 1.6rem); }
}

/* ---- Pairing: what a device sees until it's paired ---- */
.pair { align-items: center; box-sizing: border-box; display: flex; flex-direction: column; gap: 2.6vmin; height: 100%; justify-content: center; padding: 4vmin; position: relative; text-align: center; z-index: 2; }
.pair__icon { align-items: center; background: rgba(255,255,255,.06); border-radius: 50%; box-shadow: inset 0 0 0 .25vmin rgba(255,255,255,.18); display: flex; height: max(3rem, 11vmin); justify-content: center; width: max(3rem, 11vmin); }
.pair__icon svg { fill: none; height: 52%; stroke: currentColor; stroke-linecap: round; stroke-linejoin: round; stroke-width: 2; width: 52%; }
.pair__icon.ok { background: rgba(48,209,88,.14); box-shadow: inset 0 0 0 .3vmin #30d158; color: #30d158; }
.pair__icon.bad { background: rgba(255,69,58,.12); box-shadow: inset 0 0 0 .3vmin #ff453a; color: #ff453a; }
.pair__title { font-size: clamp(1.3rem, 5vmin, 3rem); font-weight: 800; margin: 0; }
.pair__form { margin: 0; }
.pair__code { background: rgba(255,255,255,.06); border: .3vmin solid rgba(255,255,255,.25); border-radius: 2vmin; box-sizing: border-box; color: #fff; font: 700 clamp(2rem, 10vmin, 6rem)/1.2 ui-monospace, "SF Mono", Menlo, Consolas, monospace; font-variant-numeric: tabular-nums; letter-spacing: .12em; max-width: 92vw; padding: .12em .2em .12em .32em; text-align: center; width: 6.4em; -webkit-user-select: text; user-select: text; }
.pair__code::placeholder { color: rgba(255,255,255,.18); }
.pair__code:focus { border-color: #2ee6d6; box-shadow: 0 0 3vmin rgba(46,230,214,.35); outline: none; }
.pair__code.bad { border-color: #ff453a; color: #ffb3ad; }
.pair__code:disabled { opacity: .35; }
.pair__msg { color: rgba(255,255,255,.75); font-size: clamp(.95rem, 3vmin, 1.6rem); margin: 0; max-width: 40em; }
.pair__msg.bad { color: #ff8f87; }
.pair__alt { align-items: center; color: rgba(255,255,255,.5); display: flex; font-size: clamp(.85rem, 2.4vmin, 1.3rem); gap: .6em; margin: 0; }
.spin { animation: spin 1s linear infinite; border: .18em solid rgba(255,255,255,.2); border-radius: 50%; border-top-color: #2ee6d6; flex: none; height: 1em; width: 1em; }
@keyframes spin { to { transform: rotate(360deg); } }
`;

export const PAGE_JS = String.raw`(function () {
  'use strict';
  var FLASH_MS = 3000;
  var MAX_HANDS = 4;
  var POLL_MS = 3000;
  var SUCCESS_MS = 1500;
  var data = null;
  var connected = false;
  var source = null;
  var flashUntil = 0;
  var previousNames = null;
  var renderedNamesKey = null;
  var text = {};
  try { text = JSON.parse(document.documentElement.getAttribute('data-text') || '{}'); } catch (e) { text = {}; }

  var el = {
    caption: document.getElementById('caption'),
    clock: document.getElementById('clock'),
    display: document.getElementById('display'),
    eyebrow: document.getElementById('eyebrow'),
    hand: document.getElementById('hand'),
    handBanner: document.getElementById('handBanner'),
    handBannerText: document.getElementById('handBannerText'),
    handCount: document.getElementById('handCount'),
    handList: document.getElementById('handList'),
    handMore: document.getElementById('handMore'),
    handNames: document.getElementById('handNames'),
    hands: document.getElementById('hands'),
    handsTitle: document.getElementById('handsTitle'),
    label: document.getElementById('label'),
    ring: document.getElementById('ringProgress'),
    sign: document.getElementById('timeSign'),
    status: document.getElementById('status'),
    time: document.getElementById('time'),
    value: document.getElementById('timeValue')
  };

  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function formatCountdown(total) {
    var safe = Math.max(0, Math.floor(total));
    return pad(Math.floor(safe / 60)) + ':' + pad(safe % 60);
  }
  function formatTime(date) {
    var options = { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: !!(data && data.timerHourFormat === '12h') };
    try { return date.toLocaleTimeString((data && data.locale) || [], options); } catch (e) { return date.toLocaleTimeString([], options); }
  }
  function parseTime(str, base) {
    var parts = String(str).split(':');
    var d = new Date(base);
    var h = parseInt(parts[0], 10), m = parseInt(parts[1], 10);
    if (isNaN(h) || isNaN(m)) return d;
    d.setHours(h, m, 0, 0);
    return d;
  }
  // Counts down to the meeting's start from the meeting schedule: it doesn't
  // need the meeting timer.
  function meetingCountdown(now) {
    var minutes = data && data.countdownMinutes;
    if (!minutes) return null;
    var today = now.getDay() === 0 ? 6 : now.getDay() - 1;
    var start = null;
    if (parseInt(data.mwDay || '-1', 10) === today && data.mwStartTime) start = data.mwStartTime;
    else if (parseInt(data.weDay || '-1', 10) === today && data.weStartTime) start = data.weStartTime;
    if (!start) return null;
    var meeting = parseTime(start, now);
    var minutesUntil = (meeting.getTime() - now.getTime()) / 60000;
    if (minutesUntil <= 0 || minutesUntil > minutes) return null;
    return Math.max(0, Math.floor((meeting.getTime() - now.getTime()) / 1000));
  }
  function partTargetSeconds() {
    return (data && (data.timerCountdownTargetSeconds || data.timerPartTargetSeconds)) || 0;
  }
  function ringColor(overtime, remaining, total) {
    if (overtime) return (data && data.timerOvertimeTextColor) || '#ff453a';
    if (total > 0 && remaining > 0 && remaining <= 60) return '#ffd60a';
    return '#2ee6d6';
  }
  function setClass(node, className) {
    if (node.className !== className) node.className = className;
  }
  function renderHandRows(names) {
    var visible = names.slice(0, MAX_HANDS);
    var html = '';
    for (var i = 0; i < visible.length; i++) {
      html += '<li class="hands__row' + (i === 0 ? ' hands__row--first' : '') + '">' +
        '<span class="hands__index">' + pad(i + 1) + '</span>' +
        '<span class="hands__name"></span></li>';
    }
    el.handList.innerHTML = html;
    var nameEls = el.handList.querySelectorAll('.hands__name');
    for (var j = 0; j < nameEls.length; j++) nameEls[j].textContent = visible[j];
  }
  function renderHands(now, names, handsOn) {
    if (!(data && data.focusLayout)) {
      el.hands.hidden = true;
      el.hand.hidden = !handsOn;
      el.handNames.textContent = handsOn && names.length ? names.join(' ' + String.fromCharCode(183) + ' ') : '';
      return;
    }

    el.hand.hidden = true;
    var isNewHand = previousNames !== null && names.some(function (name) { return previousNames.indexOf(name) === -1; });
    if (isNewHand) flashUntil = now.getTime() + FLASH_MS;
    previousNames = names.slice();

    el.hands.hidden = !handsOn;
    if (!handsOn) return;

    el.handBannerText.textContent = text.handRaised || 'Hand raised';
    el.handsTitle.textContent = text.raisedHands || 'Raised hands';
    var flashing = names.length === 0 || now.getTime() < flashUntil;
    el.handBanner.hidden = !flashing;
    if (flashing) {
      if (el.handBanner.className.indexOf('flash') === -1) el.handBanner.className = 'hand-banner flash';
    } else if (el.handBanner.className !== 'hand-banner') {
      el.handBanner.className = 'hand-banner';
    }

    var key = names.join('\n');
    if (key !== renderedNamesKey) {
      renderHandRows(names);
      renderedNamesKey = key;
    }
    el.handCount.hidden = names.length === 0;
    el.handCount.textContent = names.length > 0 ? String(names.length) : '';
    el.handMore.hidden = names.length <= MAX_HANDS;
    el.handMore.textContent = names.length > MAX_HANDS ? '+' + (names.length - MAX_HANDS) : '';
  }
  function render() {
    if (el.display.hidden) return;
    var now = new Date();
    var focus = !!(data && data.focusLayout);
    var running = !!(data && data.running);
    var countdown = running ? null : meetingCountdown(now);
    var active = running || countdown !== null;
    var names = (data && data.handAlertNames) || [];
    var handsOn = !!(data && data.handAlertActive);
    var showHands = focus && (handsOn || names.length > 0);
    var overtime = running && typeof data.time === 'string' && data.time.charAt(0) === '-';
    var target = partTargetSeconds();
    var remaining = target - ((data && data.timerElapsedSeconds) || 0);
    var ringTotal = running ? target : (data && data.countdownMinutes ? data.countdownMinutes * 60 : 0);
    var ringRemaining = running ? remaining : (countdown || 0);
    var useOvertime = overtime && data.timerOvertimeIndicator;

    setClass(el.display, 'display' + (focus ? ' focus' : '') + (active ? ' is-active' : '') + (showHands ? ' has-hands' : ''));
    el.display.style.backgroundColor = (useOvertime ? data.timerOvertimeBackgroundColor : data && data.timerBackgroundColor) || '#000';
    el.display.style.color = (useOvertime ? data.timerOvertimeTextColor : data && data.timerTextColor) || '#fff';
    el.display.style.setProperty('--ring', ringColor(overtime, ringRemaining, ringTotal));

    el.clock.hidden = !(focus && active);
    el.clock.textContent = formatTime(now);

    if (running) {
      var shown = data.time || '';
      var sign = '';
      // The focus layout reads overtime as a positive amount of extra time,
      // with the sign in its own (red) span, as in the design.
      if (overtime && focus) {
        sign = '+';
        shown = target > 0 ? formatCountdown(-remaining) : shown.replace('-', '');
      }
      el.label.textContent = data.timerCurrentPartLabel || '';
      el.sign.textContent = sign;
      el.value.textContent = shown;
      el.caption.textContent = data.paused ? (text.paused || '') : (data.mode === 'countup' ? (text.elapsed || '') : (text.remaining || ''));
      el.eyebrow.textContent = data.paused ? (text.paused || '') : overtime ? (text.overtime || '') : (data.mode === 'countup' ? (text.elapsed || '') : (text.remaining || ''));
    } else if (countdown !== null) {
      el.label.textContent = text.meetingStartsIn || '';
      el.sign.textContent = '';
      el.value.textContent = formatCountdown(countdown);
      el.caption.textContent = '';
      el.eyebrow.textContent = '';
    } else {
      el.label.textContent = '';
      el.sign.textContent = '';
      el.value.textContent = formatTime(now);
      el.caption.textContent = '';
      el.eyebrow.textContent = '';
    }
    // The time's size fits its length to the width (see .time): the clock
    // with seconds and AM/PM is twice as long as a countdown.
    el.time.style.setProperty('--chars', String(Math.max(1, (el.sign.textContent + el.value.textContent).length)));

    var blink = running && (data.paused || (overtime && data.timerOvertimeAnimation));
    setClass(el.time, 'time' + (blink ? ' blink' : ''));

    var progress = 0;
    if (overtime) progress = 1;
    else if (ringTotal > 0) progress = Math.max(0, Math.min(1, ringRemaining / ringTotal));
    el.ring.style.opacity = ringTotal > 0 || overtime ? '1' : '0';
    el.ring.style.strokeDasharray = (progress * 100) + ' 100';

    renderHands(now, names, handsOn);

    el.status.hidden = connected;
    el.status.textContent = connected ? '' : (text.reconnecting || 'Reconnecting...');
  }

  // ---- Pairing ----
  var ICONS = {
    cast: '<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>',
    lock: '<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
    ok: '<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    unlink: '<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24"><path d="M9 15l-2 2a3 3 0 0 1-4-4l3-3a3 3 0 0 1 4 0M15 9l2-2a3 3 0 0 1 4 4l-3 3a3 3 0 0 1-4 0M4 4l16 16"/></svg>'
  };
  var pairEl = {
    alt: document.getElementById('pairAltText'),
    code: document.getElementById('pairCode'),
    form: document.getElementById('pairForm'),
    icon: document.getElementById('pairIcon'),
    msg: document.getElementById('pairMsg'),
    root: document.getElementById('pair'),
    spin: document.getElementById('pairSpin'),
    title: document.getElementById('pairTitle')
  };
  // What the pairing screen shows: whether M3 shows a code (open), whether
  // this device was paired before and got forgotten (revoked), the last
  // answer to a code, and the short "Connected" moment.
  var pair = { busy: false, error: '', iconName: '', lockUntil: 0, open: false, paired: false, pollTimer: null, revoked: false, success: false, triesLeft: 0 };

  function t(key, fallback) { return text[key] || fallback; }

  function api(method, path, body) {
    var init = { cache: 'no-store', credentials: 'same-origin', headers: {}, method: method };
    if (body) {
      init.headers['Content-Type'] = 'application/json';
      init.body = JSON.stringify(body);
    }
    return fetch(path, init).then(function (response) {
      return response.json().catch(function () { return {}; });
    });
  }

  // Helps M3 name the device ("iPad, Safari"): iPads say they're Macs.
  function deviceHint() {
    var ua = navigator.userAgent || '';
    if (/iPad/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) return 'iPad';
    if (/iPhone/.test(ua)) return 'iPhone';
    if (/Android/.test(ua)) return /Mobile/.test(ua) ? 'Android phone' : 'Android tablet';
    return '';
  }

  function setIcon(name, className) {
    if (pair.iconName === name) return;
    pair.iconName = name;
    pairEl.icon.className = 'pair__icon' + (className ? ' ' + className : '');
    pairEl.icon.innerHTML = ICONS[name];
  }

  function pairMessage(locked) {
    if (pair.success) return t('pairRemembered', 'This device is remembered: no code next time.');
    if (locked) {
      var left = Math.ceil((pair.lockUntil - Date.now()) / 1000);
      return t('pairLocked', 'Too many tries. Try again in {time}.').replace('{time}', formatCountdown(left));
    }
    if (pair.error === 'wrong') {
      return t('pairWrong', 'That code didn’t match. Check M³ and try again: {count} tries left.').replace('{count}', String(pair.triesLeft));
    }
    if (pair.revoked) return t('pairRevoked', 'This device was forgotten in M³. Enter a new code to connect again.');
    if (pair.open) return t('pairCodeChanges', 'The code changes every minute.');
    return t('pairAsk', 'Ask the A/V operator for the code. In M³: Remote view, then Pair a device. It also shows by itself before each meeting.');
  }

  function pairTitle() {
    if (pair.success) return t('pairConnected', 'Connected to M³');
    if (pair.revoked) return t('pairRevokedTitle', 'Disconnected in M³');
    if (pair.open) return t('pairEnter', 'Enter the code shown in M³');
    return t('pairConnect', 'Connect to M³');
  }

  function renderPair() {
    var locked = pair.lockUntil > Date.now();
    if (pair.success) setIcon('ok', 'ok');
    else if (pair.revoked) setIcon('unlink', 'bad');
    else if (pair.open) setIcon('lock', '');
    else setIcon('cast', '');
    pairEl.title.textContent = pairTitle();
    pairEl.form.hidden = !pair.open || pair.success;
    pairEl.code.disabled = locked;
    pairEl.code.className = 'pair__code' + (pair.error === 'wrong' ? ' bad' : '');
    pairEl.msg.textContent = pairMessage(locked);
    pairEl.msg.className = 'pair__msg' + (locked || pair.error === 'wrong' ? ' bad' : '');
    pairEl.spin.hidden = pair.open || pair.success;
    pairEl.alt.textContent = pair.open
      ? t('pairScan', 'Or scan the QR code in M³ with this device’s camera.')
      : t('pairWaiting', 'This page asks for the code as soon as M³ shows it.');
    pairEl.alt.parentNode.hidden = pair.success;
  }

  function showPairing() {
    el.display.hidden = true;
    pairEl.root.hidden = false;
    renderPair();
    if (!pair.pollTimer) pair.pollTimer = setInterval(checkSession, POLL_MS);
  }

  function showDisplay() {
    if (pair.pollTimer) clearInterval(pair.pollTimer);
    pair.pollTimer = null;
    pairEl.root.hidden = true;
    el.display.hidden = false;
    render();
  }

  function checkSession() {
    if (pair.success) return Promise.resolve();
    return api('GET', '/api/session').then(function (session) {
      if (session.paired) {
        pair.paired = true;
        pair.revoked = false;
        showDisplay();
        if (!source) connect();
        return;
      }
      if (pair.paired) {
        pair.paired = false;
        pair.revoked = true;
        if (source) source.close();
        source = null;
      }
      var wasOpen = pair.open;
      pair.open = !!session.pairing;
      showPairing();
      if (pair.open && !wasOpen) {
        try { pairEl.code.focus(); } catch (e) { /* no keyboard */ }
      }
    }).catch(function () {
      connected = false;
      render();
    });
  }

  function onPaired() {
    pair.success = true;
    pair.error = '';
    pair.revoked = false;
    pairEl.code.value = '';
    pairEl.code.blur();
    showPairing();
    setTimeout(function () {
      pair.success = false;
      checkSession();
    }, SUCCESS_MS);
  }

  function onPairAnswer(answer) {
    if (answer.paired) {
      onPaired();
      return;
    }
    if (answer.error === 'closed') {
      pair.open = false;
      pair.error = '';
    } else if (answer.error === 'locked') {
      pair.error = 'locked';
      pair.lockUntil = Date.now() + (answer.retryAfterMs || 60000);
      pairEl.code.value = '';
    } else {
      pair.error = 'wrong';
      pair.triesLeft = answer.triesLeft || 0;
      pairEl.code.value = '';
    }
    renderPair();
  }

  function sendPairing(body) {
    if (pair.busy) return Promise.resolve();
    pair.busy = true;
    body.device = deviceHint();
    return api('POST', '/api/pair', body).then(onPairAnswer).catch(function () {
      pair.error = '';
      renderPair();
    }).then(function () {
      pair.busy = false;
    });
  }

  function codeDigits() { return pairEl.code.value.replace(/\D/g, '').slice(0, 6); }

  pairEl.code.addEventListener('input', function () {
    var digits = codeDigits();
    pairEl.code.value = digits.length > 3 ? digits.slice(0, 3) + ' ' + digits.slice(3) : digits;
    if (pair.error === 'wrong') {
      pair.error = '';
      renderPair();
    }
    if (digits.length === 6) sendPairing({ code: digits });
  });
  pairEl.form.addEventListener('submit', function (event) {
    event.preventDefault();
    var digits = codeDigits();
    if (digits.length === 6) sendPairing({ code: digits });
  });
  setInterval(function () {
    if (!pairEl.root.hidden && pair.lockUntil) renderPair();
  }, 1000);

  // The QR code's link carries a one-time key after the #: it pairs the
  // device without typing. It's taken off the address right away.
  function pairFromLink() {
    var match = /[#&]k=([\w-]{10,64})/.exec(location.hash || '');
    if (!match) return Promise.resolve(false);
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { /* old browser */ }
    return api('POST', '/api/pair', { device: deviceHint(), key: match[1] }).then(function (answer) {
      if (!answer.paired) return false;
      onPaired();
      return true;
    }).catch(function () { return false; });
  }

  function connect() {
    source = new EventSource('/events');
    source.onopen = function () { connected = true; render(); };
    source.onmessage = function (event) {
      try { data = JSON.parse(event.data); } catch (e) { return; }
      render();
    };
    source.onerror = function () {
      connected = false;
      render();
      if (source) source.close();
      source = null;
      // Still paired (M3 restarted, Wi-Fi blip)? Then it reconnects; if
      // this device was forgotten in M3, the pairing screen comes back.
      setTimeout(checkSession, 2000);
    };
  }

  setInterval(render, 500);
  pairFromLink().then(function (paired) {
    if (!paired) checkSession();
  });

  // Keep the lectern's screen awake while the page is open. Browsers only
  // expose the Wake Lock API to secure pages, and the tablet opens this page
  // over plain HTTP on the LAN; there, a silent looping video holds the screen
  // on, the technique browsers have long used for exactly this.
  var awakeLock = null;
  var awakeVideo = document.getElementById('awake');
  var awakeVideoStarted = false;

  function playAwakeVideo() {
    if (!awakeVideo || !awakeVideoStarted || !awakeVideo.paused) return;
    var playing = awakeVideo.play();
    if (playing && playing.catch) playing.catch(function () {});
  }

  function startAwakeVideo() {
    if (!awakeVideo || awakeVideoStarted) return;
    awakeVideoStarted = true;
    awakeVideo.src = '/awake.mp4';
    playAwakeVideo();
  }

  function keepAwake() {
    if (document.visibilityState !== 'visible') return;
    if (!navigator.wakeLock) {
      startAwakeVideo();
      return;
    }
    if (awakeLock) return;
    navigator.wakeLock.request('screen').then(function (lock) {
      awakeLock = lock;
      lock.addEventListener('release', function () {
        if (awakeLock === lock) awakeLock = null;
      });
    }).catch(function () {
      startAwakeVideo();
    });
  }

  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState !== 'visible') return;
    keepAwake();
    playAwakeVideo();
  });
  document.addEventListener('pointerdown', playAwakeVideo, { passive: true });
  keepAwake();
})();`;
