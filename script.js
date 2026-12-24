/* =====================================================================
   Muhsina & Aqheel Ahamed — Nikah Invitation
   Interactive Motion Engine:
   - 3D Linen Envelope + Wax Seal Break + Petal Burst + Replay
   - Continuous Canvas Silk Petals & Gold Dust (scroll-velocity reactive)
   - Smooth Scroll Progress Thread & Parallax Sprays
   - Staggered Scroll Reveals & Interactive 3D Tilt Cards
   - Flipping Postage-Stamp Countdown, Audio Fade, ICS & Share Actions
   ===================================================================== */
(function () {
  'use strict';

  var body = document.body;
  var page = document.getElementById('page');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var isPointerFine = window.matchMedia('(pointer: fine)').matches;

  /* ---------- Audio with smooth fade ---------- */
  var music = document.getElementById('bgMusic');
  var musicToggle = document.getElementById('musicToggle');
  var musicLabel = document.getElementById('musicToggleLabel');
  var fadeRaf = null;
  var TARGET_VOLUME = 0.68;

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
      if (t < 1) {
        fadeRaf = requestAnimationFrame(step);
      } else if (onDone) {
        onDone();
      }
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
        fadeVolumeTo(TARGET_VOLUME, 1200);
      }, syncMusicUi);
    } else {
      syncMusicUi();
      fadeVolumeTo(TARGET_VOLUME, 1200);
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
    music.addEventListener('play', syncMusicUi);
    music.addEventListener('pause', syncMusicUi);
    music.addEventListener('ended', syncMusicUi);
    syncMusicUi();
    if (musicToggle) {
      musicToggle.addEventListener('click', function () {
        if (music.paused) playMusic();
        else pauseMusic();
      });
    }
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

  var PETAL_COLORS = [
    { fill: '#B6203A', highlight: '#DF4E66' }, // royal crimson rose
    { fill: '#8E142B', highlight: '#C2324B' }, // velvet ruby
    { fill: '#F9ECEE', highlight: '#FFFFFF' }, // silk white petal
    { fill: '#FFFFFF', highlight: '#F4DFE2' }, // ivory blossom
    { fill: '#E3B9C1', highlight: '#FAF0F2' }  // soft blush petal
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

  function createPetal(randomY) {
    var isGoldDust = Math.random() < 0.34;
    if (isGoldDust) {
      return {
        kind: 'dust',
        x: Math.random() * vw,
        y: randomY ? Math.random() * vh : -16,
        r: 1.2 + Math.random() * 2.1,
        vy: 0.25 + Math.random() * 0.45,
        vx: (Math.random() - 0.5) * 0.25,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.28 + Math.random() * 0.5
      };
    }
    var palette = PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)];
    return {
      kind: 'petal',
      x: Math.random() * vw,
      y: randomY ? Math.random() * vh : -26,
      size: 6.5 + Math.random() * 8.5,
      vy: 0.55 + Math.random() * 0.85,
      swayAmp: 0.6 + Math.random() * 1.1,
      swayFreq: 0.008 + Math.random() * 0.012,
      phase: Math.random() * Math.PI * 2,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.032,
      tilt: Math.random() * Math.PI * 2,
      vtilt: 0.018 + Math.random() * 0.025,
      color: palette.fill,
      highlight: palette.highlight,
      alpha: 0.58 + Math.random() * 0.34
    };
  }

  function spawnSealBurst(cx, cy) {
    if (!ctx) return;
    for (var i = 0; i < 38; i++) {
      var angle = (Math.PI * 2 * i) / 38 + (Math.random() - 0.5) * 0.25;
      var speed = 2.6 + Math.random() * 6.2;
      var isGold = i % 3 === 0;
      var palette = PETAL_COLORS[i % PETAL_COLORS.length];
      burstParticles.push({
        kind: isGold ? 'dust' : 'petal',
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.4,
        r: 2 + Math.random() * 2.5,
        size: 8 + Math.random() * 8,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.14,
        tilt: Math.random() * Math.PI,
        vtilt: 0.08 + Math.random() * 0.06,
        color: isGold ? '#F2D898' : palette.fill,
        highlight: isGold ? '#FFFFFF' : palette.highlight,
        life: 1,
        decay: 0.009 + Math.random() * 0.008
      });
    }
  }

  function drawPetalShape(p) {
    var s = p.size;
    var scaleY = 0.38 + Math.abs(Math.cos(p.tilt)) * 0.62;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.scale(1, scaleY);
    ctx.globalAlpha = p.alpha !== undefined ? p.alpha : p.life;

    var grad = ctx.createRadialGradient(-s * 0.2, -s * 0.2, 0.5, 0, 0, s);
    grad.addColorStop(0, p.highlight);
    grad.addColorStop(1, p.color);
    ctx.fillStyle = grad;

    ctx.beginPath();
    ctx.moveTo(0, -s);
    ctx.bezierCurveTo(s * 0.85, -s * 0.65, s * 0.9, s * 0.55, 0, s * 0.95);
    ctx.bezierCurveTo(-s * 0.9, s * 0.55, -s * 0.85, -s * 0.65, 0, -s);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  var tickCount = 0;
  function animatePetals() {
    if (!ctx) return;
    tickCount += 1;
    scrollWind *= 0.92;
    ctx.clearRect(0, 0, vw, vh);

    // Ambient falling silk petals & gold dust
    for (var i = 0; i < particles.length; i++) {
      var p = particles[i];
      if (p.kind === 'dust') {
        p.x += p.vx + Math.sin(tickCount * 0.015 + p.phase) * 0.25 + scrollWind * 0.35;
        p.y += p.vy + Math.abs(scrollWind) * 0.08;
        if (p.y > vh + 20) {
          p.y = -15;
          p.x = Math.random() * vw;
        }
        if (p.x < -20) p.x = vw + 15;
        if (p.x > vw + 20) p.x = -15;

        ctx.save();
        var twinkle = 0.55 + Math.sin(tickCount * 0.04 + p.phase) * 0.45;
        ctx.globalAlpha = p.alpha * twinkle;
        ctx.fillStyle = '#E9CE93';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else {
        p.x += Math.sin(tickCount * p.swayFreq + p.phase) * p.swayAmp + scrollWind * 0.55;
        p.y += p.vy + Math.abs(scrollWind) * 0.12;
        p.rot += p.vrot + scrollWind * 0.008;
        p.tilt += p.vtilt;
        if (p.y > vh + 30) {
          particles[i] = createPetal(false);
        } else if (p.x < -30) {
          p.x = vw + 20;
        } else if (p.x > vw + 30) {
          p.x = -20;
        }
        drawPetalShape(p);
      }
    }

    // Celebratory wax-seal burst particles
    for (var j = burstParticles.length - 1; j >= 0; j--) {
      var b = burstParticles[j];
      b.vx *= 0.965;
      b.vy = b.vy * 0.965 + 0.095;
      b.x += b.vx;
      b.y += b.vy;
      b.rot += b.vrot;
      b.tilt += b.vtilt;
      b.life -= b.decay;
      if (b.life <= 0) {
        burstParticles.splice(j, 1);
        continue;
      }
      if (b.kind === 'dust') {
        ctx.save();
        ctx.globalAlpha = b.life;
        ctx.fillStyle = b.color;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r * b.life, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else {
        drawPetalShape(b);
      }
    }

    requestAnimationFrame(animatePetals);
  }

  if (ctx) {
    resizeCanvas();
    var count = vw < 640 ? 24 : 36;
    for (var k = 0; k < count; k++) {
      particles.push(createPetal(true));
    }
    window.addEventListener('resize', resizeCanvas);
    requestAnimationFrame(animatePetals);
  }

  /* ---------- 3D Envelope Open & Replay Sequence ---------- */
  var envStage = document.getElementById('envelopeStage');
  var openBtn = document.getElementById('openInvite');
  var skipBtn = document.getElementById('skipInvite');
  var replayBtn = document.getElementById('replayEnvelope');
  var openingTimers = [];

  function clearOpenTimers() {
    while (openingTimers.length) window.clearTimeout(openingTimers.pop());
  }

  function unlockPage() {
    body.classList.remove('is-locked');
    body.classList.add('is-open');
    if (page) page.removeAttribute('inert');
    if (envStage) envStage.setAttribute('aria-hidden', 'true');
    triggerInitialReveals();
  }

  function openEnvelope(instant, withMusic) {
    if (!envStage) return;
    clearOpenTimers();
    if (instant || reduceMotion) {
      envStage.classList.add('is-opening', 'is-leaving', 'is-dismissed');
      envStage.hidden = true;
      unlockPage();
      if (withMusic) playMusic();
      return;
    }

    if (openBtn) {
      var rect = openBtn.getBoundingClientRect();
      spawnSealBurst(rect.left + rect.width / 2, rect.top + rect.height / 2);
    }

    envStage.classList.add('is-opening');
    if (withMusic) playMusic();

    openingTimers.push(window.setTimeout(function () {
      envStage.classList.add('is-leaving');
      unlockPage();
    }, 1550));

    openingTimers.push(window.setTimeout(function () {
      envStage.classList.add('is-dismissed');
    }, 1780));

    openingTimers.push(window.setTimeout(function () {
      envStage.hidden = true;
      window.scrollTo({ top: 0, behavior: 'auto' });
    }, 2680));
  }

  function replayEnvelope() {
    if (!envStage) return;
    clearOpenTimers();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    envStage.hidden = false;
    envStage.removeAttribute('aria-hidden');
    envStage.classList.remove('is-opening', 'is-leaving', 'is-dismissed');
    body.classList.add('is-locked');
    if (page) page.setAttribute('inert', '');
    if (openBtn) window.setTimeout(function () { openBtn.focus({ preventScroll: true }); }, 150);
  }

  if (reduceMotion || window.location.hash) {
    openEnvelope(true, false);
  } else if (envStage) {
    if (page) page.setAttribute('inert', '');
    if (openBtn) {
      openBtn.addEventListener('click', function () {
        openEnvelope(false, true);
      });
    }
    if (skipBtn) {
      skipBtn.addEventListener('click', function () {
        openEnvelope(true, true);
      });
    }
    envStage.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') openEnvelope(true, false);
    });
  }

  if (replayBtn) {
    replayBtn.addEventListener('click', replayEnvelope);
  }

  /* ---------- Scroll Reveal Choreography ---------- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
  var revealObserver = null;

  function revealVisibleNow() {
    var h = window.innerHeight || document.documentElement.clientHeight;
    revealEls.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.top < h * 0.96 && rect.bottom > 0) {
        el.classList.add('is-in');
        if (revealObserver) revealObserver.unobserve(el);
      }
    });
  }

  function triggerInitialReveals() {
    window.setTimeout(revealVisibleNow, 120);
  }

  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -5% 0px' });
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  }

  /* ---------- Scroll Progress Thread & Parallax ---------- */
  var threadFill = document.getElementById('scrollThreadFill');
  var parallaxEls = Array.prototype.slice.call(document.querySelectorAll('[data-parallax]'));
  var lastScrollY = window.scrollY || 0;
  var scrollRaf = null;

  function updateScrollEffects() {
    scrollRaf = null;
    var y = window.scrollY || window.pageYOffset || 0;
    var delta = y - lastScrollY;
    lastScrollY = y;

    // Gentle breeze impulse on falling petals
    scrollWind = Math.max(-7, Math.min(7, scrollWind + delta * 0.08));

    // Scroll progress thread
    if (threadFill) {
      var maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      var pct = Math.max(0, Math.min(100, (y / maxScroll) * 100));
      threadFill.style.width = pct.toFixed(2) + '%';
    }

    // Parallax offset via CSS custom property (--py) so float/sway animations never conflict!
    if (!reduceMotion && parallaxEls.length) {
      var winMid = window.innerHeight * 0.5;
      for (var i = 0; i < parallaxEls.length; i++) {
        var el = parallaxEls[i];
        var speed = parseFloat(el.getAttribute('data-parallax')) || 0;
        var rect = el.getBoundingClientRect();
        var distFromCenter = (rect.top + rect.height * 0.5) - winMid;
        var shift = Math.max(-42, Math.min(42, distFromCenter * speed));
        el.style.setProperty('--py', shift.toFixed(1) + 'px');
      }
    }
  }

  window.addEventListener('scroll', function () {
    if (!scrollRaf) scrollRaf = requestAnimationFrame(updateScrollEffects);
  }, { passive: true });
  updateScrollEffects();

  /* ---------- Interactive 3D Pointer Tilt on Couple Cards ---------- */
  if (isPointerFine && !reduceMotion) {
    Array.prototype.forEach.call(document.querySelectorAll('[data-tilt]'), function (card) {
      card.addEventListener('pointermove', function (e) {
        if (!card.classList.contains('is-in')) return;
        var r = card.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5;
        var py = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform =
          'perspective(900px) rotateY(' + (px * 7).toFixed(2) + 'deg) rotateX(' + (-py * 6).toFixed(2) + 'deg) translateY(-4px)';
      });
      card.addEventListener('pointerleave', function () {
        card.style.transform = '';
      });
    });
  }

  /* ---------- Flipping Postage-Stamp Countdown ---------- */
  // Nikah: Monday, 28 December 2026, 11:30 AM IST (UTC+05:30) = 06:00 UTC
  var NIKAH_UTC = Date.UTC(2026, 11, 28, 6, 0, 0);
  var units = {
    days: document.querySelector('[data-unit="days"]'),
    hours: document.querySelector('[data-unit="hours"]'),
    minutes: document.querySelector('[data-unit="minutes"]'),
    seconds: document.querySelector('[data-unit="seconds"]')
  };
  var grid = document.getElementById('countdown-grid');
  var doneEl = document.getElementById('countdown-done');
  var prevValues = {};

  function pad(value) {
    var s = String(value);
    return s.length < 2 ? '0' + s : s;
  }

  function setUnit(key, value) {
    var el = units[key];
    if (!el) return;
    var formatted = pad(value);
    if (prevValues[key] !== formatted) {
      el.textContent = formatted;
      if (prevValues[key] !== undefined && !reduceMotion) {
        el.classList.remove('is-tick');
        // force reflow to restart flip cleanly
        void el.offsetWidth;
        el.classList.add('is-tick');
      }
      prevValues[key] = formatted;
    }
  }

  function tickCountdown() {
    if (!units.days) return;
    var diff = NIKAH_UTC - Date.now();
    if (diff <= 0) {
      if (grid) grid.hidden = true;
      if (doneEl) doneEl.hidden = false;
      return;
    }
    var total = Math.floor(diff / 1000);
    setUnit('days', Math.floor(total / 86400));
    setUnit('hours', Math.floor((total % 86400) / 3600));
    setUnit('minutes', Math.floor((total % 3600) / 60));
    setUnit('seconds', total % 60);
  }
  tickCountdown();
  window.setInterval(tickCountdown, 1000);

  /* ---------- Calendar Download (.ics) ---------- */
  function icsEscape(text) {
    return String(text)
      .replace(/\\/g, '\\\\')
      .replace(/,/g, '\\,')
      .replace(/;/g, '\\;')
      .replace(/\r?\n/g, '\\n');
  }

  function buildIcs() {
    var stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
    var description =
      'Nikah at 11:30 AM IST, Monday, 28 December 2026 (19 Rajab 1448 AH).\n' +
      'Muhsina, daughter of Mr. & Mrs. Sidheek, Koppath House, Thrithala, Palakkad, ' +
      'weds Aqheel Ahamed, son of Mr. Abdul Rahim & Mrs. Zeenath, Thalappil House, Nilambur R.S, Malappuram.\n' +
      'Sharing Happiness: Mufeeda & Najeeha.';
    var lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Muhsina and Aqheel Ahamed//Nikah Invitation//EN',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'BEGIN:VEVENT',
      'UID:nikah-muhsina-aqheel-20261228@invitation',
      'DTSTAMP:' + stamp,
      'DTSTART:20261228T060000Z',
      'DTEND:20261228T090000Z',
      'SUMMARY:' + icsEscape('Nikah of Muhsina & Aqheel Ahamed'),
      'LOCATION:' + icsEscape('MKM Convention Centre, Aloor, Kerala'),
      'DESCRIPTION:' + icsEscape(description),
      'BEGIN:VALARM',
      'ACTION:DISPLAY',
      'DESCRIPTION:' + icsEscape('Nikah of Muhsina & Aqheel Ahamed — today'),
      'TRIGGER:-P1D',
      'END:VALARM',
      'END:VEVENT',
      'END:VCALENDAR'
    ];
    return new Blob([lines.join('\r\n') + '\r\n'], { type: 'text/calendar;charset=utf-8' });
  }

  Array.prototype.forEach.call(document.querySelectorAll('[data-ics]'), function (button) {
    button.addEventListener('click', function () {
      var blob = buildIcs();
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.href = url;
      link.download = 'nikah-muhsina-aqheel-28-dec-2026.ics';
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(function () { URL.revokeObjectURL(url); }, 5000);
      toast('Calendar invite downloaded. Open it to add the Nikah.');
    });
  });

  /* ---------- Copy & Share Actions ---------- */
  var shareUrl = window.location.href.split('#')[0];
  var shareText = 'You are cordially invited to the Nikah of Muhsina & Aqheel Ahamed — Monday, 28 December 2026 at 11:30 AM, MKM Convention Centre, Aloor.';

  function copyText(text, successMessage) {
    function fallback() {
      var area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
      area.remove();
      toast(ok ? successMessage : 'Please copy the link from your address bar.');
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { toast(successMessage); }, fallback);
    } else {
      fallback();
    }
  }

  Array.prototype.forEach.call(document.querySelectorAll('[data-copy-venue]'), function (button) {
    button.addEventListener('click', function () {
      copyText('MKM Convention Centre, Aloor, Kerala — https://www.google.com/maps/search/?api=1&query=MKM%20Convention%20Centre%2C%20Aloor', 'Venue address & map link copied.');
    });
  });

  Array.prototype.forEach.call(document.querySelectorAll('[data-share]'), function (button) {
    button.addEventListener('click', function () {
      if (navigator.share) {
        navigator.share({
          title: 'Nikah Invitation · Muhsina & Aqheel Ahamed',
          text: shareText,
          url: shareUrl
        }).catch(function (err) {
          if (err && err.name === 'AbortError') return;
          copyText(shareText + ' ' + shareUrl, 'Invitation link copied.');
        });
      } else {
        copyText(shareText + ' ' + shareUrl, 'Invitation link copied.');
      }
    });
  });

  Array.prototype.forEach.call(document.querySelectorAll('[data-share-wa]'), function (button) {
    button.addEventListener('click', function () {
      var href = 'https://wa.me/?text=' + encodeURIComponent(shareText + ' ' + shareUrl);
      window.open(href, '_blank', 'noopener');
    });
  });
})();
