const Article = require('./articles.schema');

const createArticle = async (payload) => {
  const article = new Article(payload);
  return article.save();
};

const updateArticle = async (articleId, update) => {
  return Article.findByIdAndUpdate(articleId, update, { new: true });
};

const deleteArticle = async (articleId) => {
  return Article.findByIdAndDelete(articleId);
};

const getArticlesByUser = async (userId) => {
  return Article.find({ user: userId }).populate('user', '-password');
};

module.exports = {
  createArticle,
  updateArticle,
  deleteArticle,
  getArticlesByUser
};
