const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongooseNeon');

const Topic = mongoose.model('Topic', { name: String });

const kitty = new Topic({ name: 'Неон' });
kitty.save().then(() => console.log('Готово'));
