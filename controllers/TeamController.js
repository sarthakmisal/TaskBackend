const Team = require('../models/Team');
const User = require('../models/User');

// GET all teams
exports.getAllTeams = async (req, res) => {
    try {
        const teams = await Team.find()
            .populate('teamLeaders', 'name email role')
            .populate('members', 'name email role');

        res.json({ success: true, teams });
    } catch (err) {
        res.status(500).json({ success: false, message: 'Server error' });
    }
};

// GET single team
exports.getTeam = async (req, res) => {
    try {
        const team = await Team.findById(req.params.id)
            .populate('teamLeaders', 'name email')
            .populate('members', 'name email');

        if (!team) return res.status(404).json({ success: false, message: 'Team not found' });

        res.json({ success: true, team });
    } catch {
        res.status(500).json({ success: false, message: 'Server error' });
    }
};

// CREATE
exports.createTeam = async (req, res) => {
    try {
        const team = await Team.create({
            name: req.body.name,
            teamLeaders: req.body.teamLeaders || [],
            members: req.body.members || [],
            createdBy: req.user.id
        });

        res.status(201).json({ success: true, team });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
};

// UPDATE
exports.updateTeam = async (req, res) => {
    try {
        const team = await Team.findByIdAndUpdate(req.params.id, req.body, { new: true });

        if (!team) return res.status(404).json({ success: false, message: 'Team not found' });

        res.json({ success: true, team });
    } catch {
        res.status(400).json({ success: false, message: 'Invalid update' });
    }
};

// DELETE
exports.deleteTeam = async (req, res) => {
    try {
        const team = await Team.findByIdAndDelete(req.params.id);

        if (!team) return res.status(404).json({ success: false, message: 'Team not found' });

        res.json({ success: true, message: 'Team deleted' });
    } catch {
        res.status(500).json({ success: false, message: 'Server error' });
    }
};

// ADD MEMBERS
exports.addMembers = async (req, res) => {
    try {
        const team = await Team.findByIdAndUpdate(
            req.params.id,
            { $addToSet: { members: { $each: req.body.members } } },
            { new: true }
        );

        res.json({ success: true, team });
    } catch {
        res.status(400).json({ success: false, message: 'Failed to add members' });
    }
};

// REMOVE MEMBER
exports.removeMember = async (req, res) => {
    try {
        const team = await Team.findByIdAndUpdate(
            req.params.id,
            { $pull: { members: req.params.userId } },
            { new: true }
        );

        res.json({ success: true, team });
    } catch {
        res.status(400).json({ success: false, message: 'Failed to remove member' });
    }
};
