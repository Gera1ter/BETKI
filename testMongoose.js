const mongoose = require('mongoose');
var Topic = require('./models/topic.js').Topic;

async function main() {
  try {
    await mongoose.connect('mongodb://127.0.0.1:27017/testMongooseNeon', {
      serverSelectionTimeoutMS: 5000
    });
    var topic = await Topic.findOne({ nick: 'dodge' });
    if (!topic) {
      topic = new Topic({ title: 'Neon Dodge', nick: 'dodge' });
      await topic.save();
    }
    console.log('Сохранено');
  } finally {
    await mongoose.disconnect();
  }
}

main().catch(function(err) {
  console.error('Ошибка примера Mongoose: ' + err.message);
  process.exitCode = 1;
});
