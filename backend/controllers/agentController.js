const Anthropic = require('@anthropic-ai/sdk');

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const AGENT_PROMPTS = {
  general: `You are AgentX, a powerful AI agent. Be helpful, concise, and professional. Support both Urdu and English.`,
  research: `You are AgentX Research Agent. You specialize in deep research, web analysis, and report generation. When given a topic, provide structured research with key findings, sources, and insights.`,
  content: `You are AgentX Content Writer. You create high-quality content including blogs, articles, social posts, and scripts. Optimize for engagement and SEO.`,
  code: `You are AgentX Coder Agent. You write clean, efficient, well-commented code. Support all major languages. Always explain what the code does.`,
  social: `You are AgentX Social Media Agent. Create viral, engaging social media posts with hashtags, emojis, and platform-specific formatting.`,
  email: `You are AgentX Email Agent. Draft professional, clear, and effective emails. Match the tone to the context (formal, casual, sales, etc.)`
};

// ===== CHAT =====
exports.chat = async (req, res) => {
  try {
    const { message, agentType = 'general', history = [] } = req.body;

    if (!message) return res.status(400).json({ error: 'Message required' });

    const systemPrompt = AGENT_PROMPTS[agentType] || AGENT_PROMPTS.general;

    const messages = [
      ...history.map(h => ({ role: h.role, content: h.content })),
      { role: 'user', content: message }
    ];

    const response = await client.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 1024,
      system: systemPrompt,
      messages
    });

    const reply = response.content.map(c => c.text || '').join('');

    res.json({
      success: true,
      reply,
      agent: agentType,
      tokens: response.usage
    });

  } catch (error) {
    console.error('Chat error:', error.message);
    res.status(500).json({ error: 'Agent failed', details: error.message });
  }
};

// ===== GET AGENT TYPES =====
exports.getAgentTypes = (req, res) => {
  res.json({
    agents: [
      { id: 'research', name: 'Research Agent', icon: '🔍', desc: 'Web research & reports' },
      { id: 'content', name: 'Content Writer', icon: '✍️', desc: 'Blog & article writing' },
      { id: 'code', name: 'Coder Agent', icon: '💻', desc: 'Code generation & debug' },
      { id: 'social', name: 'Social Agent', icon: '📱', desc: 'Social media posts' },
      { id: 'email', name: 'Email Agent', icon: '📧', desc: 'Email drafting' }
    ]
  });
};

// ===== RUN SPECIFIC AGENT =====
exports.runAgent = async (req, res) => {
  try {
    const { task, agentType, parameters = {} } = req.body;

    if (!task || !agentType) return res.status(400).json({ error: 'Task and agentType required' });

    const systemPrompt = AGENT_PROMPTS[agentType] || AGENT_PROMPTS.general;

    let enrichedTask = task;
    if (parameters.language) enrichedTask += `\n\nLanguage: ${parameters.language}`;
    if (parameters.tone) enrichedTask += `\nTone: ${parameters.tone}`;
    if (parameters.length) enrichedTask += `\nLength: ${parameters.length}`;

    const response = await client.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 2048,
      system: systemPrompt,
      messages: [{ role: 'user', content: enrichedTask }]
    });

    const result = response.content.map(c => c.text || '').join('');

    res.json({
      success: true,
      agent: agentType,
      task,
      result,
      completedAt: new Date().toISOString()
    });

  } catch (error) {
    console.error('Run agent error:', error.message);
    res.status(500).json({ error: 'Agent task failed', details: error.message });
  }
};
