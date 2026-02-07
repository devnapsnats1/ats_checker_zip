require('dotenv').config();
const app = require('./app');

// Validate Environment Variables - check for at least one API key
const hasGemini = process.env.GEMINI_API_KEY && 
                  process.env.GEMINI_API_KEY !== 'sk-your-openai-key-here' &&
                  process.env.GEMINI_API_KEY.trim() !== '';

const hasOpenAI = process.env.OPENAI_API_KEY && 
                  process.env.OPENAI_API_KEY !== 'sk-your-openai-key-here' &&
                  process.env.OPENAI_API_KEY.trim() !== '';

if (!hasGemini && !hasOpenAI) {
  console.warn('⚠️ WARNING: No API keys configured.');
  console.warn('AI features will not work until you add:');
  console.warn('  - GEMINI_API_KEY (get from https://aistudio.google.com/)');
  console.warn('  - or OPENAI_API_KEY (get from https://platform.openai.com/)');
  console.warn('\nServer continuing in limited mode for testing...\n');
}

if (hasGemini && hasOpenAI) {
  console.log('✨ Dual AI mode: Both Gemini and OpenAI keys detected (automatic fallback enabled)');
} else if (hasGemini) {
  console.log('🔑 Using Gemini API only');
} else if (hasOpenAI) {
  console.log('🔑 Using OpenAI API only');
}

// Railway uses PORT environment variable
const PORT = process.env.PORT || 5000;

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📡 AI features enabled`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
});