const express = require('express');
const router = express.Router();
const agentController = require('../controllers/agentController');

// Chat with AI Agent
router.post('/chat', agentController.chat);

// Get all agent types
router.get('/types', agentController.getAgentTypes);

// Run specific agent task
router.post('/run', agentController.runAgent);

module.exports = router;
