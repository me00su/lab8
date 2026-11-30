// Подсвечиваем ссылку текущей страницы в меню
var current = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('nav a').forEach(function (a) {
  if (a.getAttribute('href') === current) {
    a.classList.add('active');
  }
});
