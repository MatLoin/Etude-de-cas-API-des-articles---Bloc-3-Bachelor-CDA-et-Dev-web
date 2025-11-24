// api/articles/articles.controller.js
const articleService = require('./articles.service');

const create = async (req, res, next) => {
  try {
    // req.user must be the full user object (voir middleware)
    const payload = {
      title: req.body.title,
      content: req.body.content,
      status: req.body.status, // optional
      user: req.user._id
    };

    const article = await articleService.createArticle(payload);
    // real-time: emit via socket.io (if configured)
    const io = req.app.get('io');
    if (io) io.emit('article:created', article);

    return res.status(201).json(article);
  } catch (err) {
    next(err);
  }
};

const update = async (req, res, next) => {
  try {
    // only admin can update (controller en force)
    if (!req.user || req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Forbidden' });
    }

    const articleId = req.params.id;
    const updateData = {
      title: req.body.title,
      content: req.body.content,
      status: req.body.status
    };

    const updated = await articleService.updateArticle(articleId, updateData);
    if (!updated) return res.status(404).json({ message: 'Not found' });

    const io = req.app.get('io');
    if (io) io.emit('article:updated', updated);

    return res.json(updated);
  } catch (err) {
    next(err);
  }
};

const remove = async (req, res, next) => {
  try {
    if (!req.user || req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Forbidden' });
    }
    const articleId = req.params.id;
    const removed = await articleService.deleteArticle(articleId);
    if (!removed) return res.status(404).json({ message: 'Not found' });

    const io = req.app.get('io');
    if (io) io.emit('article:deleted', removed);

    return res.status(204).send();
  } catch (err) {
    next(err);
  }
};

module.exports = {
  create,
  update,
  remove
};
