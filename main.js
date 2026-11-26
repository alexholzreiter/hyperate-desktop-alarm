// Desktop Alarm: only heart rate and an overlay; no network or stored data.
(() => {
  'use strict';

  // Over the internet a value comes about every 5 s, with gaps of up to 30 s: only a minute
  // without one counts as a pause.
  const STALE_MS = 60000;
  const defaults = { limit: 120, margin: 5, edgeWidth: 7, brightness: 85, pulse: true, test: false };
  let settings = { ...defaults };
  let settingsRevision = 0;
  let bpm = null;
  let receivedAt = 0;
  let alarm = false;
  let staleTimer;

  function number(value, fallback, min, max) {
    return typeof value === 'number' && Number.isFinite(value)
      ? Math.min(max, Math.max(min, value)) : fallback;
  }

  function normalize(values) {
    const v = values && typeof values === 'object' ? values : {};
    return {
      limit: number(v.limit, defaults.limit, 30, 240),
      margin: number(v.margin, defaults.margin, 1, 30),
      edgeWidth: number(v.edgeWidth, defaults.edgeWidth, 1, 20),
      brightness: number(v.brightness, defaults.brightness, 10, 100),
      pulse: typeof v.pulse === 'boolean' ? v.pulse : defaults.pulse,
      test: typeof v.test === 'boolean' ? v.test : defaults.test
    };
  }

  function update(reset = false) {
    const fresh = bpm !== null && Date.now() - receivedAt < STALE_MS;
    const previous = alarm;
    if (reset) alarm = false;
    if (!fresh) alarm = false;
    else if (bpm >= settings.limit) alarm = true;
    else if (bpm <= settings.limit - settings.margin) alarm = false;

    if (previous !== alarm) {
      hyperate.log(alarm ? `Alarm aktiv: ${bpm} BPM` : 'Alarm aus');
    }
    hyperate.send({
      type: 'desktop-alarm-state',
      active: settings.test || alarm,
      test: settings.test,
      edgeWidth: settings.edgeWidth,
      brightness: settings.brightness,
      pulse: settings.pulse,
      // The overlay also expires the alarm if this part stops sending updates.
      expiresAt: receivedAt + STALE_MS
    });
  }

  hyperate.on('heartRate', (data) => {
    const value = data && data.bpm;
    bpm = typeof value === 'number' && Number.isFinite(value) && value > 0 && value <= 300
      ? value : null;
    receivedAt = Date.now();
    clearTimeout(staleTimer);
    update();
    if (bpm !== null) staleTimer = setTimeout(() => update(), STALE_MS);
  });

  hyperate.on('settings', (values) => {
    settingsRevision += 1;
    settings = normalize(values);
    update(true);
  });

  hyperate.on('message', (data) => {
    if (data && data.type === 'desktop-alarm-ready') update();
  });

  // Subscribe first, so a slow initial settings read cannot overwrite a live change.
  const initialRevision = settingsRevision;
  Promise.resolve().then(() => hyperate.settings.get()).then((values) => {
    if (settingsRevision === initialRevision) {
      settings = normalize(values);
      update(true);
    }
  }).catch((error) => {
    hyperate.log(`Einstellungen konnten nicht geladen werden: ${String(error)}`);
    update();
  });

  update();
  hyperate.log('Desktop Alarm bereit. Ausprobieren: Testen › Durch die Zonen, oder die Einstellung „Testen“.');
})();
