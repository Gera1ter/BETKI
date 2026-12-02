var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

/* Тема «Neon Dodge» */
router.get('/dodge', function(req, res, next) {
  res.render('topic', {
    title: 'Neon Dodge',
    picture: '/images/dodge.svg',
    desc: 'Аркада на уклонение: сверху падают фиолетовые и розовые блоки, а игрок уводит от них голубой треугольник. Чем дольше держишься, тем больше счёт и выше скорость.'
  });
});

/* Тема «Управление» */
router.get('/controls', function(req, res, next) {
  res.render('topic', {
    title: 'Управление',
    picture: '/images/controls.svg',
    desc: 'Чтобы взять управление, нажмите на кнопку или на игровое поле. Дальше корабль следует за мышью или пальцем. Той же кнопкой можно вернуть автопилот.'
  });
});

/* Тема «Автопилот» */
router.get('/autoplay', function(req, res, next) {
  res.render('topic', {
    title: 'Автопилот',
    picture: '/images/autoplay.svg',
    desc: 'Пока игрок не взял управление, играет программа: замечает блок прямо над кораблём и уводит корабль в противоположную сторону.'
  });
});

/* Тема «Как устроена игра» */
router.get('/tech', function(req, res, next) {
  res.render('topic', {
    title: 'Как устроена игра',
    picture: '/images/tech.svg',
    desc: 'Игра написана на HTML, CSS и JavaScript без библиотек. Поле рисуется на canvas, а цикл обновления запускается через requestAnimationFrame.'
  });
});

module.exports = router;
