// An article has the same key whether opened from a tag, a series or a heading link.
function read(path) {
  try { return JSON.parse(localStorage.getItem('reading:' + path)) || {}; }
  catch { return {}; }
}

function update(fields) {
  const path = location.pathname;
  try {
    localStorage.setItem('reading:' + path, JSON.stringify({ ...read(path), ...fields }));
    return true;
  } catch { return false; }
}

const saved = document.querySelector('[data-saved]');
function refreshLists() {
  const onlySaved = saved && location.hash === '#saved';
  for (const story of document.querySelectorAll('[data-story]')) {
    const { bookmarked, progress } = read(story.pathname);
    story.hidden = onlySaved && !bookmarked;
    const label = story.querySelector('[data-status]');
    label.textContent = progress === 100 ? ' · Read' : progress ? ' · ' + progress + '%' : '';
  }
  if (saved) {
    saved.hidden = false;
    saved.setAttribute('aria-pressed', onlySaved);
    saved.parentNode.firstElementChild.setAttribute('aria-current', onlySaved ? 'false' : 'page');
    document.querySelector('[data-empty]').hidden = !!document.querySelector('[data-story]:not([hidden])');
  }
  for (const link of document.querySelectorAll('[data-continue]')) {
    const stories = [...link.closest('.series').querySelectorAll('[data-story]')];
    const current = stories.find(s => read(s.pathname).progress > 0 && read(s.pathname).progress < 100);
    const next = current || stories.find(s => read(s.pathname).progress !== 100);
    const started = stories.some(s => read(s.pathname).progress);
    link.href = (next || stories[0]).href;
    link.textContent = !started ? 'Start reading →' : next ? 'Continue reading →' : 'Read again →';
  }
}
saved?.addEventListener('click', () => { location.hash = location.hash === '#saved' ? '' : 'saved'; });
for (const event of ['pageshow', 'storage', 'hashchange']) window.addEventListener(event, refreshLists);

const bookmark = document.querySelector('[data-bookmark]');
function showBookmark() {
  const active = !!read(location.pathname).bookmarked;
  bookmark.hidden = false;
  bookmark.textContent = active ? 'Saved ✓' : 'Save';
  bookmark.setAttribute('aria-pressed', active);
}

function trackReading(body) {
  showBookmark();
  window.addEventListener('pageshow', showBookmark);
  window.addEventListener('storage', showBookmark);
  bookmark.addEventListener('click', () => {
    if (update({ bookmarked: !read(location.pathname).bookmarked })) showBookmark();
    else bookmark.textContent = 'Storage unavailable';
  });

  const bar = document.querySelector('#reading-progress');
  const resume = document.querySelector('[data-resume]');
  const previous = read(location.pathname).progress;
  // Exclude the links and footer below the article.
  const length = () => Math.max(1, body.getBoundingClientRect().bottom + scrollY - innerHeight);
  if (previous > 0 && previous < 100 && !location.hash) {
    resume.hidden = false;
    resume.textContent = 'Continue reading at ' + previous + '% →';
    resume.onclick = () => {
      resume.hidden = true;
      window.scrollTo(0, length() * previous / 100);
    };
  }
  const links = [...document.querySelectorAll('.toc a')];
  const headings = links.map(a => document.getElementById(decodeURIComponent(a.hash.slice(1))));
  let progress = 0;
  let timer;
  function paint() {
    progress = Math.max(0, Math.min(100, Math.round(scrollY / length() * 100)));
    bar.style.transform = 'scaleX(' + progress / 100 + ')';
    const current = headings.findLastIndex(h => h && h.getBoundingClientRect().top <= 130);
    links.forEach((link, index) => link.setAttribute('aria-current', current === index ? 'location' : 'false'));
  }
  function persist() {
    // Don't erase a previous session on reload, or mark a finished article unread.
    if (progress >= 3 && progress > (read(location.pathname).progress || 0)) update({ progress });
  }
  window.addEventListener('scroll', () => {
    paint();
    clearTimeout(timer);
    timer = setTimeout(persist, 250);
  }, { passive: true });
  window.addEventListener('pagehide', persist);
  window.addEventListener('resize', paint);
  paint();
}

const toc = document.querySelector('.toc');
if (toc) {
  const desktop = matchMedia('(min-width: 960px)');
  const sync = () => { toc.open = desktop.matches; };
  desktop.addEventListener('change', sync);
  toc.querySelector('nav').addEventListener('click', sync);
  sync();
}
const body = document.querySelector('[data-body]');
if (body) trackReading(body);

for (const heading of document.querySelectorAll('.prose :is(h2,h3,h4)[id]')) {
  const anchor = document.createElement('a');
  anchor.href = '#' + encodeURIComponent(heading.id);
  anchor.className = 'permalink';
  anchor.setAttribute('aria-label', 'Link to ' + heading.textContent);
  anchor.textContent = '#';
  heading.append(anchor);
}
for (const code of document.querySelectorAll('.prose pre > code')) {
  const toolbar = document.createElement('div');
  toolbar.className = 'code-tools';
  toolbar.textContent = code.dataset.lang || 'Code';
  const button = document.createElement('button');
  button.textContent = 'Copy';
  button.dataset.copy = code.textContent;
  toolbar.append(button);
  code.parentElement.before(toolbar);
}
for (const button of document.querySelectorAll('[data-copy]')) {
  const label = button.textContent;
  let timer;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      button.textContent = 'Copied ✓';
    } catch { button.textContent = 'Copy unavailable'; }
    clearTimeout(timer);
    timer = setTimeout(() => { button.textContent = label; }, 1800);
  });
}
