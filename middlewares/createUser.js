var User = require('../models/user').User;

module.exports = async function(req, res, next) {
  res.locals.user = null;
  try {
    // findById возвращает один документ или null, а не массив
    res.locals.user = await User.findById(req.session.user_id);
    next();
  } catch (err) {
    next(err);
  }
};
