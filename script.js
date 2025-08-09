// Tips of the day randomizer
const ecoTips = [
  'Use a low-flow showerhead to save water.',
  'Collect rainwater for garden irrigation.',
  'Compost kitchen waste to enrich soil.',
  'Replace incandescent bulbs with LED bulbs.',
  'Unplug chargers when not in use to avoid standby power.'
];

function showRandomTip(){
  const el = document.getElementById('dailyTip');
  if(!el) return;
  const idx = Math.floor(Math.random()*ecoTips.length);
  el.textContent = ecoTips[idx];
}

document.addEventListener('DOMContentLoaded',()=>{
  showRandomTip();
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click',function(e){
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if(target) target.scrollIntoView({behavior:'smooth'});
    })
  })
})
