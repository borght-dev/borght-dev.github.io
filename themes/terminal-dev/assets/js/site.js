import './shell.js';
import './image-zoom.js';
import './reading.js';
import './search.js';

const root = document.documentElement;
const themeButton = document.querySelector('#theme-toggle');
const modes = matchMedia('(prefers-color-scheme: dark)').matches
  ? ['auto', 'light', 'dark']
  : ['auto', 'dark', 'light'];

function displayTheme() {
  const mode = root.dataset.theme || 'auto';
  const next = modes[(modes.indexOf(mode) + 1) % modes.length];
  themeButton.title = 'Theme ' + mode + ' · Switch to ' + next;
  themeButton.setAttribute('aria-label', themeButton.title);
  themeButton.firstElementChild.textContent = { auto: '◐', light: '☀', dark: '☾' }[mode];
  document.querySelector('#theme-label').textContent = mode;
  themeButton.onclick = () => {
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch {}
    displayTheme();
  };
}
displayTheme();

document.querySelector('#print-cv')?.addEventListener('click', () => window.print());
const missing = document.querySelector('#missing-path');
if (missing) missing.textContent = '~' + location.pathname;

for (const demo of document.querySelectorAll('.demo')) {
  const buttons = demo.querySelectorAll('.choices button');
  for (const button of buttons) {
    button.addEventListener('click', () => {
      for (const sibling of buttons) sibling.setAttribute('aria-pressed', sibling === button);
      if (button.dataset.tree !== undefined) {
        const tree = Number(button.dataset.tree);
        const offset = tree * 1000;
        demo.style.setProperty('--tone', 'var(--tree-' + tree + ')');
        demo.querySelector('.command b').textContent = tree ? '❯ fsp ' + tree : '❯ fsp';
        demo.querySelector('.command span').textContent = 'offset +' + offset;
        for (const port of demo.querySelectorAll('[data-port]')) {
          port.textContent = Number(port.dataset.port) + offset;
        }
      } else {
        for (const panel of demo.querySelectorAll('[data-panel]')) {
          panel.hidden = panel.dataset.panel !== button.dataset.choice;
        }
      }
    });
  }
}
