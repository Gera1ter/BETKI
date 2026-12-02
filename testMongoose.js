const mongoose = require('mongoose');
var schema = mongoose.Schema({ name: String });

schema.methods.glow = function() {
  console.log(this.name + ' светится');
};

const Topic = mongoose.model('Topic', schema);

async function main() {
  try {
    await mongoose.connect('mongodb://127.0.0.1:27017/testMongooseNeon', {
      serverSelectionTimeoutMS: 5000
    });
    const kitty = new Topic({ name: 'Неон' });
    await kitty.save();
    kitty.glow();
  } finally {
    await mongoose.disconnect();
  }
}

main().catch(function(err) {
  console.error('Ошибка примера Mongoose: ' + err.message);
  process.exitCode = 1;
});
