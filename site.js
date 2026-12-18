const preview = document.querySelector('.demo img');
const choices = [...document.querySelectorAll('[data-img]')];
let selected = 0;
function choose(index) {
  selected = (index + choices.length) % choices.length;
  const choice = choices[selected];
  choices.forEach(item => item.setAttribute('aria-pressed',String(item === choice)));
  preview.src = choice.dataset.img;
  preview.alt = choice.dataset.alt;
}
choices.forEach((choice,index) => choice.addEventListener('click', () => choose(index)));
if (preview) {
  let start;
  preview.addEventListener('touchstart', event => {
    start = event.touches[0];
  }, {passive: true});
  preview.addEventListener('touchend', event => {
    if (!start) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - start.clientX;
    if (Math.abs(dx) > Math.max(40,Math.abs(end.clientY - start.clientY))) choose(selected+(dx < 0 ? 1 : -1));
    start = null;
  }, {passive: true});
}
