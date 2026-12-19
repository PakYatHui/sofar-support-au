const sections = [...document.querySelectorAll('#steps section')];
const labels = ['Link ports', 'DIP switches', 'Software settings', 'Firmware', 'Restart and verify'];
const previous = document.querySelector('#previous');
const progress = document.querySelector('progress');
const menu = document.querySelector('details');
const root = previous.getAttribute('href');

function showCheck() {
  const active = sections.find(item => '#' + item.id === location.hash) || sections[0];
  for (const item of sections) item.hidden = item !== active;
  menu.open = false;
  const heading = active.querySelector('h2');
  const step = Number(active.dataset.step);

  progress.style.display = step ? 'block' : 'none';
  if (step) progress.value = step;
  document.querySelector('#stage').textContent = step
    ? 'Step ' + step + ' of 5 · ' + labels[step - 1] : 'Parallel system';
  const from = history.state?.from;
  previous.href = from || (active.id === 'p1' ? root : '#p1');
  previous.textContent = from ? '← Back' : active.id === 'p1' ? '← Commissioning' : '← First check';
  document.title = heading.textContent + ' | ESI parallel commissioning';
  heading.tabIndex = -1;
  heading.focus({preventScroll:true});
  window.scrollTo(0, 0);
}

document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button) return;
  event.preventDefault();
  if (link === previous && history.state?.from) {
    history.back();
    return;
  }
  if (link.hash !== (location.hash || '#p1')) {
    const from = link.id === 'reset' ? null : location.hash || '#p1';
    history.pushState({from}, '', link.hash);
  }
  showCheck();
});
window.addEventListener('popstate', showCheck);
showCheck();
