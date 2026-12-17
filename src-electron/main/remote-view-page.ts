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
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover, shrink-to-fit=no">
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
  <section id="media" class="media" hidden>
    <div id="mediaTile" class="media__tile">
      <img id="mediaImg" class="media__img" alt="" hidden>
      <video id="mediaVideo" class="media__video" muted playsinline preload="auto" hidden></video>
      <div class="media__chips"><span id="mediaLive" class="chip"></span><span id="mediaBeta" class="chip chip--beta"></span></div>
      <div id="mediaPause" class="media__pause" hidden></div>
      <div id="mediaTap" class="media__tap" hidden></div>
    </div>
    <div class="media__info">
      <span id="mediaKind" class="media__kind"></span>
      <span id="mediaTitle" class="media__title"></span>
      <span id="mediaLeftWrap" class="media__left"><span id="mediaLeft"></span><small id="mediaLeftLabel"></small></span>
      <div id="mediaBar" class="media__bar"><span id="mediaPos"></span><div class="media__track"><i id="mediaFill"></i></div><span id="mediaDur"></span></div>
    </div>
  </section>
  <div id="timer" class="timer">
    <div id="label" class="label"></div>
    <div id="dial" class="dial">
      <svg class="dial__ring" aria-hidden="true" focusable="false" viewBox="-10 -10 120 120">
        <circle class="dial__track" cx="50" cy="50" fill="none" r="46"/>
        <circle id="ringProgress" class="dial__progress" cx="50" cy="50" fill="none" pathLength="100" r="46"/>
      </svg>
      <div class="dial__inner">
        <div id="eyebrow" class="eyebrow"></div>
        <div id="time" class="time"><span id="timeSign" class="time__sign"></span><span id="timeValue">--:--</span><span id="timeSeconds" class="time__seconds"></span><span id="timeEnd"></span></div>
      </div>
    </div>
    <div id="caption" class="caption"></div>
  </div>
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

// The CSS is written in viewport units, served with heights in dynamic ones
// (dvh, dvmin) where the browser has them: in a browser on an iPad, 100vh is
// the screen without the browser's toolbars, taller than what's shown, while
// 100dvh is what's shown. Older browsers keep vh.
const withShownViewport = (css: string) =>
  ':root { --vw: 1vw; --vh: 1vh; --vmin: 1vmin; } @supports (height: 1dvh) { :root { --vh: 1dvh; --vmin: 1dvmin; } }\n' +
  css.replaceAll(
    /(?<![\w.-])(\d+(?:\.\d+)?|\.\d+)(vh|vw|vmin)\b/g,
    (_, value: string, unit: string) => `calc(var(--${unit}) * ${value})`,
  );

export const PAGE_CSS = withShownViewport(`
html, body { height: 100%; margin: 0; overflow: hidden; }
/* Safari on iPad lays a page out wider than the screen (and scaled, or
   scrolling) when it thinks it overflows, and enlarges text it thinks is
   small: the page is made to fit the screen as it is (shrink-to-fit=no
   above), and nothing in it can stick out. */
html { -webkit-text-size-adjust: 100%; text-size-adjust: 100%; }
/* The classes below set display, which would otherwise beat the hidden attribute. */
[hidden] { display: none !important; }
body { background: #000; color: #fff; font-family: -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif; -webkit-user-select: none; user-select: none; overflow: hidden; }
/* Added to the home screen, the page goes under the status bar (and a notch
   or the home indicator): it keeps to the safe area. */
body { box-sizing: border-box; padding: env(safe-area-inset-top, 0px) env(safe-area-inset-right, 0px) env(safe-area-inset-bottom, 0px) env(safe-area-inset-left, 0px); }
/* The silent clip that holds the screen awake where Wake Lock isn't available.
   Chromium only takes its video wake lock for muted videos that are in view,
   so it covers the page at 1% opacity, where it can't be seen. */
.awake { height: 100%; inset: 0; object-fit: cover; opacity: .01; pointer-events: none; position: fixed; width: 100%; z-index: 1; }
.display { align-items: center; box-sizing: border-box; display: flex; flex-direction: column; gap: 2vh; height: 100%; justify-content: center; overflow: hidden; position: relative; transition: background-color 700ms ease, color 700ms ease, padding 300ms ease; }
/* As wide as the screen allows: the focus layout's ring is sized from it. */
.timer { align-items: center; display: flex; flex-direction: column; gap: 2vh; max-width: 100%; width: 100%; }
.label { font-size: clamp(1rem, 4vw, 3rem); font-weight: 600; letter-spacing: 0.04em; max-width: 94vw; opacity: 0.85; overflow: hidden; text-overflow: ellipsis; text-transform: uppercase; white-space: nowrap; }
.label:empty { display: none; }
.time { font-size: max(1rem, min(26vw, 40vh, calc(94vw / (var(--chars, 5) * .62)))); font-variant-numeric: tabular-nums; font-weight: 700; line-height: 1; white-space: nowrap; }
.time__sign { color: var(--ring, #ff453a); }
.time__sign:empty { display: none; }
/* Half as big, so raised by half the height of a digit (0.71em) for their
   tops to line up with those of the hours and minutes. */
.time__seconds { font-size: .5em; font-weight: 400; margin-left: .15em; opacity: .7; vertical-align: .71em; }
.time__seconds:empty { display: none; }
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

/* ---- Focus layout: a progress ring, and the raised hands beside it ----
   What's placed side by side across the screen goes by % of the display,
   not vw: on a phone held sideways, the display is the screen less the
   notch's safe area on both sides, so parts sized from the whole screen's
   width overlapped (the hands over the media). */
.clock { display: none; font-size: clamp(0.8rem, 2.4vh, 1.3rem); font-variant-numeric: tabular-nums; opacity: .7; position: absolute; right: 2.4%; top: 2.2vh; }
.display.focus .clock { display: block; }
.display.focus { padding: 4vh 4vw; }
.dial { display: block; position: relative; }
.dial__inner { align-items: center; display: flex; flex-direction: column; gap: 1.2vh; }
/* The ring fills 92 of the viewBox's 120 units, leaving the glow around it
   room to fade out instead of being cut off square at the SVG's edge. */
.dial__ring { display: none; height: 120%; inset: -10%; overflow: visible; position: absolute; transform: rotate(-90deg); width: 120%; }
.dial__track { stroke: rgba(255,255,255,.10); stroke-width: 5; }
.dial__progress { filter: drop-shadow(0 0 1.2vh var(--ring, #2ee6d6)); stroke: var(--ring, #2ee6d6); stroke-linecap: round; stroke-width: 5; transition: stroke 500ms ease, stroke-dasharray 200ms linear; }
.eyebrow { color: var(--ring, #ff453a); display: none; font-size: clamp(0.75rem, 2vh, 1.3rem); font-weight: 700; letter-spacing: .18em; text-transform: uppercase; }
.display.focus.is-active .eyebrow { display: block; }
.display.focus.is-active .dial { aspect-ratio: 1; display: grid; place-items: center; width: min(58vh, 100%); }
.display.focus.is-active .dial__ring { display: block; }
.display.focus.is-active .time { font-size: min(11vh, 17vw, calc(min(58vh, 92vw) * .8 / (var(--chars, 5) * .62))); }
.display.focus.is-active .caption { display: none; }
.display.focus .label { font-size: clamp(1.1rem, 4.6vh, 2.6rem); font-weight: 800; letter-spacing: 0; opacity: 1; text-transform: none; }
.display.focus.has-hands { padding-right: 36%; }
.display.has-hands .label { max-width: 100%; }
/* The time of day beside the raised hands fits the room left of them. */
.display.focus.has-hands:not(.is-active) .time { font-size: max(1rem, min(16vw, 40vh, calc(56vw / (var(--chars, 5) * .62)))); }
/* The classic layout with the list setting keeps its plain time, sized to the
   room left of the list. Its rules are kept apart from the focus layout's
   (:not(.focus)), so that neither outranks the other's portrait ones below. */
.display.has-hands:not(.focus) { padding: 0 36% 0 3%; }
.display.has-hands:not(.focus) .time { font-size: max(1rem, min(20vw, 40vh, calc(58vw / (var(--chars, 5) * .62)))); }
.hands { bottom: 3vh; display: flex; flex-direction: column; gap: 1.6vh; overflow: hidden; position: absolute; right: 2.4%; top: 7vh; width: 30%; }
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
  .display.focus.has-hands, .display.has-hands:not(.focus) { padding: 4vh 4vw 48vh; }
  .display.focus.has-hands:not(.is-active) .time, .display.has-hands:not(.focus) .time { font-size: max(1rem, min(26vw, 30vh, calc(88vw / (var(--chars, 5) * .62)))); }
  .hands { gap: 1.2vh; bottom: 2vh; height: 44vh; left: 2.4vw; right: 2.4vw; top: auto; width: auto; }
  .hand-banner { padding: 1vh 1vw; }
  .hand-banner__icon { height: 3.6vh; width: 3.6vh; }
  .hands__row { min-height: 5.2vh; }
  .hands__name { font-size: clamp(.9rem, 2.2vh, 1.6rem); }
}

/* ---- Media (beta): the media window's picture or video takes the main
   area; the timer becomes a card beside it (one line when hands are up too)
   and the hands go under it. Media alone takes the whole screen. ---- */
.display.focus.has-media { display: block; padding: 0; }
.display.has-media .clock { display: block; }
.display.has-media .caption { display: none; }
.media { box-sizing: border-box; display: flex; flex-direction: column; gap: 1.6vh; left: 3%; position: absolute; top: 8vh; width: 62%; }
.display.media-only .media { left: 50%; top: 50%; transform: translate(-50%, -50%); width: min(94%, calc((100vh - 28vh) * 16 / 9)); }
.media__tile { aspect-ratio: 16 / 9; background: #0a0a0a; border-radius: 1.4vmin; box-shadow: 0 0 0 1px rgba(255,255,255,.1); overflow: hidden; position: relative; width: 100%; }
.media__img, .media__video { display: block; height: 100%; object-fit: contain; width: 100%; }
/* Pan and zoom come twice a second at most: eased in between. */
.media__img { transition: transform .5s ease-out; }
.media__tile.is-paused .media__video { filter: brightness(.6); }
.media__chips { display: flex; flex-wrap: wrap; gap: .7vmin; left: 1.2vmin; position: absolute; top: 1.2vmin; }
.chip { align-items: center; background: rgba(0,0,0,.62); border-radius: 999px; color: #fff; display: inline-flex; font-size: clamp(.6rem, 1.6vmin, .95rem); font-weight: 800; gap: .45em; letter-spacing: .1em; line-height: 1; padding: .45em .8em; text-transform: uppercase; }
.chip--live::before { animation: livedot 1.6s ease-in-out infinite; background: #ff453a; border-radius: 50%; box-shadow: 0 0 .6em #ff453a; content: ''; height: .7em; width: .7em; }
@keyframes livedot { 50% { opacity: .35; } }
.chip--beta { background: rgba(18,14,38,.75); box-shadow: inset 0 0 0 1px currentColor; color: #b3a6ff; }
.media__pause { background: rgba(0,0,0,.5); border-radius: 50%; box-shadow: inset 0 0 0 .3vmin rgba(255,255,255,.85); height: 10vmin; left: 50%; position: absolute; top: 50%; transform: translate(-50%, -50%); width: 10vmin; }
.media__pause::before { background: linear-gradient(90deg, #fff 0 34%, transparent 34% 66%, #fff 66%); content: ''; height: 3.8vmin; left: 50%; position: absolute; top: 50%; transform: translate(-50%, -50%); width: 3.4vmin; }
/* The browser wouldn't start the video by itself (an iPhone or iPad in Low
   Power Mode): a tap anywhere does. */
.media__tap { align-items: center; background: rgba(0,0,0,.62); border-radius: 999px; box-shadow: inset 0 0 0 .3vmin rgba(255,255,255,.85); display: flex; font-size: clamp(.9rem, 3vmin, 1.6rem); font-weight: 800; gap: .6em; left: 50%; padding: .6em 1.2em; position: absolute; top: 50%; transform: translate(-50%, -50%); white-space: nowrap; }
.media__tap::before { border-bottom: .5em solid transparent; border-left: .8em solid #fff; border-top: .5em solid transparent; content: ''; }
.media__info { align-items: baseline; column-gap: 1.4vmin; display: grid; grid-template-areas: "kind title left" "bar bar bar"; grid-template-columns: auto minmax(0, 1fr) auto; row-gap: 1vmin; }
.media__kind { color: rgba(255,255,255,.55); font-size: clamp(.6rem, 1.8vmin, 1rem); font-weight: 800; grid-area: kind; letter-spacing: .14em; text-transform: uppercase; }
.media__title { font-size: clamp(.8rem, 2.7vmin, 1.5rem); font-weight: 700; grid-area: title; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.media__left { font-size: clamp(.9rem, 3.3vmin, 1.8rem); font-variant-numeric: tabular-nums; font-weight: 800; grid-area: left; white-space: nowrap; }
.media__left small { color: rgba(255,255,255,.55); font-size: .55em; font-weight: 700; letter-spacing: .1em; margin-left: .4em; text-transform: uppercase; }
.media__bar { align-items: center; color: rgba(255,255,255,.6); display: flex; font-size: clamp(.6rem, 1.9vmin, 1rem); font-variant-numeric: tabular-nums; gap: 1.2vmin; grid-area: bar; }
.media__track { background: rgba(255,255,255,.14); border-radius: 999px; flex: 1; height: .7vmin; overflow: hidden; }
.media__track i { background: #fff; display: block; height: 100%; width: 0; }
.display.has-media .timer { background: rgba(255,255,255,.045); border: 1px solid rgba(255,255,255,.09); border-radius: 1.8vmin; bottom: 3vh; box-sizing: border-box; justify-content: center; padding: 2vmin; position: absolute; right: 2.4%; top: 8vh; transition: background-color .4s, border-color .4s; width: 31%; }
.display.has-media:not(.is-active) .timer { display: none; }
.display.has-media.over .timer { background: rgba(255,69,58,.16); border-color: rgba(255,69,58,.9); }
/* The part's name keeps its line: on a phone, the card's height (below) was
   less than the name, the word above the time and the time, and the name
   was squeezed to nothing. The card grows the little it needs instead. */
.display.has-media .label { flex: none; font-size: clamp(.9rem, 3vh, 1.8rem); max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.display.has-media.focus.is-active .dial { width: min(24vw, 52vh); }
.display.has-media.focus.is-active .time { font-size: min(9vh, 5.4vw, calc(min(24vw, 52vh) * .8 / (var(--chars, 5) * .62))); }
.display.has-media.compact .timer { bottom: auto; gap: .8vh; min-height: 20vh; }
.display.has-media.compact .dial__ring { display: none; }
.display.has-media.focus.is-active.compact .dial { aspect-ratio: auto; display: block; width: auto; }
.display.has-media.focus.is-active.compact .time { font-size: min(8vh, 5vw); }
.display.has-media .hands { top: 8vh; }
.display.has-media.is-active.has-hands .hands { top: 30vh; }
/* A phone held sideways has no room in that card for the word above the
   time too: overtime still shows (the card turns red, a + before the time),
   and so does a pause (the time blinks). */
@media (orientation: landscape) and (max-height: 500px) {
  .display.has-media.compact .eyebrow { display: none; }
}
.display.glow::after { animation: glow 1s ease-in-out infinite; box-shadow: inset 0 0 0 .7vmin #ffd60a, inset 0 0 8vmin rgba(255,214,10,.45); content: ''; inset: 0; pointer-events: none; position: absolute; }
@keyframes glow { 0%, 100% { opacity: 1; } 50% { opacity: .2; } }
/* A song, or what the device can't play: one line at the top, over the
   usual layout. */
.media.media--strip { left: 3%; right: 16%; top: 2vh; width: auto; }
.media--strip .media__bar { display: none; }
@media (orientation: portrait) {
  .media { left: 3vw; top: 6vh; width: 94vw; }
  .media.media--strip { right: 3vw; top: 6vh; width: auto; }
  .display.media-only .media { left: 3vw; top: 50%; transform: translateY(-50%); width: 94vw; }
  .display.has-media .timer { bottom: 2vh; left: 3vw; right: 3vw; top: calc(6vh + 52.9vw + 11vh); width: auto; }
  .display.has-media.compact .timer { bottom: auto; min-height: 15vh; }
  .display.has-media.focus.is-active.compact .time { font-size: min(7vh, 12vw); }
  .display.has-media.focus.is-active .dial { width: min(56vw, 28vh); }
  .display.has-media.focus.is-active .time { font-size: min(7vh, 11vw, calc(min(56vw, 28vh) * .8 / (var(--chars, 5) * .62))); }
  .display.has-media .hands { bottom: 2vh; height: auto; left: 3vw; right: 3vw; top: calc(6vh + 52.9vw + 11vh); width: auto; }
  .display.has-media.is-active.has-hands .hands { top: calc(6vh + 52.9vw + 28vh); }
}
/* A tablet held upright has room under the media: a bigger ring, and with
   hands up, the timer's card and the hands side by side rather than a
   one-line timer above them. */
@media (orientation: portrait) and (min-aspect-ratio: 3/5) {
  /* The card's height (what the media leaves), less its padding and the
     part's name above the ring. */
  .display.has-media { --dial-room: calc(72vh - 52.9vw - 4vmin); }
  .display.has-media.focus.is-active .dial { width: min(56vw, var(--dial-room)); }
  .display.has-media.focus.is-active .time { font-size: min(8vh, 11vw, calc(min(56vw, var(--dial-room)) * .8 / (var(--chars, 5) * .62))); }
  .display.has-media.compact .timer { bottom: 2vh; height: auto; right: 51.5vw; }
  .display.has-media.compact .dial__ring { display: block; }
  .display.has-media.focus.is-active.compact .dial { aspect-ratio: 1; display: grid; width: min(38vw, var(--dial-room)); }
  .display.has-media.focus.is-active.compact .time { font-size: min(7vh, calc(min(38vw, var(--dial-room)) * .8 / (var(--chars, 5) * .62))); }
  .display.has-media.is-active.has-hands .hands { left: 51.5vw; top: calc(6vh + 52.9vw + 11vh); }
}

/* ---- Pairing: what a device sees until it's paired ---- */
.pair { align-items: center; box-sizing: border-box; display: flex; flex-direction: column; gap: 2.6vmin; height: 100%; justify-content: center; overflow-x: hidden; padding: 4vmin; position: relative; text-align: center; z-index: 2; }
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
`);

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
    end: document.getElementById('timeEnd'),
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
    seconds: document.getElementById('timeSeconds'),
    sign: document.getElementById('timeSign'),
    status: document.getElementById('status'),
    time: document.getElementById('time'),
    value: document.getElementById('timeValue')
  };
  var media = {
    bar: document.getElementById('mediaBar'),
    beta: document.getElementById('mediaBeta'),
    dur: document.getElementById('mediaDur'),
    fill: document.getElementById('mediaFill'),
    img: document.getElementById('mediaImg'),
    video: document.getElementById('mediaVideo'),
    kind: document.getElementById('mediaKind'),
    left: document.getElementById('mediaLeft'),
    leftLabel: document.getElementById('mediaLeftLabel'),
    leftWrap: document.getElementById('mediaLeftWrap'),
    live: document.getElementById('mediaLive'),
    pause: document.getElementById('mediaPause'),
    pos: document.getElementById('mediaPos'),
    root: document.getElementById('media'),
    tap: document.getElementById('mediaTap'),
    tile: document.getElementById('mediaTile'),
    title: document.getElementById('mediaTitle')
  };
  // When the latest data came in, by this device's clock.
  var dataAt = 0;
  // M3's clock as this device sees it (the two may differ): the offset from
  // the quickest of a few round trips to /api/clock, half of which is taken
  // as the way back. A video's position comes with when it was M3's (by
  // M3's clock), so whatever the network's delay, the device knows where M3
  // is now. Measured before the page connects (the data it gets then is
  // placed by it), when it's shown again (this device's clock may have been
  // set meanwhile) and every 5 minutes; after a slow round trip, whose
  // answer can be off by up to half of it, again 30 seconds later.
  var clockOffset = 0;
  var clockRtt = Infinity;
  var clockSyncing = false;
  var clockTimer = null;
  var clockWaiting = [];
  var CLOCK_SAMPLES = 5;
  var CLOCK_EVERY_MS = 300000;
  var CLOCK_RETRY_MS = 30000;
  var CLOCK_GOOD_RTT_MS = 100;
  media.video.muted = true;

  function m3Now() { return Date.now() + clockOffset; }
  // The time of day M3 goes by: not its computer's when that clock is off.
  function timeOfDay() { return new Date(m3Now() + ((data && data.clockCorrectionMs) || 0)); }
  function syncClock(done) {
    if (done) clockWaiting.push(done);
    if (clockSyncing) return;
    clockSyncing = true;
    clearTimeout(clockTimer);
    var left = CLOCK_SAMPLES;
    var best = Infinity;
    var bestOffset = 0;
    function finish() {
      clockSyncing = false;
      // A measure as good as the last replaces it, and so does one the last
      // doesn't fit (a clock was set meanwhile).
      if (best !== Infinity && (best <= clockRtt || Math.abs(bestOffset - clockOffset) > best / 2)) {
        clockOffset = bestOffset;
        clockRtt = best;
      }
      clockTimer = setTimeout(function () {
        if (connected) syncClock();
      }, best <= CLOCK_GOOD_RTT_MS ? CLOCK_EVERY_MS : CLOCK_RETRY_MS);
      var waiting = clockWaiting;
      clockWaiting = [];
      if (!waiting.length) render();
      for (var i = 0; i < waiting.length; i++) waiting[i]();
    }
    function sample() {
      var sentAt = Date.now();
      fetch('/api/clock', { cache: 'no-store', credentials: 'same-origin' }).then(function (response) {
        return response.ok ? response.json() : null;
      }).then(function (answer) {
        var receivedAt = Date.now();
        var rtt = receivedAt - sentAt;
        if (answer && typeof answer.now === 'number' && rtt < best) {
          best = rtt;
          bestOffset = answer.now + rtt / 2 - receivedAt;
        }
      }).catch(function () { /* the next round */ }).then(function () {
        left -= 1;
        if (left > 0) setTimeout(sample, 100);
        else finish();
      });
    }
    sample();
  }

  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function formatCountdown(total) {
    var safe = Math.max(0, Math.floor(total));
    return pad(Math.floor(safe / 60)) + ':' + pad(safe % 60);
  }
  // The time of day as M3's timer window shows it: AM/PM and the seconds
  // each show unless turned off. AM/PM is left out by dropping that part of
  // the language's own format, wherever the language puts it. With smaller
  // seconds, they're apart from what comes before and after them, without the
  // ":" between them and the minutes.
  function clockParts(date, smallSeconds) {
    var hour12 = !!(data && data.timerHourFormat === '12h');
    var options = { hour: hour12 ? 'numeric' : '2-digit', minute: '2-digit', hour12: hour12 };
    if (!data || data.timerClockShowSeconds !== false) options.second = '2-digit';
    var formatter;
    try { formatter = new Intl.DateTimeFormat((data && data.locale) || [], options); } catch (e) { formatter = new Intl.DateTimeFormat([], options); }
    if (!formatter.formatToParts) return { start: formatter.format(date), seconds: '', end: '' };
    var join = function (parts) { return parts.map(function (part) { return part.value; }).join(''); };
    var parts = formatter.formatToParts(date).filter(function (part) { return part.type !== 'dayPeriod' || !data || data.timerClockShowAmPm !== false; });
    var index = smallSeconds ? parts.map(function (part) { return part.type; }).indexOf('second') : -1;
    if (index < 1) return { start: join(parts).trim(), seconds: '', end: '' };
    return { start: join(parts.slice(0, index - 1)).trim(), seconds: parts[index].value, end: join(parts.slice(index + 1)).replace(/\s+$/, '') };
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
    if (overtime) return '#ff453a';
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
  // In the list layout (focus, media, or the setting that always uses the
  // list), the raised hands are listed beside the timer. Otherwise the
  // classic layout shows the big hand and names line.
  function renderHands(now, names, handsOn, listMode) {
    if (!listMode) {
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
  // ---- Media (beta) ----
  // The device plays the media window's picture or video itself, from the
  // one-time address M3 gives it, in step with M3: a picture as it's zoomed
  // and moved, a video (muted) at M3's position and speed, within its trim,
  // and again from its start on repeat. A song only shows its title and time
  // left.
  //
  // A playing video is kept in step without it showing: from a tenth of a
  // second off, it plays a little faster or slower (3, 6 or 10%, the least
  // that catches up within 4 seconds) until it's back in step; from half a
  // second off, it jumps, aimed where M3 will be once the jump is done. Its
  // speed changes, or it jumps, once a second at most, and it jumps every
  // 2.5 seconds at most (less and less often while jumps don't hold, on a
  // device too slow to keep up). When M3 starts, resumes or moves the video,
  // it jumps there at once from 0.15 s off. Paused, it shows M3's very frame.
  //
  // The media shown now (its one-time address), one this device can't play,
  // one it's loading again after it was lost on the way, and whether what's
  // shown needs loading again (once M3 is back).
  var shownSource = '';
  var failedSource = '';
  var retriedSource = '';
  var reloadNeeded = false;
  var PAUSED_TOLERANCE_S = 0.04;
  var STEER_FROM_S = 0.1;
  var STEER_UNTIL_S = 0.03;
  var STEER_STEPS = [0.03, 0.06, 0.1];
  var STEER_WITHIN_S = 4;
  var SEEK_FROM_S = 0.5;
  // M3's position moving this far between two messages: moved on M3.
  var MOVED_FROM_S = 0.5;
  var MOVED_SEEK_FROM_S = 0.15;
  var CHANGE_EVERY_MS = 1000;
  var SEEK_GAP_MS = 2500;
  var SEEK_GAP_MAX_MS = 20000;
  var SEEK_SETTLE_MS = 10000;
  var SEEK_LEAD_MAX_S = 3;
  // How often the video is checked (see the interval at the end).
  var CHECK_EVERY_S = 0.5;
  // M3's video this close to its end ends there: so does the device's.
  var END_S = 0.1;
  // The video's state (its file, paused or not, speed, trim and repeat) when
  // it was last brought in step, and whether M3 started, resumed or moved it
  // since.
  var syncedKey = '';
  var moved = true;
  // The change of speed being made (0.06: 6% faster), when the speed last
  // changed or the video last jumped, and the least time until the next jump.
  var steering = 0;
  var changedAt = 0;
  var seekedAt = 0;
  var seekGap = SEEK_GAP_MS;
  // The frame a paused video was moved to.
  var heldAt = -1;
  // How long a jump takes this device, until it plays on (measured as it
  // jumps): a playing video lands where M3 is once it's done.
  var seekLead = 0.15;
  var seekStartedAt = 0;
  var endTimer = null;
  // The browser won't start the video by itself (an iPhone or iPad in Low
  // Power Mode): a tap does.
  var needsTap = false;

  function startOf(item) { return item.start > 0 ? item.start : 0; }
  // Its (trimmed) end, or 0 while M3 doesn't know its length: the media
  // window hasn't read it yet, or can't. Unknown isn't over: such a video
  // plays on (an iPhone or iPad loads nothing until asked to play).
  function endOf(item) {
    var end = item.duration || 0;
    if (item.end > 0 && (!end || item.end < end)) end = item.end;
    return end;
  }
  function pastEnd(item, position, margin) {
    var end = endOf(item);
    return end > 0 && position >= end - margin;
  }
  function expectedPosition(item) {
    var at = typeof item.positionAt === 'number' ? item.positionAt : dataAt + clockOffset;
    var elapsed = item.paused ? 0 : Math.max(0, (m3Now() - at) / 1000) * (item.rate || 1);
    var position = item.position + elapsed;
    var start = startOf(item);
    var end = endOf(item);
    if (!end) return position;
    // On repeat, past its end, it's playing from its start again.
    if (item.loop && position > end && end - start > 0.5) return start + (position - end) % (end - start);
    return Math.min(position, end);
  }
  // M3's video moved (a seek there): the device follows at once.
  function noteMove(previous, next) {
    if (!previous || !next || next.kind !== 'video' || previous.source !== next.source) return;
    if (Math.abs(expectedPosition(next) - expectedPosition(previous)) > MOVED_FROM_S) moved = true;
  }
  function stopVideo() {
    clearTimeout(endTimer);
    steering = 0;
    media.video.pause();
    media.video.removeAttribute('src');
    media.video.load();
    media.video.hidden = true;
  }
  function clearMedia() {
    reloadNeeded = false;
    if (!shownSource) return;
    shownSource = '';
    media.img.removeAttribute('src');
    media.img.hidden = true;
    stopVideo();
  }
  function showSource(item) {
    if (!item.source) {
      clearMedia();
      return;
    }
    // Nothing loads while M3 is out of reach (it would only fail): what's
    // shown stays, and what needs loading loads once M3 is back.
    if (!connected || (item.source === shownSource && !reloadNeeded)) return;
    reloadNeeded = false;
    shownSource = item.source;
    syncedKey = '';
    if (item.kind === 'image') {
      stopVideo();
      // A new picture starts where M3 has it, not zooming out of the last.
      media.img.style.transition = 'none';
      showView(item);
      media.img.src = item.source;
      media.img.hidden = false;
      void media.img.offsetWidth;
      media.img.style.transition = '';
      return;
    }
    media.img.removeAttribute('src');
    media.img.hidden = true;
    steering = 0;
    media.video.src = item.source;
    media.video.hidden = false;
  }
  function showView(item) {
    var view = item.view || { x: 0, y: 0, zoom: 1 };
    media.img.style.transform = 'scale(' + view.zoom + ') translate(' + (view.x * 100) + '%, ' + (view.y * 100) + '%)';
  }
  // M3's speed, changed by the given step (0.06: 6% faster).
  function setSpeed(video, rate, step) {
    steering = step;
    var speed = rate * (1 + step);
    if (Math.abs(video.playbackRate - speed) > 0.0001) video.playbackRate = speed;
  }
  function seekTo(video, position, playing) {
    seekStartedAt = playing ? Date.now() : 0;
    var last = video.duration > 0 ? video.duration : Infinity;
    try { video.currentTime = Math.max(0, Math.min(position, last)); } catch (e) { /* not seekable yet */ }
  }
  // How long that jump took, until the video could play on: half of it goes
  // into the next jump's aim.
  function learnSeekLead() {
    if (!seekStartedAt) return;
    var took = (Date.now() - seekStartedAt) / 1000;
    seekStartedAt = 0;
    seekLead = Math.min(SEEK_LEAD_MAX_S, seekLead / 2 + took / 2);
  }
  function play(video) {
    if (!video.paused || video.ended) return;
    var playing;
    try { playing = video.play(); } catch (e) { return; }
    if (!playing || !playing.then) return;
    playing.then(function () {
      if (!needsTap) return;
      needsTap = false;
      render();
    }, function (error) {
      if (needsTap || !error || error.name !== 'NotAllowedError') return;
      needsTap = true;
      render();
    });
  }
  // At its end (or its trimmed end): it stays on its last frame there,
  // rather than starting again (unless on repeat).
  function isAtEnd(video, item) {
    return video.ended || (!item.loop && pastEnd(item, video.currentTime, 0.02));
  }
  // Paused, or at its end: M3's very frame, sought once for each.
  function holdFrame(video, position, rate) {
    if (!video.paused) video.pause();
    setSpeed(video, rate, 0);
    if (video.readyState < 1 || video.seeking || Math.abs(position - heldAt) < 0.001) return;
    heldAt = position;
    if (video.ended && position >= video.duration - PAUSED_TOLERANCE_S) return;
    if (Math.abs(video.currentTime - position) > PAUSED_TOLERANCE_S) seekTo(video, position, false);
  }
  // A jump, aimed where M3 will be once it's done.
  function jump(video, item, expected, rate, now) {
    setSpeed(video, rate, 0);
    changedAt = now;
    seekedAt = now;
    var target = expected + seekLead * rate;
    var end = endOf(item);
    seekTo(video, end ? Math.min(target, end) : target, true);
  }
  // The least step that catches up within 4 seconds (10% beyond).
  function stepFor(off, rate) {
    for (var i = 0; i < STEER_STEPS.length - 1; i++) {
      if (off / (STEER_STEPS[i] * rate) <= STEER_WITHIN_S) return STEER_STEPS[i];
    }
    return STEER_STEPS[STEER_STEPS.length - 1];
  }
  // A little faster or slower, until in step: within 0.03 s, or before the
  // next check would find it past M3 (or it's past already).
  function steer(video, drift, rate, now) {
    var off = Math.abs(drift);
    var toward = drift < 0 ? 1 : -1;
    var wanted = 0;
    if (steering) {
      var done = toward * steering < 0 || off < STEER_UNTIL_S || off < Math.abs(steering) * rate * CHECK_EVERY_S;
      if (!done) wanted = toward * Math.max(Math.abs(steering), stepFor(off, rate));
    } else if (off > STEER_FROM_S) {
      wanted = toward * stepFor(off, rate);
    }
    if (wanted === steering) return;
    // Back to M3's speed at once; any other change once a second at most.
    if (wanted && now - changedAt < CHANGE_EVERY_MS) return;
    changedAt = now;
    setSpeed(video, rate, wanted);
  }
  function correct(video, item, expected, rate) {
    var now = Date.now();
    // Ahead of M3 when positive.
    var drift = video.currentTime - expected;
    var off = Math.abs(drift);
    if (moved) {
      moved = false;
      if (off > MOVED_SEEK_FROM_S) {
        jump(video, item, expected, rate, now);
        return;
      }
    }
    if (off > SEEK_FROM_S && now - changedAt >= CHANGE_EVERY_MS && now - seekedAt >= seekGap) {
      // Jumps that don't hold come less and less often.
      seekGap = now - seekedAt < seekGap + SEEK_SETTLE_MS ? Math.min(seekGap * 2, SEEK_GAP_MAX_MS) : SEEK_GAP_MS;
      jump(video, item, expected, rate, now);
      return;
    }
    steer(video, drift, rate, now);
  }
  // A trimmed video stops (or starts again, on repeat) right at its trimmed
  // end, not at the next check.
  function watchEnd(item) {
    clearTimeout(endTimer);
    var video = media.video;
    if (video.paused || video.seeking || !(endOf(item) > 0)) return;
    var left = (endOf(item) - video.currentTime) / (video.playbackRate || 1);
    if (left < CHECK_EVERY_S * 2) endTimer = setTimeout(atEnd, Math.max(0, left * 1000));
  }
  function atEnd() {
    var item = data && data.media;
    var video = media.video;
    if (!item || item.kind !== 'video' || item.source !== shownSource || item.paused || video.seeking) return;
    if (!video.ended && !pastEnd(item, video.currentTime, 0.02)) {
      watchEnd(item);
      return;
    }
    if (!item.loop) {
      video.pause();
      return;
    }
    // On repeat: from its (trimmed) start again, as M3 does.
    seekTo(video, startOf(item), false);
    play(video);
  }
  function syncVideo(item) {
    var video = media.video;
    var rate = item.rate || 1;
    var key = [item.source, item.paused, rate, !!item.loop, startOf(item), endOf(item)].join('|');
    if (key !== syncedKey) {
      syncedKey = key;
      moved = true;
      heldAt = -1;
    }
    var expected = expectedPosition(item);
    if (item.paused) {
      holdFrame(video, expected, rate);
      return;
    }
    // M3's video ends: the device's stays on its last frame (it plays on to
    // it when it's nearly there).
    if (!item.loop && pastEnd(item, expected, END_S)) {
      if (video.paused || Math.abs(video.currentTime - expected) > SEEK_FROM_S) holdFrame(video, endOf(item), rate);
      else watchEnd(item);
      return;
    }
    heldAt = -1;
    // Not loaded yet: an iPhone or iPad only loads it once asked to play.
    if (video.readyState < 1) {
      play(video);
      return;
    }
    // Waiting for a tap: it stays where it is until then.
    if (needsTap && video.paused) return;
    // Nothing to correct mid-jump, or while it waits for more of the video.
    if (!video.seeking && (video.paused || video.readyState >= 3)) correct(video, item, expected, rate);
    if (!isAtEnd(video, item)) play(video);
    watchEnd(item);
  }
  media.video.addEventListener('seeked', function () {
    // It plays on at once, or once it has enough of the video.
    if (media.video.readyState >= 3) learnSeekLead();
    render();
  });
  media.video.addEventListener('canplay', function () {
    if (!media.video.seeking) learnSeekLead();
    render();
  });
  media.video.addEventListener('ended', atEnd);
  // Its length known, a new video catches up at once.
  media.video.addEventListener('loadedmetadata', function () {
    moved = true;
    render();
  });
  // A picture or video that didn't load. One this device can't play (a
  // format it doesn't know) has its title and time left only. One lost on
  // the way (M3 out of reach a moment) loads again once M3 is back, or at
  // once (just once) if it is.
  function onMediaError(event) {
    var element = event && event.target;
    if (!shownSource || (element && element.hidden)) return;
    var error = element === media.video ? media.video.error : null;
    var unplayable = !error || error.code === 3 || error.code === 4;
    if (connected && (unplayable || retriedSource === shownSource)) {
      failedSource = shownSource;
    } else {
      if (connected) retriedSource = shownSource;
      reloadNeeded = true;
    }
    render();
  }
  media.img.addEventListener('error', onMediaError);
  media.video.addEventListener('error', onMediaError);
  // A tap starts what the browser wouldn't start by itself.
  function playAfterTap() {
    if (!needsTap) return;
    needsTap = false;
    moved = true;
    var video = media.video;
    if (video.paused && !video.ended) {
      var playing = video.play();
      if (playing && playing.catch) playing.catch(function () {});
    }
    render();
  }
  document.addEventListener('click', playAfterTap);
  document.addEventListener('touchend', playAfterTap);

  function mediaKindText(item) {
    if (item.kind === 'image') return text.mediaImage || 'Image';
    if (item.kind === 'audio') return text.mediaAudio || 'Song';
    return text.mediaVideo || 'Video';
  }
  // What the device can show of the media: a song, or what can't be served
  // or played, only has its title and time left.
  function isPlayable(item) {
    return !!(item && item.source && item.source !== failedSource);
  }
  function renderMedia(item) {
    media.root.hidden = !item;
    if (!item) {
      clearMedia();
      return;
    }
    showSource(item);
    // Asked to play on M3, and about to: not shown as paused.
    var pausedVideo = item.kind === 'video' && item.paused && !item.starting;
    var playable = isPlayable(item);
    media.tile.hidden = !playable;
    setClass(media.root, 'media' + (playable ? '' : ' media--strip'));
    media.kind.textContent = mediaKindText(item);
    media.title.textContent = item.title || '';
    media.live.hidden = !pausedVideo;
    media.live.textContent = text.paused || 'Paused';
    media.beta.textContent = text.beta || 'Beta';
    setClass(media.tile, 'media__tile' + (pausedVideo ? ' is-paused' : ''));
    media.pause.hidden = !pausedVideo;
    media.tap.hidden = !(needsTap && playable && item.kind === 'video' && !item.paused);
    media.tap.textContent = text.tapToPlay || 'Tap to play';
    if (item.kind === 'image') showView(item);
    if (item.kind === 'video' && playable) syncVideo(item);
    var timed = item.kind !== 'image' && item.duration > 0;
    media.bar.hidden = !timed;
    media.leftWrap.hidden = !timed;
    if (!timed) return;
    // Within its trim, if it has one.
    var position = expectedPosition(item);
    var start = startOf(item);
    var end = endOf(item);
    media.pos.textContent = formatCountdown(position - start);
    media.dur.textContent = formatCountdown(end - start);
    media.left.textContent = '-' + formatCountdown(end - position);
    media.leftLabel.textContent = text.mediaLeft || 'left';
    media.fill.style.width = (end > start ? Math.max(0, Math.min(1, (position - start) / (end - start))) * 100 : 0) + '%';
  }

  function render() {
    if (el.display.hidden) return;
    var now = new Date(m3Now());
    // For the clock and the countdown, so they match M3's.
    var time = timeOfDay();
    var mediaItem = (data && data.media) || null;
    // The media layout is for a picture or video; a song's line goes over
    // the usual one.
    var hasMedia = isPlayable(mediaItem);
    // Media is always shown the focus layout's way.
    var focus = !!(data && data.focusLayout) || hasMedia;
    var running = !!(data && data.running);
    var countdown = running ? null : meetingCountdown(time);
    var active = running || countdown !== null;
    var names = (data && data.handAlertNames) || [];
    var handsOn = !!(data && data.handAlertActive);
    // Raised hands are listed beside the timer in the focus layout, with
    // media, or when the remote view is set to always use the list.
    var listHands = focus || !!(data && data.handsAsList);
    var showHands = listHands && (handsOn || names.length > 0);
    var overtime = running && typeof data.time === 'string' && data.time.charAt(0) === '-';
    var target = partTargetSeconds();
    var remaining = target - ((data && data.timerElapsedSeconds) || 0);
    var ringTotal = running ? target : (data && data.countdownMinutes ? data.countdownMinutes * 60 : 0);
    var ringRemaining = running ? remaining : (countdown || 0);
    // The screen stays black (see body), whatever the timer window's colors.
    var classes = 'display' + (focus ? ' focus' : '') + (active ? ' is-active' : '') + (showHands ? ' has-hands' : '');
    if (hasMedia) {
      classes += ' has-media';
      if (active && showHands) classes += ' compact';
      if (!active && !showHands) classes += ' media-only';
      if (overtime) classes += ' over';
      // A new hand: the whole frame glows, for someone watching the media.
      if (showHands && now.getTime() < flashUntil) classes += ' glow';
    }

    setClass(el.display, classes);
    el.display.style.setProperty('--ring', ringColor(overtime, ringRemaining, ringTotal));

    el.clock.hidden = !(focus && (active || hasMedia));
    el.clock.textContent = clockParts(time, false).start;

    var clock = null;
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
      clock = clockParts(time, !!(data && data.timerClockSmallSeconds));
      el.label.textContent = '';
      el.sign.textContent = '';
      el.value.textContent = clock.start;
      el.caption.textContent = '';
      el.eyebrow.textContent = '';
    }
    el.seconds.textContent = clock ? clock.seconds : '';
    el.end.textContent = clock ? clock.end : '';
    // The time's size fits its length to the width (see .time): the clock
    // with seconds and AM/PM is twice as long as a countdown. Smaller seconds
    // take half the room.
    el.time.style.setProperty('--chars', String(Math.max(1, (el.sign.textContent + el.value.textContent + el.end.textContent).length + el.seconds.textContent.length / 2)));

    var blink = running && (data.paused || (overtime && data.timerOvertimeAnimation));
    setClass(el.time, 'time' + (blink ? ' blink' : ''));

    var progress = 0;
    if (overtime) progress = 1;
    else if (ringTotal > 0) progress = Math.max(0, Math.min(1, ringRemaining / ringTotal));
    el.ring.style.opacity = ringTotal > 0 || overtime ? '1' : '0';
    el.ring.style.strokeDasharray = (progress * 100) + ' 100';

    renderHands(now, names, handsOn, listHands);
    renderMedia(mediaItem);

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
    clearMedia();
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

  // Which page this is (see pageBuildOf in remote-view.ts): once M3 serves
  // another (it was updated, or its language changed), this one reloads,
  // once per new page, so it can never loop.
  var BUILD = document.documentElement.getAttribute('data-build') || '';
  function isOutdated(session) {
    if (!BUILD || !session || !session.build || session.build === BUILD) return false;
    try {
      if (sessionStorage.getItem('m3-remote-view-build') === session.build) return false;
      sessionStorage.setItem('m3-remote-view-build', session.build);
    } catch (e) {
      return false;
    }
    location.reload();
    return true;
  }
  function checkBuild() {
    api('GET', '/api/session').then(isOutdated).catch(function () {});
  }
  // Back on screen (a home-screen app resumed, a tab shown again), or
  // brought back from the browser's page cache: perhaps another page now.
  window.addEventListener('pageshow', function (event) {
    if (event.persisted) location.reload();
  });

  // M3 out of reach (restarting, the Wi-Fi down): asked again until it
  // answers.
  var sessionRetry = null;
  function checkSession() {
    clearTimeout(sessionRetry);
    if (pair.success) return Promise.resolve();
    return api('GET', '/api/session').then(function (session) {
      if (isOutdated(session)) return;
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
      sessionRetry = setTimeout(checkSession, POLL_MS);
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

  // M3's clock first: the data the stream starts with (the last M3 sent)
  // is placed by it.
  var streamPending = false;
  // M3 says the stream is alive every 20 seconds: silent for 45, it's gone
  // (a device that slept, a network that dropped it without a word), and
  // the page connects again.
  var STREAM_SILENT_MS = 45000;
  var lastEventAt = 0;
  function connect() {
    if (source || streamPending) return;
    streamPending = true;
    syncClock(openStream);
  }
  function openStream() {
    streamPending = false;
    if (source) return;
    lastEventAt = Date.now();
    source = new EventSource('/events');
    source.onopen = function () {
      connected = true;
      lastEventAt = Date.now();
      // Back: what failed while M3 was out of reach is tried again.
      if (failedSource && failedSource === shownSource) reloadNeeded = true;
      failedSource = '';
      retriedSource = '';
      render();
    };
    source.onmessage = function (event) {
      var next;
      try { next = JSON.parse(event.data); } catch (e) { return; }
      connected = true;
      lastEventAt = Date.now();
      noteMove(data && data.media, next && next.media);
      data = next;
      dataAt = Date.now();
      keepAwake();
      render();
    };
    source.addEventListener('ping', function () {
      lastEventAt = Date.now();
    });
    source.onerror = dropStream;
  }
  // Still paired (M3 restarted, Wi-Fi blip)? Then it reconnects; if this
  // device was forgotten in M3, the pairing screen comes back. What's shown
  // stays meanwhile: a video plays on from what it has.
  function dropStream() {
    connected = false;
    if (source) source.close();
    source = null;
    render();
    clearTimeout(sessionRetry);
    sessionRetry = setTimeout(checkSession, 2000);
  }

  setInterval(render, CHECK_EVERY_S * 1000);
  setInterval(function () {
    if (source && Date.now() - lastEventAt > STREAM_SILENT_MS) dropStream();
  }, 5000);
  pairFromLink().then(function (paired) {
    if (!paired) checkSession();
  });

  // Keep the lectern's screen awake while the page is open, unless M3 says
  // not to (its Keep the screen on setting; the pairing screen, which has no
  // data yet, stays on). Browsers only expose the Wake Lock API to secure
  // pages, and the tablet opens this page over plain HTTP on the LAN; there,
  // a silent looping video holds the screen on, the technique browsers have
  // long used for exactly this.
  var awakeLock = null;
  var awakeVideo = document.getElementById('awake');
  var awakeVideoStarted = false;

  function awakeWanted() { return !data || data.keepAwake !== false; }

  function playAwakeVideo() {
    if (!awakeWanted() || !awakeVideo || !awakeVideoStarted || !awakeVideo.paused) return;
    var playing = awakeVideo.play();
    if (playing && playing.catch) playing.catch(function () {});
  }

  function startAwakeVideo() {
    if (!awakeVideo) return;
    if (!awakeVideoStarted) {
      awakeVideoStarted = true;
      awakeVideo.src = '/awake.mp4';
    }
    playAwakeVideo();
  }

  function letSleep() {
    if (awakeLock) {
      var lock = awakeLock;
      awakeLock = null;
      lock.release().catch(function () {});
    }
    if (awakeVideo && !awakeVideo.paused) awakeVideo.pause();
  }

  function keepAwake() {
    if (!awakeWanted()) {
      letSleep();
      return;
    }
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
    checkBuild();
    keepAwake();
    playAwakeVideo();
    // Back from sleep: a stream that died meanwhile is noticed now, and M3's
    // clock measured again (this device's may have been set meanwhile).
    if (source && Date.now() - lastEventAt > STREAM_SILENT_MS) dropStream();
    else if (connected) syncClock();
    // And the video in step at once (it may have been paused meanwhile).
    moved = true;
  });
  document.addEventListener('pointerdown', playAwakeVideo, { passive: true });
  keepAwake();
})();`;
