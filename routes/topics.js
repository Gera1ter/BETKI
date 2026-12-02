var express = require('express');
var router = express.Router();
var Topic = require('../models/topic').Topic;
var checkAuth = require('../middlewares/checkAuth.js');

/* Страница темы */
router.get('/:nick', checkAuth, async function(req, res, next) {
  var found = await Topic.find({ nick: req.params.nick });
  console.log(found);
  if (!found.length) return next(new Error('Нет такой темы в справочнике Neon Arcade'));
  var topic = found[0];
  res.render('topic', {
    title: topic.title,
    picture: topic.avatar,
    desc: topic.desc
  });
});

module.exports = router;
