function normalizeLang(code) {
  if (Object.hasOwn(SITE_COPY, code)) return code;
  if (code === 'zh' || code === 'zh-CN') return 'zh-Hans';
  if (code === 'pt') return 'pt-BR';
  return 'en';
}

function queryLang() {
  let saved;
  try { saved = localStorage.getItem('humandrive_lang'); } catch {}
  return new URL(location.href).searchParams.get('lang') || saved || 'en';
}

function applyLang(code) {
  const lang = normalizeLang(code);
  const copy = SITE_COPY[lang];
  document.documentElement.lang = lang;
  document.getElementById('language').value = lang;

  document.querySelectorAll('[data-i18n]').forEach(element => {
    let value = copy;
    for (const key of element.dataset.i18n.split('.')) value = value?.[key];
    if (typeof value === 'string') element.textContent = value;
  });
  document.title = 'HumanDrive — ' + copy.title.replace('\n', ' ');
  document.querySelector('meta[name="description"]').content = copy.description + ' ' + copy.free;

  document.querySelectorAll('[data-local-link]').forEach(link => {
    const url = new URL(link.href);
    url.searchParams.set('lang', lang);
    link.href = url.href;
  });
  document.querySelectorAll('[data-store]').forEach(link => {
    link.setAttribute('aria-label', copy[link.dataset.store === 'apple' ? 'storeApple' : 'storeGoogle']);
  });
  document.querySelectorAll('[data-screen]').forEach(image => {
    image.src = 'assets/screenshots/' + lang + '-' + image.dataset.screen + '.webp';
    const title = { compose: 'saveTitle', detail: 'savedTitle', search: 'findTitle' }[image.dataset.screen];
    image.alt = copy[title] + ' — ' + copy.demo;
  });

  document.querySelectorAll('[data-screen-link]').forEach(link => {
    link.href = 'assets/screenshots/' + lang + '-' + link.dataset.screenLink + '.webp';
    link.setAttribute('aria-label', copy.fullImage);
  });

  const url = new URL(location.href);
  url.searchParams.set('lang', lang);
  history.replaceState({}, '', url.pathname + url.search + url.hash);
  try { localStorage.setItem('humandrive_lang', lang); } catch {}
}

document.getElementById('language').addEventListener('change', event => applyLang(event.target.value));
applyLang(queryLang());
