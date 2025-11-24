const UnauthorizedError = require("../errors/unauthorized");
const jwt = require("jsonwebtoken");
const User = require('../api/users/users.schema');

module.exports = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      next(new UnauthorizedError(message));
      }
    const token = authHeader.split(' ')[1];
    const payload = jwt.verify(token, process.env.JWT_SECRET || 'secret');

    const user = await User.findById(payload.id).select('-password');
    if (!user) {
      next(new UnauthorizedError(message));
      }
    req.user = user;
    next();
  } catch (message) {
    next(new UnauthorizedError(message));
  }
};