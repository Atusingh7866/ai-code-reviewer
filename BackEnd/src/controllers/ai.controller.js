const aiService = require("../services/ai.service");


module.exports.getReview = async (req, res) => {
  console.log('AI Review request - Body:', req.body);

  const { code, language } = req.body;

  if (!code) {
    return res.status(400).json({ error: 'Code is required' });
  }

  try {
    const response = await aiService(code);
    console.log('AI Service response length:', response?.length || 'empty');
    res.json({ 
      success: true, 
      review: response || 'No review generated',
      language 
    });
  } catch (error) {
    console.error('AI Service error:', error);
    res.status(500).json({ 
      error: 'AI review service failed', 
      details: error.message 
    });
  }
};

