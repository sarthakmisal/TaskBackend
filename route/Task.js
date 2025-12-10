const express = require('express');
const { authenticate } = require('../middleware/auth');
const taskController = require('../controllers/TaskController');

const router = express.Router();

router.use(authenticate);

router.get('/', taskController.getTasks);
router.get('/:id', taskController.getTaskById);
router.post('/', taskController.createTask);
router.put('/:id', taskController.updateTask);
router.delete('/:id', taskController.deleteTask);

module.exports = router;
