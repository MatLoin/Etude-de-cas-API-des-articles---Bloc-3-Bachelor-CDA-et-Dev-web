const express = require('express');
const router = express.Router();
const controller = require('./articles.controller');
const authMiddleware = require('../../middlewares/auth'); 

router.post('/', authMiddleware, controller.create);

router.put('/:id', authMiddleware, controller.update);

router.delete('/:id', authMiddleware, controller.remove);

module.exports = router;
