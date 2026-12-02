const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongooseNeon');

var schema = mongoose.Schema({ name: String });

schema.methods.glow = function() {
  console.log(this.name + ' светится');
};

const Topic = mongoose.model('Topic', schema);

const kitty = new Topic({ name: 'Неон' });
kitty.save().then(() => kitty.glow());
