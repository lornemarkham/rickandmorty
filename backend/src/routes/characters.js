const express = require('express');
const characterController = require('../controllers/characterController');

const router = express.Router();

router.get('/', characterController.getAll);
router.get('/:id', characterController.getOne);
router.post('/', characterController.create);

module.exports = router;
