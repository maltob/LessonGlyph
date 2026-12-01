(() => {
  const announce = (state, detail = '') => {
    window.lessonGlyphOfflineStatus = { state, detail };
    window.avelithOfflineStatus = window.lessonGlyphOfflineStatus;
    window.dispatchEvent(new Event('lessonglyph-offline-status'));
    window.dispatchEvent(new Event('avelith-offline-status'));
  };

  if (location.protocol === 'file:') {
    announce('file');
    return;
  }
  if (!('serviceWorker' in navigator)) {
    announce('unsupported');
    return;
  }

  announce('checking');
  navigator.serviceWorker.register('./sw.js').then(registration => {
    const currentState = () => {
      if (navigator.serviceWorker.controller) announce('ready');
      else if (registration.active || registration.waiting) announce('installed');
      else if (registration.installing) announce('updating');
      else announce('error', 'No active or installing service worker is registered.');
    };
    const watchWorker = worker => {
      if (!worker) return;
      worker.addEventListener('statechange', () => {
        if (worker.state === 'installed' || worker.state === 'activated') currentState();
        else if (worker.state === 'redundant') {
          if (registration.active) announce('updateFailed');
          else announce('error', 'The browser rejected the service worker during installation.');
        }
      });
    };
    currentState();
    watchWorker(registration.installing);
    navigator.serviceWorker.addEventListener('controllerchange', currentState);
    registration.addEventListener('updatefound', () => {
      announce('updating');
      watchWorker(registration.installing);
    });
  }).catch(error => {
    if (navigator.serviceWorker.controller) announce('updateFailed', error?.message || String(error));
    else announce('error', error?.message || String(error));
  });
})();
