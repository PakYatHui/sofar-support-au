const baseTitle = document.title;
function showTopic() {
  const section = document.querySelector('.detail:target');
  document.title = section ? section.querySelector('h2').textContent + ' | ' + baseTitle : baseTitle;
  if (section) section.focus();
  document.querySelector('main > .back').href = section ? './' : '../';
}
window.addEventListener('hashchange', showTopic);
showTopic();
