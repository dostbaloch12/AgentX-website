# ⬡ AgentX — AI Agent Website

Full-stack AI Agent website with frontend + backend.

## 📁 Folder Structure

```
ai-agent-website/
├── frontend/
│   ├── index.html        ← Main page
│   ├── css/style.css     ← All styles
│   └── js/app.js         ← Frontend logic
│
├── backend/
│   ├── server.js              ← Express server
│   ├── routes/agent.js        ← API routes
│   ├── controllers/
│   │   └── agentController.js ← Claude AI logic
│   ├── package.json
│   └── .env.example
│
└── README.md
```

## 🚀 Setup

### Frontend (Direct Open)
```
Just open frontend/index.html in your browser!
```

### Backend (Optional - for production)
```bash
cd backend
npm install
cp .env.example .env
# Add your ANTHROPIC_API_KEY in .env
npm start
```

## ⚡ Features
- 🤖 Multi-agent system (Research, Writer, Coder, Social, Email)
- 💬 Live AI chat demo
- 📊 Analytics dashboard
- 💰 Pricing plans
- 🌙 Dark futuristic UI
- 📱 Fully responsive

## 🔑 API Keys
Get your Anthropic API key from: https://console.anthropic.com
