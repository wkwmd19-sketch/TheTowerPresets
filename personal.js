/* The Tower Personal — preserve all three mounted views. */
(() => {
  'use strict';
  const buttons=[...document.querySelectorAll('[data-personal-tab]')];
  const panes={presets:document.getElementById('presetApp'),predictor:document.getElementById('personalPredictor'),reroll:document.getElementById('personalReroll')};
  const frames={predictor:[document.getElementById('predictorFrame'),'predictor.html'],reroll:[document.getElementById('rerollFrame'),'reroll.html?v=1.3.0']};
  if(Object.values(panes).some(p=>!p)||buttons.length!==3)return;
  let active='presets',presetScroll=0;
  function activate(view){
    if(!Object.hasOwn(panes,view)||view===active)return;
    if(active==='presets')presetScroll=window.scrollY;
    active=view;document.body.dataset.personalView=view;
    Object.entries(panes).forEach(([name,pane])=>{pane.hidden=name!==view;});
    buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.personalTab===view)));
    if(frames[view]){const [frame,url]=frames[view];if(frame&&!frame.hasAttribute('src'))frame.src=url;}
    window.scrollTo({top:view==='presets'?presetScroll:0,behavior:'instant'});
  }
  buttons.forEach(b=>b.addEventListener('click',()=>activate(b.dataset.personalTab)));
})();
