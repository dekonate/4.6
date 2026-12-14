if ('serviceWorker' in navigator) {
  window.addEventListener('load', async () => {
    const status = document.getElementById('sw-status');
    try {
      const reg = await navigator.serviceWorker.register('/sw.js');
      status.textContent = 'Service Worker активен, scope: ' + reg.scope;
    } catch (err) {
      status.textContent = 'Ошибка регистрации Service Worker';
    }
  });
}

let deferredPrompt = null;
const installBtn = document.getElementById('install-btn');

window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault();
  deferredPrompt = event;
  installBtn.hidden = false;
});

installBtn.addEventListener('click', async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  await deferredPrompt.userChoice;
  deferredPrompt = null;
  installBtn.hidden = true;
});

window.addEventListener('appinstalled', () => {
  installBtn.hidden = true;
});

const networkStatus = document.getElementById('network-status');

function updateNetworkStatus() {
  networkStatus.textContent = navigator.onLine ? 'Онлайн' : 'Вы офлайн';
}

window.addEventListener('online', updateNetworkStatus);
window.addEventListener('offline', updateNetworkStatus);
updateNetworkStatus();

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[ch]));
}

function renderList(container, items, lineFn) {
  container.innerHTML = items
    .map((item) => `<li class="item">${lineFn(item)}</li>`)
    .join('');
}

async function loadData() {
  const newsList = document.getElementById('news-list');
  const tipsList = document.getElementById('tips-list');
  const newsTime = document.getElementById('news-time');
  const tipsTime = document.getElementById('tips-time');

  try {
    const newsRes = await fetch('/api/news');
    const newsData = await newsRes.json();
    renderList(newsList, newsData.items, (item) =>
      `<strong>${escapeHtml(item.title)}</strong> <span class="tag">${escapeHtml(item.category)}</span><br>${escapeHtml(item.summary)}`
    );
    newsTime.textContent = 'Данные от: ' + newsData.serverTime;
  } catch (err) {
    newsTime.textContent = 'Новости недоступны (нет сети и кэша)';
  }

  try {
    const tipsRes = await fetch('/api/tips');
    const tipsData = await tipsRes.json();
    renderList(tipsList, tipsData.items, (item) =>
      `<strong>${escapeHtml(item.title)}</strong><br>${escapeHtml(item.tip)}`
    );
    tipsTime.textContent = 'Данные от: ' + tipsData.updatedAt;
  } catch (err) {
    tipsTime.textContent = 'Советы недоступны (нет сети и кэша)';
  }
}

document.getElementById('refresh-btn').addEventListener('click', loadData);

loadData();
