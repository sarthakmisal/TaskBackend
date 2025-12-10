const express = require('express');
const { authenticate, authorize } = require('../middleware/auth');
const teamController = require('../controllers/TeamController');
const User = require('../models/User');

const router = express.Router();

// all routes require login
router.get('/getUsers', async(req,res)=>{
    // res.send('hello')
    const users = await User.find({ role: 'member' }).select('name email');

    res.json(users)
})
router.use(authenticate);

// basic CRUD
router.get('/', teamController.getAllTeams);
router.get('/:id', teamController.getTeam);

router.post('/', authorize('admin', 'team_leader'), teamController.createTeam);
router.put('/:id', authorize('admin', 'team_leader'), teamController.updateTeam);

router.delete('/:id', authorize('admin'), teamController.deleteTeam);

// member operations
router.post('/:id/members', authorize('admin', 'team_leader'), teamController.addMembers);
router.delete('/:id/members/:userId', authorize('admin', 'team_leader'), teamController.removeMember);

module.exports = router;
