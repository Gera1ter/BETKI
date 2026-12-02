var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

/* Тема «Neon Dodge» */
router.get('/dodge', function(req, res, next) {
  res.send('<h1>Тема «Neon Dodge»</h1>');
});

/* Тема «Управление» */
router.get('/controls', function(req, res, next) {
  res.send('<h1>Тема «Управление»</h1>');
});

/* Тема «Автопилот» */
router.get('/autoplay', function(req, res, next) {
  res.send('<h1>Тема «Автопилот»</h1>');
});

/* Тема «Как устроена игра» */
router.get('/tech', function(req, res, next) {
  res.send('<h1>Тема «Как устроена игра»</h1>');
});

module.exports = router;
