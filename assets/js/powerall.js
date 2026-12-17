const steps = document.querySelectorAll('#steps section');
const tabs = document.querySelectorAll('.jump a');
const controls = document.querySelector('.controls');
const previous = document.querySelector('#previous');
const menu = document.querySelector('.jump');
const title = document.title;

function showStep() {
  const active = Array.from(steps).find(step => '#' + step.id === location.hash);
  for (const step of steps) {
    if (!step.hidden && step !== active) step.querySelector('video')?.pause();
    step.hidden = step !== active;
  }
  for (const tab of tabs) {
    if (active && tab.hash === '#' + active.dataset.group) tab.setAttribute('aria-current', 'step');
    else tab.removeAttribute('aria-current');
  }
  controls.hidden = !active;
  if (!active) {
    document.title = title;
    window.scrollTo(0, 0);
    if (location.hash === '#menu') tabs[0].focus({preventScroll:true});
    return;
  }
  previous.hash = history.state?.from || active.dataset.parent || 'menu';
  const heading = active.querySelector('h2');
  document.title = heading.textContent + ' | ' + title;
  heading.focus({preventScroll:true});
  menu.scrollIntoView({block:'start'});
}

document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
  event.preventDefault();
  if (link === previous && history.state?.from) {
    history.back();
    return;
  }
  const from = link.closest('#steps') ? location.hash : null;
  history.pushState({from}, '', link.hash);
  showStep();
});
window.addEventListener('popstate', showStep);
window.addEventListener('hashchange', showStep);
showStep();
