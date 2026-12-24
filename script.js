/* =========================================================
   Muhsina & Aqheel Ahamed — Nikah Invitation
   ========================================================= */
(function () {
  'use strict';

  var body = document.body;
  var page = document.getElementById('page');
  var curtain = document.getElementById('curtain');
  var openBtn = document.getElementById('openInvite');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Background music ---------- */
  var music = document.getElementById('bgMusic');
  var musicToggle = document.getElementById('musicToggle');
  var musicLabel = document.getElementById('musicToggleLabel');

  function syncMusicUi() {
    if (!music || !musicToggle || !musicLabel) return;
    var playing = !music.paused && !music.ended;
    musicToggle.setAttribute('aria-pressed', playing ? 'true' : 'false');
    musicToggle.setAttribute('aria-label', playing ? 'Pause background music' : 'Play background music');
    musicLabel.textContent = playing ? 'Music on' : 'Music off';
  }

  function playMusic() {
    if (!music) return;
    var attempt = music.play();
    if (attempt && typeof attempt.then === 'function') {
      attempt.then(syncMusicUi, syncMusicUi);
    } else {
      syncMusicUi();
    }
  }

  if (music) {
    music.volume = 0.7;
    music.addEventListener('play', syncMusicUi);
    music.addEventListener('pause', syncMusicUi);
    music.addEventListener('ended', syncMusicUi);
    syncMusicUi();
    if (musicToggle) {
      musicToggle.addEventListener('click', function () {
        if (music.paused) {
          playMusic();
        } else {
          music.pause();
        }
      });
    }
  }

  /* ---------- Opening curtain ---------- */
  function openCurtain(instant, withMusic) {
    body.classList.remove('is-locked');
    body.classList.add('is-open');
    curtain.classList.add('is-open');
    curtain.setAttribute('aria-hidden', 'true');
    if (page) page.removeAttribute('inert');
    if (withMusic) playMusic();
    if (instant) {
      curtain.hidden = true;
    } else {
      window.setTimeout(function () { curtain.hidden = true; }, 1100);
    }
  }

  if (reduceMotion || window.location.hash) {
    openCurtain(true, false);
    playMusic();
  } else {
    if (page) page.setAttribute('inert', '');
    openBtn.focus({ preventScroll: true });
    openBtn.addEventListener('click', function () {
      openCurtain(false, true);
      var arch = document.querySelector('.arch');
      if (arch) {
        arch.setAttribute('tabindex', '-1');
        window.setTimeout(function () { arch.focus({ preventScroll: true }); }, 350);
      }
    });
    curtain.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') openCurtain(false);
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

  /* ---------- Countdown ---------- */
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

  function pad(value, size) {
    var s = String(value);
    while (s.length < size) s = '0' + s;
    return s;
  }

  function tick() {
    if (!units.days) return;
    var diff = NIKAH_UTC - Date.now();
    if (diff <= 0) {
      units.days.textContent = '00';
      units.hours.textContent = '00';
      units.minutes.textContent = '00';
      units.seconds.textContent = '00';
      if (doneEl) doneEl.hidden = false;
      if (grid) grid.hidden = true;
      return;
    }
    var total = Math.floor(diff / 1000);
    units.days.textContent = pad(Math.floor(total / 86400), 2);
    units.hours.textContent = pad(Math.floor((total % 86400) / 3600), 2);
    units.minutes.textContent = pad(Math.floor((total % 3600) / 60), 2);
    units.seconds.textContent = pad(total % 60, 2);
  }
  tick();
  window.setInterval(tick, 1000);

  /* ---------- Calendar file (.ics) ---------- */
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
      'Sharing Happiness: Mufeeda & Najeha.';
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
      toast('Calendar invite downloaded. Open the file to add the Nikah to your calendar.');
    });
  });

  /* ---------- Share ---------- */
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
      toast(ok ? successMessage : 'Could not copy automatically. Please copy the link from the address bar.');
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () {
        toast(successMessage);
      }, fallback);
    } else {
      fallback();
    }
  }

  function shareInvitation() {
    if (navigator.share) {
      navigator.share({
        title: 'Nikah Invitation · Muhsina & Aqheel Ahamed',
        text: shareText,
        url: shareUrl
      }).catch(function (error) {
        if (error && error.name === 'AbortError') return;
        copyText(shareText + ' ' + shareUrl, 'Invitation copied. Share it with your loved ones.');
      });
    } else {
      copyText(shareText + ' ' + shareUrl, 'Invitation copied. Share it with your loved ones.');
    }
  }

  Array.prototype.forEach.call(document.querySelectorAll('[data-share]'), function (button) {
    button.addEventListener('click', shareInvitation);
  });

  Array.prototype.forEach.call(document.querySelectorAll('[data-share-wa]'), function (button) {
    button.addEventListener('click', function () {
      var href = 'https://wa.me/?text=' + encodeURIComponent(shareText + ' ' + shareUrl);
      window.open(href, '_blank', 'noopener');
    });
  });

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll('[data-reveal]');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    Array.prototype.forEach.call(revealEls, function (el) { el.classList.add('is-in'); });
  } else {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    Array.prototype.forEach.call(revealEls, function (el) { observer.observe(el); });
  }
})();
