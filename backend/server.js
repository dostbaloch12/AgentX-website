const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const agentRoutes = require('./routes/agent');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// ===== MIDDLEWARE =====
app.use(cors({ origin: '*' }));
app.use(express.json());
app.use(express.static('../frontend'));

// ===== ROUTES =====
app.use('/api/agent', agentRoutes);

// ===== HEALTH CHECK =====
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'AgentX Backend Running! 🚀',
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

// ===== START SERVER =====
app.listen(PORT, () => {
  console.log(`\n🚀 AgentX Backend running on http://localhost:${PORT}`);
  console.log(`📡 API: http://localhost:${PORT}/api/agent/chat`);
  console.log(`❤️  Health: http://localhost:${PORT}/api/health\n`);
});
