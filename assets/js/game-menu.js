/* Shared game menu and saved levels for every game under /play/.

   One small file, no dependencies. Load it before a game's own script:
     <script src="/assets/js/game-menu.js"></script>

   Then, inside the game:
     const menu = GameMenu.create({
       id: 'orbit',                       // save key, one per game
       title: 'Orbit',
       accent: '#7C3AED',                 // optional, button colour
       instructions: '<p>Tap to hop…</p>',// HTML shown under "How to play"
       mount: document.querySelector('header .right'), // optional: where the menu button goes
       startSlot: document.getElementById('start'),     // optional: title screen, gets a "Saved: Level 4 · Start over" line
       startButton: el,                   // optional, instead of startSlot on tight screens: relabelled "Continue · Level 4"
       isPlaying: () => state === 'playing',             // true while a run is live (menu then pauses it)
       pause(){ … }, resume(){ … },
       restart(){ … },                    // replay the current level
       start(level){ … },                 // start a run at this level (1 = from the beginning)
       levelName: n => 'Level ' + n,      // optional
       look: 'light',                     // optional: white button with an ink outline, for light pages
       saves: false, note: '…',           // optional: for a game with no levels to save (one run each time)
       exit: '/work/game/'                // optional
     });
     menu.save(level);   // call whenever a new level is reached
     menu.load();        // saved level, or 1

   Saves live in this browser (localStorage), so a returning player carries on where they left off
   on the same browser and device. Another browser or device starts fresh. "New game" clears it.

   The menu opens with the ☰ button, Esc or P. While it is open during play the game is paused,
   and switching tabs pauses too. Keys and taps never reach the game while the menu is open. */
(function () {
  'use strict';
  if (window.GameMenu) return;

  var CSS = '' +
    '.gm-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;height:34px;min-width:34px;padding:0 12px;border-radius:99px;' +
      'border:1px solid rgb(255 255 255/.22);background:rgb(10 12 20/.55);color:#fff;font:600 13px/1 system-ui,-apple-system,"Segoe UI",sans-serif;' +
      'cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}' +
    '.gm-btn:hover{border-color:rgb(255 255 255/.5)}' +
    '.gm-btn svg{width:16px;height:16px}' +
    '@media (max-width:480px){.gm-btn:not(.gm-float) span{display:none}.gm-btn:not(.gm-float){padding:0}}' +
    '.gm-float{position:fixed;z-index:60;top:max(12px,env(safe-area-inset-top,0px));right:max(12px,env(safe-area-inset-right,0px))}' +
    /* light look for the cream, hard-shadow Heist pages */
    '.gm-btn.gm-light{background:#fff;color:#1b1b2f;border:3px solid #1b1b2f;box-shadow:3px 3px 0 #1b1b2f;font-family:"Trebuchet MS",system-ui,sans-serif;font-weight:800}' +
    '.gm-btn.gm-light:active{transform:translate(2px,2px);box-shadow:1px 1px 0 #1b1b2f}' +
    '.gm-ov{position:fixed;inset:0;z-index:1000;display:flex;align-items:center;justify-content:center;padding:20px;' +
      'background:rgb(4 6 12/.72);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);opacity:0;pointer-events:none;transition:opacity .2s;' +
      'touch-action:manipulation;font:500 15px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif;color:#f1f1ee}' +
    '.gm-ov.on{opacity:1;pointer-events:auto}' +
    '.gm-card{width:min(380px,100%);max-height:calc(100% - 20px);overflow:auto;padding:24px 22px 20px;border-radius:22px;background:#12141c;' +
      'border:1px solid rgb(255 255 255/.12);box-shadow:0 24px 60px rgb(0 0 0/.5);text-align:center;transform:translateY(8px) scale(.98);transition:transform .2s}' +
    '.gm-ov.on .gm-card{transform:none}' +
    '.gm-k{font:700 11px/1 ui-monospace,"Geist Mono",monospace;letter-spacing:.18em;text-transform:uppercase;color:#9a9da4}' +
    '.gm-h{margin:8px 0 4px;font:700 28px/1.1 system-ui,-apple-system,"Segoe UI",sans-serif;letter-spacing:-.01em}' +
    '.gm-s{margin:0 0 16px;color:#9a9da4;font-size:14px}' +
    '.gm-list{display:grid;gap:8px}' +
    '.gm-list button,.gm-list a{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;padding:13px 16px;border-radius:14px;' +
      'border:1px solid rgb(255 255 255/.14);background:rgb(255 255 255/.05);color:#f1f1ee;font:600 15px/1.2 inherit;font-family:inherit;' +
      'text-decoration:none;cursor:pointer;touch-action:manipulation}' +
    '.gm-list button:hover,.gm-list a:hover,.gm-list button:focus-visible,.gm-list a:focus-visible{border-color:rgb(255 255 255/.45);outline:none}' +
    '.gm-list .gm-main{background:var(--gm-accent,#7C3AED);border-color:transparent;color:#fff}' +
    '.gm-list small{font-weight:500;opacity:.7}' +
    '.gm-how{text-align:left;font-size:14px;color:#d6d7db}' +
    '.gm-how p{margin:0 0 10px}.gm-how ul{margin:0 0 10px;padding-left:18px}.gm-how li{margin:0 0 6px}.gm-how b{color:#fff}' +
    '.gm-keys{margin-top:14px;font:500 12px ui-monospace,"Geist Mono",monospace;color:#9a9da4}' +
    '.gm-saved{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:4px 10px;font:500 13px/1.4 system-ui,-apple-system,sans-serif;opacity:.85}' +
    '.gm-saved b{font-weight:700}' +
    /* the extra line must never push a title screen off the top on small phones */
    '.gm-slot-host{overflow:auto;justify-content:safe center}' +
    '.gm-saved button{padding:0;border:0;background:none;color:inherit;font:inherit;text-decoration:underline;cursor:pointer;touch-action:manipulation;pointer-events:auto}';

  var MENU_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';

  var store = {
    get: function (k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
    del: function (k) { try { localStorage.removeItem(k); } catch (e) {} }
  };

  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function swallow(e) { e.stopPropagation(); }

  function create(o) {
    if (!document.getElementById('gm-css')) { var st = el('style'); st.id = 'gm-css'; st.textContent = CSS; document.head.appendChild(st); }
    var KEY = 'game-save:' + o.id;
    var name = o.levelName || function (n) { return 'Level ' + n; };
    var exit = o.exit || '/work/game/';
    var noop = function () {};
    var isPlaying = o.isPlaying || function () { return false; };
    var open = false, pausedByMenu = false, view = 'main';

    /* ---- button ---- */
    var btn = el('button', 'gm-btn' + (o.mount ? '' : ' gm-float') + (o.look === 'light' ? ' gm-light' : ''), MENU_ICON + '<span>Menu</span>');
    btn.type = 'button'; btn.setAttribute('aria-label', 'Game menu: pause, restart, how to play, exit'); btn.title = 'Menu (Esc or P)';
    if (o.mount) o.mount.insertBefore(btn, o.mount.firstChild); else document.body.appendChild(btn);
    ['pointerdown', 'touchstart', 'touchend', 'mousedown'].forEach(function (ev) { btn.addEventListener(ev, swallow); });
    btn.addEventListener('click', function (e) { e.stopPropagation(); e.preventDefault(); toggle(); btn.blur(); });

    /* ---- overlay ---- */
    var ov = el('div', 'gm-ov'); ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', o.title + ' menu');
    if (o.accent) ov.style.setProperty('--gm-accent', o.accent);
    var card = el('div', 'gm-card'); ov.appendChild(card); document.body.appendChild(ov);
    // taps inside the menu never reach the game below
    ['pointerdown', 'pointerup', 'touchstart', 'touchend', 'mousedown', 'mouseup', 'click', 'contextmenu'].forEach(function (ev) { ov.addEventListener(ev, swallow); });
    ov.addEventListener('touchmove', function (e) { e.stopPropagation(); }, { passive: true });
    ov.addEventListener('click', function (e) { if (e.target === ov) close(); });

    function saved() { var s = store.get(KEY); return s && s.level > 1 ? s.level : 1; }

    function render() {
      var playing = pausedByMenu, lv = saved(), h;
      if (view === 'how') {
        h = '<div class="gm-k">' + o.title + '</div><h2 class="gm-h">How to play</h2>' +
            '<div class="gm-how">' + (o.instructions || '') + '</div>' +
            '<div class="gm-keys">Esc or P pauses · ☰ Menu button any time</div>' +
            '<div class="gm-list" style="margin-top:16px"><button class="gm-main" data-a="back">Back</button></div>';
      } else {
        h = '<div class="gm-k">' + o.title + '</div><h2 class="gm-h">' + (playing ? 'Paused' : 'Menu') + '</h2>' +
            '<p class="gm-s">' + (o.saves === false ? (o.note || '') : lv > 1 ? 'Saved progress: <b>' + name(lv) + '</b>' : 'Progress saves in this browser as you go.') + '</p><div class="gm-list">' +
            (playing
              ? '<button class="gm-main" data-a="resume">▶ Resume</button>' +
                '<button data-a="restart">↻ ' + (o.saves === false ? 'Restart' : 'Restart level') + '</button>'
              : '<button class="gm-main" data-a="start">▶ ' + (lv > 1 ? 'Continue <small>' + name(lv) + '</small>' : 'Start') + '</button>') +
            '<button data-a="how">? How to play</button>' +
            ((lv > 1 || playing) && o.saves !== false ? '<button data-a="new">⟲ New game <small>from ' + name(1) + '</small></button>' : '') +
            '<a href="' + exit + '" data-a="exit">✕ Exit</a></div>';
      }
      card.innerHTML = h;
      var first = card.querySelector('.gm-main'); if (first && open) setTimeout(function () { try { first.focus({ preventScroll: true }); } catch (e) {} }, 30);
    }

    card.addEventListener('click', function (e) {
      var b = e.target.closest('[data-a]'); if (!b) return;
      var a = b.getAttribute('data-a');
      if (a === 'exit') return; // plain link
      e.preventDefault();
      if (a === 'how') { view = 'how'; render(); return; }
      if (a === 'back') { view = 'main'; render(); return; }
      if (a === 'resume') { close(); return; }
      pausedByMenu = false; hide();
      if (a === 'restart') { (o.restart || noop)(); }
      else if (a === 'start') { (o.start || noop)(saved()); }
      else if (a === 'new') { store.del(KEY); refreshSlot(); (o.start || noop)(1); }
    });

    function show() { open = true; view = 'main'; render(); ov.classList.add('on'); }
    function hide() { open = false; ov.classList.remove('on'); }
    function openMenu() {
      if (open) return;
      if (isPlaying()) { pausedByMenu = true; (o.pause || noop)(); }
      show();
    }
    function close() {
      if (!open) return;
      hide();
      if (pausedByMenu) { pausedByMenu = false; (o.resume || noop)(); }
    }
    function toggle() { open ? close() : openMenu(); }

    /* ---- keys: Esc / P toggle; nothing reaches the game while the menu is open ---- */
    window.addEventListener('keydown', function (e) {
      var k = e.key;
      if (k === 'Escape' || ((k === 'p' || k === 'P') && !e.metaKey && !e.ctrlKey && !e.altKey)) {
        if (e.repeat) return;
        if (!open && !isPlaying() && k !== 'Escape') return; // P only pauses during play
        e.preventDefault(); e.stopImmediatePropagation();
        if (open && view === 'how') { view = 'main'; render(); return; }
        toggle(); return;
      }
      if (open) e.stopImmediatePropagation(); // Space/Enter still click the focused menu button
    }, true);
    window.addEventListener('keyup', function (e) { if (open) e.stopImmediatePropagation(); }, true);

    // switching tabs or apps pauses a live run
    document.addEventListener('visibilitychange', function () { if (document.hidden && !open && isPlaying()) openMenu(); });

    /* ---- title screen: "Saved: Level 4 · Start over" ---- */
    var slot = null;
    if (o.startSlot) o.startSlot.classList.add('gm-slot-host');
    function refreshSlot() {
      var lv = saved();
      if (!o.startSlot) return;
      if (lv <= 1) { if (slot) { slot.remove(); slot = null; } return; }
      if (!slot) {
        slot = el('div', 'gm-saved');
        ['pointerdown', 'touchstart', 'touchend', 'mousedown', 'click'].forEach(function (ev) { slot.addEventListener(ev, swallow); });
        slot.addEventListener('click', function (e) { if (e.target.closest('[data-a="new"]')) { store.del(KEY); refreshSlot(); (o.start || noop)(1); } });
        var anchor = o.slotBefore || null;
        if (anchor && anchor.parentNode === o.startSlot) o.startSlot.insertBefore(slot, anchor); else o.startSlot.appendChild(slot);
      }
      slot.innerHTML = '<span>Saved: <b>' + name(lv) + '</b></span><span aria-hidden="true">·</span><button type="button" data-a="new">Start over from ' + name(1) + '</button>';
    }
    refreshSlot();
    // tight title screens: the game's own start button says "Continue · Floor 3" instead of adding a line
    if (o.startButton && saved() > 1) o.startButton.textContent = 'Continue · ' + name(saved());

    return {
      save: function (level) { level = Math.floor(level) || 1; if (level > saved()) { store.set(KEY, { level: level, at: Date.now() }); refreshSlot(); } },
      set: function (level) { store.set(KEY, { level: Math.max(1, Math.floor(level) || 1), at: Date.now() }); refreshSlot(); },
      load: saved,
      clear: function () { store.del(KEY); refreshSlot(); },
      open: openMenu, close: close,
      get isOpen() { return open; },
      button: btn, refresh: refreshSlot
    };
  }

  window.GameMenu = { create: create };
})();
