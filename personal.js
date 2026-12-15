/* The Tower Personal: keep the two apps mounted while switching views. */
(() => {
  'use strict';
  const buttons = [...document.querySelectorAll('[data-personal-tab]')];
  const preset = document.querySelector('.app-shell');
  const predictor = document.getElementById('personalPredictor');
  const frame = document.getElementById('predictorFrame');
  if (!preset || !predictor || !frame || buttons.length !== 2) return;
  let active = 'presets', presetScroll = 0;
  function activate(view) {
    if (!['presets', 'predictor'].includes(view) || view === active) return;
    if (active === 'presets') presetScroll = window.scrollY;
    active = view;
    document.body.dataset.personalView = view;
    preset.hidden = view !== 'presets';
    predictor.hidden = view !== 'predictor';
    buttons.forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.personalTab === view));
    });
    if (view === 'predictor' && !frame.hasAttribute('src')) frame.src = 'predictor.html';
    window.scrollTo({top: view === 'presets' ? presetScroll : 0, behavior: 'instant'});
  }
  buttons.forEach(button => button.addEventListener('click', () => activate(button.dataset.personalTab)));
})();
