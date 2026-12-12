const dialog = document.querySelector('#search');
const input = dialog.querySelector('input');
const results = dialog.querySelector('.results');
const shortcuts = [
  { title: 'Home', url: '/' },
  { title: 'Blog', url: '/posts/' },
  { title: 'Saved articles', url: '/posts/#saved' },
  { title: 'All series', url: '/series/' },
  { title: 'Open shell', action: '[data-shell]' },
  { title: 'Change theme', action: '#theme-toggle' },
];
let index;
let error = false;

function render() {
  const words = input.value.toLowerCase().trim().split(/\s+/);
  const items = [...shortcuts, ...(index || [])];
  const matches = items.filter(item => {
    const text = [item.title, item.section, item.tags, item.text, item.url].join(' ').toLowerCase();
    return words.every(word => text.includes(word));
  });
  results.replaceChildren();
  for (const item of matches) {
    const row = document.createElement(item.url ? 'a' : 'button');
    if (item.url) row.href = item.url;
    row.textContent = item.title;
    const label = document.createElement('span');
    label.textContent = item.action ? 'Run' : item.url.startsWith('https:') ? '↗' : '→';
    row.append(label);
    row.onclick = () => {
      dialog.close();
      if (item.action) document.querySelector(item.action).click();
    };
    results.append(row);
  }
  if (error || !matches.length) {
    const message = document.createElement('p');
    message.textContent = error ? 'Search unavailable. Reopen to retry.' : index ? 'No matches.' : 'Searching…';
    results.append(message);
  }
  results.scrollTop = 0;
}

async function openSearch() {
  input.value = '';
  error = false;
  render();
  dialog.showModal();
  input.focus();
  if (index) return;
  try {
    const response = await fetch('/index.json');
    if (!response.ok) throw new Error(response.statusText);
    index = await response.json();
  } catch { error = true; }
  render();
}
for (const button of document.querySelectorAll('[data-search]')) {
  button.addEventListener('click', openSearch);
}
input.addEventListener('input', render);
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
dialog.addEventListener('keydown', event => {
  const rows = [...results.querySelectorAll('a,button')];
  if (event.key === 'Enter' && event.target === input) {
    event.preventDefault();
    rows[0]?.click();
  }
  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    event.preventDefault();
    const next = rows.indexOf(document.activeElement) + (event.key === 'ArrowDown' ? 1 : -1);
    (rows[next] || input).focus();
  }
});
document.addEventListener('keydown', event => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    if (dialog.open) dialog.close();
    else openSearch();
  }
});
