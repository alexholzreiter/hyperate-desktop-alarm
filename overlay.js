(() => {
  'use strict';

  const alarm = document.getElementById('alarm');
  let expiryTimer;

  function hide() {
    alarm.classList.remove('active');
  }

  hyperate.on('message', (state) => {
    if (!state || state.type !== 'desktop-alarm-state') return;
    clearTimeout(expiryTimer);

    const width = Number.isFinite(state.edgeWidth) ? Math.max(1, Math.min(20, state.edgeWidth)) : 7;
    const brightness = Number.isFinite(state.brightness) ? Math.max(10, Math.min(100, state.brightness)) : 85;
    document.documentElement.style.setProperty('--edge', `${width}vmin`);
    document.documentElement.style.setProperty('--brightness', String(brightness / 100));
    alarm.classList.toggle('pulse', state.pulse === true);

    const remaining = Number.isFinite(state.expiresAt) ? state.expiresAt - Date.now() : 0;
    const active = state.active === true && (state.test === true || remaining > 0);
    alarm.classList.toggle('active', active);
    if (active && state.test !== true) {
      expiryTimer = setTimeout(hide, Math.min(60000, remaining));
    }
  });

  // Request a snapshot whether this window starts before or after main.js.
  hyperate.send({ type: 'desktop-alarm-ready' });
})();
