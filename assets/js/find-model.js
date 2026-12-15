const input = document.querySelector('#model');
const cards = [...document.querySelectorAll('.products a')];

function normalise(value) {
  return value.toLowerCase().replace(/[^a-z0-9.]/g, '');
}

function filterProducts() {
  const query = normalise(input.value);
  let count = 0;
  for (const card of cards) {
    const family = card.querySelector('strong').textContent.split(' ')[0];
    const models = card.dataset.models.split(' ').map(code => family + code);
    const terms = [card.textContent, ...models];
    card.hidden = !terms.some(term => normalise(term).includes(query));
    if (!card.hidden) count++;
  }
  document.querySelector('#matches').textContent = count
    ? (query ? count + ' matching series' : '')
    : 'No matching series. Check the full model on the label or call 1300 176 327.';
}

input.addEventListener('input', filterProducts);
filterProducts();
