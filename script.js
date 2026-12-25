/* =====================================================================
   Muhsina & Aqheel Ahamed | Couture Nikah Invitation
   - Full 5-Act 3D Envelope Opening Choreography (~4.5s, zero cuts!)
   - Continuous Scroll-Velocity-Reactive Silk Petals & Gold Dust Canvas
   - GPU-Safe Parallax & Progress Silk Thread (rAF throttled)
   - Pointer 3D Tilt on Couple Keepsake Cards
   - Flipping Postage-Stamp Countdown, Smooth Audio Fade, ICS & Share
   ===================================================================== */
(function () {
  'use strict';

  var body = document.body;
  var page = document.getElementById('page');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var isPointerFine = window.matchMedia('(pointer: fine)').matches;

  /* ---------- Smooth Audio Fade ---------- */
  var music = document.getElementById('bgMusic');
  var musicToggle = document.getElementById('musicToggle');
  var musicLabel = document.getElementById('musicToggleLabel');
  var fadeRaf = null;
  var TARGET_VOL = 0.66;

  function syncMusicUi() {
    if (!music || !musicToggle || !musicLabel) return;
    var playing = !music.paused && !music.ended;
    musicToggle.setAttribute('aria-pressed', playing ? 'true' : 'false');
    musicToggle.setAttribute('aria-label', playing ? 'Pause background music' : 'Play background music');
    musicLabel.textContent = playing ? 'Music on' : 'Music off';
  }

  function fadeVolumeTo(target, duration, onDone) {
    if (!music) return;
    if (fadeRaf) cancelAnimationFrame(fadeRaf);
    var startVol = music.volume;
    var start = performance.now();
    function step(now) {
      var t = Math.min(1, (now - start) / duration);
      var eased = 1 - Math.pow(1 - t, 3);
      music.volume = Math.max(0, Math.min(1, startVol + (target - startVol) * eased));
      if (t < 1) fadeRaf = requestAnimationFrame(step);
      else if (onDone) onDone();
    }
    fadeRaf = requestAnimationFrame(step);
  }

  function playMusic() {
    if (!music) return;
    music.volume = 0.02;
    var attempt = music.play();
    if (attempt && typeof attempt.then === 'function') {
      attempt.then(function () {
        syncMusicUi();
        fadeVolumeTo(TARGET_VOL, 1600);
      }, syncMusicUi);
    } else {
      syncMusicUi();
      fadeVolumeTo(TARGET_VOL, 1600);
    }
  }

  function pauseMusic() {
    if (!music) return;
    fadeVolumeTo(0, 420, function () {
      music.pause();
      syncMusicUi();
    });
  }

  if (music) {
    var wasPlayingBeforeHide = false;
    var userPausedMusic = false;

    music.addEventListener('play', syncMusicUi);
    music.addEventListener('pause', syncMusicUi);
    music.addEventListener('ended', syncMusicUi);
    syncMusicUi();

    if (musicToggle) {
      musicToggle.addEventListener('click', function () {
        if (music.paused) {
          userPausedMusic = false;
          playMusic();
        } else {
          userPausedMusic = true;
          wasPlayingBeforeHide = false;
          pauseMusic();
        }
      });
    }

    // Automatically pause when the browser is minimized or tab is hidden,
    // and smoothly resume when the guest returns (unless manually muted).
    function pauseForBackground() {
      if (!music.paused && !music.ended) {
        wasPlayingBeforeHide = true;
        if (fadeRaf) cancelAnimationFrame(fadeRaf);
        music.pause();
        syncMusicUi();
      }
    }

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        pauseForBackground();
      } else if (wasPlayingBeforeHide && !userPausedMusic) {
        wasPlayingBeforeHide = false;
        playMusic();
      }
    });

    window.addEventListener('pagehide', pauseForBackground);
    window.addEventListener('blur', function () {
      // Extra guard for desktop/mobile app switching where visibilitychange can lag
      window.setTimeout(function () {
        if (document.hidden) pauseForBackground();
      }, 120);
    });
  }

  /* ---------- Toast ---------- */
  var toastEl = document.getElementById('toast');
  var toastTimer = null;
  function toast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-on');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { toastEl.classList.remove('is-on'); }, 3200);
  }

  /* ---------- Canvas Silk Petals & Gold Dust ---------- */
  var canvas = document.getElementById('petalCanvas');
  var ctx = canvas && !reduceMotion ? canvas.getContext('2d') : null;
  var vw = window.innerWidth;
  var vh = window.innerHeight;
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var particles = [];
  var burstParticles = [];
  var scrollWind = 0;

  var PETALS = [
    { fill: '#EB590D', hi: '#FF8A45' },
    { fill: '#C94105', hi: '#F26B29' },
    { fill: '#FDFBEF', hi: '#FFFFFF' },
    { fill: '#FFFFFF', hi: '#F6EED4' },
    { fill: '#F7C98A', hi: '#FFF3D4' }
  ];

  function resizeCanvas() {
    if (!ctx) return;
    vw = window.innerWidth;
    vh = window.innerHeight;
    canvas.width = Math.floor(vw * dpr);
    canvas.height = Math.floor(vh * dpr);
    canvas.style.width = vw + 'px';
    canvas.style.height = vh + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function makeAmbient(randomY) {
    if (Math.random() < 0.36) {
      return {
        kind: 'dust',
        x: Math.random() * vw,
        y: randomY ? Math.random() * vh : -14,
        r: 1.2 + Math.random() * 2.1,
        vy: 0.25 + Math.random() * 0.42,
        vx: (Math.random() - 0.5) * 0.24,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.26 + Math.random() * 0.48
      };
    }
    var pal = PETALS[Math.floor(Math.random() * PETALS.length)];
    return {
      kind: 'petal',
      x: Math.random() * vw,
      y: randomY ? Math.random() * vh : -26,
      size: 6 + Math.random() * 8.5,
      vy: 0.5 + Math.random() * 0.85,
      swayAmp: 0.55 + Math.random() * 1.05,
      swayFreq: 0.008 + Math.random() * 0.012,
      phase: Math.random() * Math.PI * 2,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.032,
      tilt: Math.random() * Math.PI * 2,
      vtilt: 0.018 + Math.random() * 0.025,
      color: pal.fill,
      hi: pal.hi,
      alpha: 0.54 + Math.random() * 0.35
    };
  }

  function spawnSealBurst(cx, cy, count) {
    if (!ctx) return;
    canvas.classList.add('is-bursting');
    window.setTimeout(function () { canvas.classList.remove('is-bursting'); }, 2200);
    var total = count || 48;
    for (var i = 0; i < total; i++) {
      var angle = (Math.PI * 2 * i) / total + (Math.random() - 0.5) * 0.22;
      var speed = 2.4 + Math.random() * 6.8;
      var isGold = i % 3 === 0;
      var pal = PETALS[i % PETALS.length];
      burstParticles.push({
        kind: isGold ? 'dust' : 'petal',
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.6,
        r: 2 + Math.random() * 2.8,
        size: 8 + Math.random() * 8.5,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.14,
        tilt: Math.random() * Math.PI,
        vtilt: 0.08 + Math.random() * 0.07,
        color: isGold ? '#F9B742' : pal.fill,
        hi: isGold ? '#FFF8DE' : pal.hi,
        life: 1,
        decay: 0.008 + Math.random() * 0.007
      });
    }
  }

  function drawPetal(p) {
    var s = p.size;
    var scaleY = 0.36 + Math.abs(Math.cos(p.tilt)) * 0.64;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.scale(1, scaleY);
    ctx.globalAlpha = p.alpha !== undefined ? p.alpha : p.life;
    var g = ctx.createRadialGradient(-s * 0.2, -s * 0.2, 0.5, 0, 0, s);
    g.addColorStop(0, p.hi);
    g.addColorStop(1, p.color);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(0, -s);
    ctx.bezierCurveTo(s * 0.85, -s * 0.65, s * 0.9, s * 0.55, 0, s * 0.95);
    ctx.bezierCurveTo(-s * 0.9, s * 0.55, -s * 0.85, -s * 0.65, 0, -s);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  var frame = 0;
  function renderLoop() {
    if (!ctx) return;
    frame += 1;
    scrollWind *= 0.92;
    ctx.clearRect(0, 0, vw, vh);

    for (var i = 0; i < particles.length; i++) {
      var p = particles[i];
      if (p.kind === 'dust') {
        p.x += p.vx + Math.sin(frame * 0.015 + p.phase) * 0.25 + scrollWind * 0.3;
        p.y += p.vy + Math.abs(scrollWind) * 0.07;
        if (p.y > vh + 18) { p.y = -14; p.x = Math.random() * vw; }
        if (p.x < -18) p.x = vw + 14;
        if (p.x > vw + 18) p.x = -14;
        ctx.save();
        ctx.globalAlpha = p.alpha * (0.5 + Math.sin(frame * 0.04 + p.phase) * 0.5);
        ctx.fillStyle = '#E9CE93';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else {
        p.x += Math.sin(frame * p.swayFreq + p.phase) * p.swayAmp + scrollWind * 0.5;
        p.y += p.vy + Math.abs(scrollWind) * 0.1;
        p.rot += p.vrot + scrollWind * 0.007;
        p.tilt += p.vtilt;
        if (p.y > vh + 28) particles[i] = makeAmbient(false);
        else if (p.x < -28) p.x = vw + 20;
        else if (p.x > vw + 28) p.x = -20;
        drawPetal(p);
      }
    }

    for (var j = burstParticles.length - 1; j >= 0; j--) {
      var b = burstParticles[j];
      b.vx *= 0.968;
      b.vy = b.vy * 0.968 + 0.088;
      b.x += b.vx;
      b.y += b.vy;
      b.rot += b.vrot;
      b.tilt += b.vtilt;
      b.life -= b.decay;
      if (b.life <= 0) { burstParticles.splice(j, 1); continue; }
      if (b.kind === 'dust') {
        ctx.save();
        ctx.globalAlpha = b.life;
        ctx.fillStyle = b.color;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r * b.life, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else {
        drawPetal(b);
      }
    }
    requestAnimationFrame(renderLoop);
  }

  if (ctx) {
    resizeCanvas();
    var pCount = vw < 640 ? 22 : 34;
    for (var k = 0; k < pCount; k++) particles.push(makeAmbient(true));
    window.addEventListener('resize', resizeCanvas);
    requestAnimationFrame(renderLoop);
  }

  /* ---------- Full 5-Act 3D Envelope Opening & Replay ---------- */
  var envStage = document.getElementById('envelopeStage');
  var openBtn = document.getElementById('openInvite');
  var skipBtn = document.getElementById('skipInvite');
  var replayBtn = document.getElementById('replayEnvelope');
  var timers = [];
  var isAnimatingOpen = false;

  function clearTimers() {
    while (timers.length) window.clearTimeout(timers.pop());
  }

  function unlockPage() {
    body.classList.remove('is-locked');
    body.classList.add('is-open');
    if (page) page.removeAttribute('inert');
    if (envStage) envStage.setAttribute('aria-hidden', 'true');
    window.setTimeout(revealVisibleNow, 100);
  }

  var flipStage = null;

  function clearFlipStage() {
    if (flipStage && flipStage.parentNode) flipStage.parentNode.removeChild(flipStage);
    flipStage = null;
    body.classList.remove('is-hero-morphing', 'is-morph-measure', 'is-dst-hidden', 'is-dst-swap');
    if (envStage) envStage.classList.remove('is-morphing');
  }

  function resetEnvClasses() {
    clearFlipStage();
    if (!envStage) return;
    envStage.classList.remove('is-act-1', 'is-act-2', 'is-act-3', 'is-act-4', 'is-act-5', 'is-dissolve', 'is-morphing');
  }

  function finishInstant(withMusic) {
    clearTimers();
    clearFlipStage();
    isAnimatingOpen = false;
    if (envStage) {
      envStage.classList.add('is-dissolve');
      envStage.hidden = true;
    }
    unlockPage();
    if (withMusic) playMusic();
  }

  /* Shared-element FLIP morph:
     - Uses 1:1 matching words/lines on card & Hero (arabic, en, bride, amp, groom first name, day '28')
     - Snaps Hero reveal transforms off during measurement so destination rects are 100% pixel-exact
     - Executes an atomic same-frame swap on arrival so double-text overlap is impossible */
  function launchHeroMorph() {
    if (!envStage) return;
    var keys = ['arabic', 'en', 'bride', 'amp', 'groom', 'day'];
    var pairs = [];

    // 1. Measure source rects on the centered letter card BEFORE unlocking/changing layout
    var srcRects = {};
    keys.forEach(function (key) {
      var src = envStage.querySelector('[data-flip-src="' + key + '"]');
      if (!src) return;
      var sr = src.getBoundingClientRect();
      if (sr.width && sr.height) srcRects[key] = { el: src, rect: sr };
    });

    // 2. Unlock page & reserve scrollbar width FIRST so destination Hero rects NEVER shift horizontally on swap!
    window.scrollTo(0, 0);
    body.classList.add('is-morph-measure', 'is-hero-morphing', 'is-dst-hidden');
    Array.prototype.forEach.call(document.querySelectorAll('#home [data-reveal]'), function (el) {
      el.classList.add('is-in');
    });
    unlockPage();

    // Measure destination rects synchronously in exact post-unlock resting state
    void document.body.offsetHeight;

    keys.forEach(function (key) {
      var s = srcRects[key];
      var dst = document.querySelector('#home [data-flip-dst="' + key + '"]');
      if (!s || !dst) return;
      var dRect = dst.getBoundingClientRect();
      if (!dRect.width || !dRect.height) return;
      pairs.push({ key: key, src: s.el, dst: dst, sRect: s.rect, dRect: dRect });
    });

    if (!pairs.length) {
      envStage.classList.add('is-act-5', 'is-dissolve');
      clearFlipStage();
      return;
    }

    flipStage = document.createElement('div');
    flipStage.className = 'flip-stage';
    flipStage.setAttribute('aria-hidden', 'true');
    document.body.appendChild(flipStage);

    var clones = pairs.map(function (p) {
      var clone = p.dst.cloneNode(true);
      clone.removeAttribute('data-flip-dst');
      clone.classList.add('flip-clone');
      if (p.key === 'en' || p.key === 'arabic') clone.classList.add('flip-clone--wrap');

      var cs = window.getComputedStyle(p.dst);
      // Match destination box & font 1:1 (including exact foil gradient phase via solid vermilion fallback avoided!)
      clone.style.left = p.dRect.left + 'px';
      clone.style.top = p.dRect.top + 'px';
      clone.style.width = p.dRect.width + 'px';
      clone.style.height = p.dRect.height + 'px';
      clone.style.fontFamily = cs.fontFamily;
      clone.style.fontSize = cs.fontSize;
      clone.style.fontStyle = cs.fontStyle;
      clone.style.fontWeight = cs.fontWeight;
      clone.style.lineHeight = cs.lineHeight;
      clone.style.letterSpacing = cs.letterSpacing;
      clone.style.wordSpacing = cs.wordSpacing;
      clone.style.textAlign = cs.textAlign;
      clone.style.color = cs.color;
      clone.style.direction = cs.direction;
      clone.style.textShadow = cs.textShadow;
      clone.style.boxSizing = cs.boxSizing;
      clone.style.padding = cs.padding;
      clone.style.opacity = '1';

      if (clone.classList.contains('foil-text')) {
        clone.style.animation = 'none';
        clone.style.backgroundPosition = cs.backgroundPosition;
      }

      // Compute exact uniform scale so glyphs match source size without distortion or blur at landing scale(1)
      var scale = p.sRect.height / p.dRect.height;
      var sCenterX = p.sRect.left + p.sRect.width * 0.5;
      var sCenterY = p.sRect.top + p.sRect.height * 0.5;
      var dx = sCenterX - (p.dRect.left + (p.dRect.width * scale) * 0.5);
      var dy = sCenterY - (p.dRect.top + (p.dRect.height * scale) * 0.5);

      clone.style.transition = 'none';
      clone.style.transform = 'translate3d(' + dx.toFixed(2) + 'px,' + dy.toFixed(2) + 'px,0) scale(' + scale.toFixed(4) + ')';
      flipStage.appendChild(clone);
      return clone;
    });

    // Freeze foil animation on dst too during flight so swap frame has identical gradient position
    var dstFoils = Array.prototype.slice.call(document.querySelectorAll('#home [data-flip-dst].foil-text'));
    dstFoils.forEach(function (el) { el.style.animationPlayState = 'paused'; });

    // Hide static letter-card words the instant clones take over, and dissolve envelope/backdrop right away
    envStage.classList.add('is-morphing', 'is-act-5', 'is-dissolve');

    var FLIGHT_MS = 920;
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        // Release each word cleanly into its exact Hero slot (no opacity fade on clones!)
        clones.forEach(function (clone) {
          clone.style.transition = 'transform ' + FLIGHT_MS + 'ms cubic-bezier(0.22, 1, 0.36, 1)';
          clone.style.transform = 'translate3d(0,0,0) scale(1)';
        });

        // Fade in all non-shared Hero details slightly after launch so flying words travel across clean cream
        timers.push(window.setTimeout(function () {
          body.classList.remove('is-hero-morphing');
        }, 440));

        // ATOMIC same-frame handoff right as clones finish landing — ZERO double-text flash!
        timers.push(window.setTimeout(function () {
          body.classList.remove('is-dst-hidden');
          body.classList.add('is-dst-swap');
          if (flipStage && flipStage.parentNode) {
            flipStage.parentNode.removeChild(flipStage);
          }
          flipStage = null;
          dstFoils.forEach(function (el) { el.style.animationPlayState = ''; });
          envStage.hidden = true;
          isAnimatingOpen = false;

          // Clean up temporary morph flags on next frame after swap renders
          requestAnimationFrame(function () {
            body.classList.remove('is-morph-measure', 'is-dst-swap');
            if (envStage) envStage.classList.remove('is-morphing');
          });
        }, FLIGHT_MS + 30));
      });
    });
  }

  function runFiveActOpening(withMusic) {
    if (!envStage || isAnimatingOpen) return;
    isAnimatingOpen = true;
    clearTimers();
    clearFlipStage();

    // Act 1 (0ms): Wax seal breaks, flashes gold, bursts petals & music fades in
    if (openBtn) {
      var rect = openBtn.getBoundingClientRect();
      spawnSealBurst(rect.left + rect.width / 2, rect.top + rect.height / 2);
    }
    envStage.classList.add('is-act-1');
    if (withMusic) playMusic();

    // Act 2 (280ms): Euro-curve wedding flap hinges smoothly open revealing upright damask liner
    timers.push(window.setTimeout(function () {
      envStage.classList.add('is-act-2');
    }, 280));

    // Act 3 (1060ms): Card glides physically straight up out of the folded pocket
    timers.push(window.setTimeout(function () {
      envStage.classList.add('is-act-3');
    }, 1060));

    // Act 4 (1920ms): Card glides forward & rests centered briefly
    timers.push(window.setTimeout(function () {
      envStage.classList.add('is-act-4');
    }, 1920));

    // Act 5 (2720ms): Shared-element FLIP morph — exact words fly straight into Hero slots!
    timers.push(window.setTimeout(launchHeroMorph, 2720));
  }

  function replayEnvelope() {
    if (!envStage) return;
    clearTimers();
    isAnimatingOpen = false;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    resetEnvClasses();
    envStage.hidden = false;
    envStage.removeAttribute('aria-hidden');
    body.classList.add('is-locked');
    if (page) page.setAttribute('inert', '');
    if (openBtn) window.setTimeout(function () { openBtn.focus({ preventScroll: true }); }, 160);
  }

  if (reduceMotion || window.location.hash) {
    finishInstant(false);
  } else if (envStage) {
    if (page) page.setAttribute('inert', '');
    if (openBtn) openBtn.addEventListener('click', function () { runFiveActOpening(true); });
    if (skipBtn) skipBtn.addEventListener('click', function () { finishInstant(true); });
    envStage.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') finishInstant(false);
    });
  }
  if (replayBtn) replayBtn.addEventListener('click', replayEnvelope);

  /* ---------- Scroll Reveal Choreography ---------- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
  var revealObs = null;

  function revealVisibleNow() {
    var h = window.innerHeight || document.documentElement.clientHeight;
    revealEls.forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < h * 0.96 && r.bottom > 0) {
        el.classList.add('is-in');
        if (revealObs) revealObs.unobserve(el);
      }
    });
  }

  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    revealObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          revealObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -4% 0px' });
    revealEls.forEach(function (el) { revealObs.observe(el); });
  }

  /* ---------- rAF Scroll Progress Thread, Parallax, Postcard 3D Settle & Chapter Rail ---------- */
  var threadFill = document.getElementById('scrollThreadFill');
  var parallaxEls = Array.prototype.slice.call(document.querySelectorAll('[data-parallax]'));
  var scrollTiltEls = Array.prototype.slice.call(document.querySelectorAll('[data-scroll-tilt]'));
  var railLinks = Array.prototype.slice.call(document.querySelectorAll('.chapter-rail a'));
  var chapterIds = railLinks.map(function (a) { return document.getElementById(a.getAttribute('data-chapter')); });
  var lastScrollY = window.scrollY || 0;
  var scrollRaf = null;

  function updateScroll() {
    scrollRaf = null;
    var y = window.scrollY || window.pageYOffset || 0;
    var delta = y - lastScrollY;
    lastScrollY = y;
    scrollWind = Math.max(-7, Math.min(7, scrollWind + delta * 0.08));

    if (threadFill) {
      var maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      threadFill.style.transform = 'scaleX(' + Math.max(0, Math.min(1, y / maxScroll)).toFixed(4) + ')';
    }

    if (railLinks.length) {
      var midLine = window.innerHeight * 0.42;
      var activeIdx = 0;
      for (var c = 0; c < chapterIds.length; c++) {
        var sec = chapterIds[c];
        if (sec && sec.getBoundingClientRect().top <= midLine) activeIdx = c;
      }
      for (var d = 0; d < railLinks.length; d++) {
        railLinks[d].classList.toggle('is-active', d === activeIdx);
      }
    }

    if (!reduceMotion && parallaxEls.length) {
      var mid = window.innerHeight * 0.5;
      var damp = window.innerWidth < 768 ? 0.42 : 1;
      for (var i = 0; i < parallaxEls.length; i++) {
        var el = parallaxEls[i];
        var speed = (parseFloat(el.getAttribute('data-parallax')) || 0) * damp;
        var rect = el.getBoundingClientRect();
        var shift = Math.max(-44, Math.min(44, (rect.top + rect.height * 0.5 - mid) * speed));
        el.style.setProperty('--py', shift.toFixed(1) + 'px');
      }
    }

    if (!reduceMotion && scrollTiltEls.length && window.innerWidth > 860) {
      var winMid = window.innerHeight * 0.5;
      for (var t = 0; t < scrollTiltEls.length; t++) {
        var te = scrollTiltEls[t];
        var tr = te.getBoundingClientRect();
        var dist = Math.max(-1, Math.min(1, (tr.top + tr.height * 0.5 - winMid) / window.innerHeight));
        te.style.setProperty('--map-rx', (dist * 9).toFixed(2) + 'deg');
      }
    }
  }

  window.addEventListener('scroll', function () {
    if (!scrollRaf) scrollRaf = requestAnimationFrame(updateScroll);
  }, { passive: true });
  updateScroll();

  /* ---------- Pointer 3D Tilt on Couple Keepsake Cards ---------- */
  if (isPointerFine && !reduceMotion) {
    Array.prototype.forEach.call(document.querySelectorAll('[data-tilt]'), function (card) {
      var isBride = card.classList.contains('cascade-card--bride');
      var baseRot = isBride ? -2.2 : 2.2;
      var baseX = isBride ? 12 : -12;
      var baseY = isBride ? -16 : 16;
      card.addEventListener('pointermove', function (e) {
        if (!card.classList.contains('is-in') || window.innerWidth <= 860) return;
        var r = card.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5;
        var py = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform =
          'perspective(1000px) translateX(' + baseX + 'px) translateY(' + (baseY - 6) + 'px) rotate(' + (baseRot * 0.4) + 'deg) rotateY(' +
          (px * 8).toFixed(2) + 'deg) rotateX(' + (-py * 7).toFixed(2) + 'deg)';
      });
      card.addEventListener('pointerleave', function () {
        card.style.transform = '';
      });
    });

    /* Pointer-tracked specular sunlight sheen across stationery plates */
    Array.prototype.forEach.call(document.querySelectorAll('[data-sheen]'), function (el) {
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        el.style.setProperty('--mx', (e.clientX - r.left).toFixed(1) + 'px');
        el.style.setProperty('--my', (e.clientY - r.top).toFixed(1) + 'px');
      });
    });

    /* Subtle 3D tilt on closed envelope before opening */
    var envTilt = document.querySelector('[data-env-tilt]');
    if (envTilt && envStage) {
      envStage.addEventListener('pointermove', function (e) {
        if (isAnimatingOpen || envStage.hidden) return;
        var px = e.clientX / window.innerWidth - 0.5;
        var py = e.clientY / window.innerHeight - 0.5;
        envTilt.style.animation = 'none';
        envTilt.style.transform =
          'perspective(1600px) rotateY(' + (px * 10).toFixed(2) + 'deg) rotateX(' + (-py * 8).toFixed(2) + 'deg)';
      });
      envStage.addEventListener('pointerleave', function () {
        if (isAnimatingOpen) return;
        envTilt.style.transform = '';
      });
    }

    /* Subtle 3D gyroscopic pointer tilt on wreath medallions */
    Array.prototype.forEach.call(document.querySelectorAll('[data-tilt-3d]'), function (el) {
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5;
        var py = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform =
          'perspective(1100px) rotateY(' + (px * 22).toFixed(2) + 'deg) rotateX(' + (-py * 20).toFixed(2) + 'deg)';
      });
      el.addEventListener('pointerleave', function () {
        el.style.transform = '';
      });
    });
  }

  /* ---------- Interactive "Say Ameen" Blessing Moment ---------- */
  var ameenBtn = document.getElementById('sayAmeenBtn');
  if (ameenBtn) {
    ameenBtn.addEventListener('click', function () {
      var r = ameenBtn.getBoundingClientRect();
      spawnSealBurst(r.left + r.width / 2, r.top + r.height / 2, 34);
      ameenBtn.textContent = 'Ameen';
      toast('Ameen. Thank you for your heartfelt prayers.');
      window.setTimeout(function () { ameenBtn.textContent = 'Say Ameen'; }, 4200);
    });
  }

  /* ---------- Flipping Postage-Stamp Countdown ---------- */
  var NIKAH_UTC = Date.UTC(2026, 11, 28, 6, 0, 0); // 28 Dec 2026, 11:30 AM IST
  var units = {
    days: document.querySelector('[data-unit="days"]'),
    hours: document.querySelector('[data-unit="hours"]'),
    minutes: document.querySelector('[data-unit="minutes"]'),
    seconds: document.querySelector('[data-unit="seconds"]')
  };
  var grid = document.getElementById('countdown-grid');
  var doneEl = document.getElementById('countdown-done');
  var prev = {};

  function pad(n) { var s = String(n); return s.length < 2 ? '0' + s : s; }

  function setUnit(key, val) {
    var el = units[key];
    if (!el) return;
    var f = pad(val);
    if (prev[key] !== f) {
      el.textContent = f;
      if (prev[key] !== undefined && !reduceMotion) {
        el.classList.remove('is-tick');
        void el.offsetWidth;
        el.classList.add('is-tick');
      }
      prev[key] = f;
    }
  }

  function tick() {
    if (!units.days) return;
    var diff = NIKAH_UTC - Date.now();
    if (diff <= 0) {
      if (grid) grid.hidden = true;
      if (doneEl) doneEl.hidden = false;
      return;
    }
    var t = Math.floor(diff / 1000);
    setUnit('days', Math.floor(t / 86400));
    setUnit('hours', Math.floor((t % 86400) / 3600));
    setUnit('minutes', Math.floor((t % 3600) / 60));
    setUnit('seconds', t % 60);
  }
  tick();
  window.setInterval(tick, 1000);

  /* ---------- Calendar Download (.ics) ---------- */
  function icsEsc(str) {
    return String(str).replace(/\\/g, '\\\\').replace(/,/g, '\\,').replace(/;/g, '\\;').replace(/\r?\n/g, '\\n');
  }

  function buildIcs() {
    var stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
    var desc =
      'Nikah at 11:30 AM IST, Monday, 28 December 2026 (19 Rajab 1448 AH).\n' +
      'Muhsina, daughter of Mr. & Mrs. Sidheek, Koppath House, Thrithala, Palakkad, ' +
      'weds Aqheel Ahamed, son of Mr. Abdul Rahim & Mrs. Zeenath, Thalappil House, Nilambur R.S, Malappuram.\n' +
      'Sharing Happiness: Mufeeda & Najeeha.';
    var lines = [
      'BEGIN:VCALENDAR', 'VERSION:2.0',
      'PRODID:-//Muhsina and Aqheel Ahamed//Nikah Invitation//EN',
      'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
      'BEGIN:VEVENT',
      'UID:nikah-muhsina-aqheel-20261228@invitation',
      'DTSTAMP:' + stamp,
      'DTSTART:20261228T060000Z', 'DTEND:20261228T090000Z',
      'SUMMARY:' + icsEsc('Nikah of Muhsina & Aqheel Ahamed'),
      'LOCATION:' + icsEsc('MKM Convention Centre, Aloor, Kerala'),
      'DESCRIPTION:' + icsEsc(desc),
      'BEGIN:VALARM', 'ACTION:DISPLAY',
      'DESCRIPTION:' + icsEsc('Nikah of Muhsina & Aqheel Ahamed today'),
      'TRIGGER:-P1D', 'END:VALARM',
      'END:VEVENT', 'END:VCALENDAR'
    ];
    return new Blob([lines.join('\r\n') + '\r\n'], { type: 'text/calendar;charset=utf-8' });
  }

  Array.prototype.forEach.call(document.querySelectorAll('[data-ics]'), function (btn) {
    btn.addEventListener('click', function () {
      var url = URL.createObjectURL(buildIcs());
      var a = document.createElement('a');
      a.href = url;
      a.download = 'nikah-muhsina-aqheel-28-dec-2026.ics';
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(function () { URL.revokeObjectURL(url); }, 5000);
      toast('Calendar invite downloaded. Open it to add the Nikah.');
    });
  });

  /* ---------- Copy & Share Actions ---------- */
  var shareUrl = window.location.href.split('#')[0];
  var shareText = 'You are cordially invited to the Nikah of Muhsina & Aqheel Ahamed on Monday, 28 December 2026 at 11:30 AM, MKM Convention Centre, Aloor.';

  function copyText(text, msg) {
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      ta.remove();
      toast(ok ? msg : 'Please copy the link from your address bar.');
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { toast(msg); }, fallback);
    } else fallback();
  }

  Array.prototype.forEach.call(document.querySelectorAll('[data-copy-venue]'), function (btn) {
    btn.addEventListener('click', function () {
      copyText('MKM Convention Centre, Aloor, Kerala: https://www.google.com/maps/search/?api=1&query=MKM%20Convention%20Centre%2C%20Aloor', 'Venue address & map link copied.');
    });
  });

  Array.prototype.forEach.call(document.querySelectorAll('[data-share]'), function (btn) {
    btn.addEventListener('click', function () {
      if (navigator.share) {
        navigator.share({ title: 'Nikah Invitation · Muhsina & Aqheel Ahamed', text: shareText, url: shareUrl })
          .catch(function (err) {
            if (err && err.name === 'AbortError') return;
            copyText(shareText + ' ' + shareUrl, 'Invitation link copied.');
          });
      } else copyText(shareText + ' ' + shareUrl, 'Invitation link copied.');
    });
  });

  Array.prototype.forEach.call(document.querySelectorAll('[data-share-wa]'), function (btn) {
    btn.addEventListener('click', function () {
      window.open('https://wa.me/?text=' + encodeURIComponent(shareText + ' ' + shareUrl), '_blank', 'noopener');
    });
  });
})();
