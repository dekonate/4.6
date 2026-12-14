const path = require('path');
const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));

const news = [
  { id: 1, title: 'Node.js 22 переведён в LTS', category: 'Backend', summary: 'Долгосрочная поддержка Node.js 22 началась: обновляйте проекты постепенно и следите за deprecated API.' },
  { id: 2, title: 'Express 5 официально выпущен', category: 'Backend', summary: 'Пятая версия Express упростила асинхронные обработчики маршрутов и убрала устаревшие методы.' },
  { id: 3, title: 'Baseline 2024: новые возможности CSS', category: 'Frontend', summary: 'Контейнерные запросы, :has() и вложенные селекторы доступны во всех основных браузерах.' },
  { id: 4, title: 'Service Worker выходит из экспериментов', category: 'PWA', summary: 'Более 90% браузеров поддерживают полный жизненный цикл Service Worker и Cache Storage API.' },
  { id: 5, title: 'TypeScript 5.5 упростил вывод типов', category: 'Frontend', summary: 'Предикаты типов выводятся автоматически, а конфигурация стала строже по умолчанию.' },
  { id: 6, title: 'ECMAScript 2024 утверждён', category: 'Standards', summary: 'В стандарт вошли Promise.withResolvers, группировка массивов и регулярные выражения с флагом v.' },
  { id: 7, title: 'V8 ускорил разбор JavaScript', category: 'Performance', summary: 'Новый ленивый парсер снизил время старта приложений на 5-10% в средних бандлах.' },
  { id: 8, title: 'HTTP/3 внедряется крупными CDN', category: 'Network', summary: 'Транспорт QUIC уменьшает задержку при потере пакетов и уже включён у большинства провайдеров.' }
];

const tips = [
  { id: 1, title: 'cache.put требует клон', tip: 'Поток Response можно прочитать один раз: возвращайте оригинал браузеру, а в кэш кладите response.clone().' },
  { id: 2, title: 'sw.js только в корне', tip: 'Область видимости Service Worker ограничена папкой файла, поэтому в подпапке он не увидит запросы к корню сайта.' },
  { id: 3, title: 'addAll атомарен', tip: 'Если один путь в APP_SHELL вернёт 404, установка Service Worker провалится целиком. Проверяйте пути.' },
  { id: 4, title: 'rotate() перед сохранением', tip: 'EXIF с ориентацией удаляется при перекодировании, поэтому вертикальные фото со смартфона нужно физически поворачивать.' },
  { id: 5, title: 'event.waitUntil продлевает жизнь', tip: 'Без waitUntil() Service Worker может заснуть раньше, чем завершится фоновое обновление кэша.' }
];

app.get('/api/news', (req, res) => {
  res.json({ serverTime: new Date().toISOString(), items: news });
});

app.get('/api/tips', (req, res) => {
  setTimeout(() => {
    res.json({ updatedAt: new Date().toISOString(), items: tips });
  }, 700);
});

app.listen(PORT, () => {
  console.log(`Сервер запущен: http://localhost:${PORT}`);
});
