(() => {
  const box = document.querySelector('.ar-zoom');
  const shots = [...document.querySelectorAll('.ar-shoot button')];
  if (!box || !shots.length) return;
  const [close, back, next] = box.querySelectorAll('button');
  let current = 0;
  function show(index) {
    current = (index + shots.length) % shots.length;
    const {src, alt} = shots[current].querySelector('img');
    Object.assign(box.querySelector('img'), {src, alt});
    box.querySelector('p').textContent = (current + 1) + ' / ' + shots.length + ' · ' + alt;
  }
  shots.forEach((shot, i) => shot.addEventListener('click', () => {
    show(i);
    box.showModal();
  }));
  close.onclick = () => box.close();
  box.onclick = event => { if (event.target === box) box.close(); };
  back.onclick = () => show(current - 1);
  next.onclick = () => show(current + 1);
  box.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
  });
})();
