const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongooseNeon');

var Topic = require('./models/topic.js').Topic;

var topic = new Topic({ title: 'Neon Dodge', nick: 'dodge' });
topic.save().then(() => console.log('Сохранено'));
