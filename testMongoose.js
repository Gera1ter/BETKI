const mongoose = require('mongoose');
const Topic = mongoose.model('Topic', { name: String });

async function main() {
  try {
    await mongoose.connect('mongodb://127.0.0.1:27017/testMongooseNeon', {
      serverSelectionTimeoutMS: 5000
    });
    const kitty = new Topic({ name: 'Неон' });
    await kitty.save();
    console.log('Готово');
  } finally {
    await mongoose.disconnect();
  }
}

main().catch(function(err) {
  console.error('Ошибка примера Mongoose: ' + err.message);
  process.exitCode = 1;
});
