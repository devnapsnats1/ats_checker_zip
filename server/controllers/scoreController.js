
const { extractStructuredFeatures } = require('../services/geminiExtractor');
const { computeScore } = require('../services/scoreEngine');
const { explain } = require('../services/geminiExplainer');

const calculateScore = async (req, res) => {
  try {
    const { resume, job } = req.body;

    if (!resume || !job) {
      return res.status(400).json({ error: 'Both resume and job features are required for scoring.' });
    }

    const { finalScore, breakdown } = computeScore(resume, job);

    return res.status(200).json({
      success: true,
      result: {
        score: finalScore,
        breakdown
      }
    });
  } catch (error) {
    console.error('Error in scoreController:', error);
    return res.status(500).json({ 
      error: error.message || 'Failed to calculate score.' 
    });
  }
};

const calculateScoreV2 = async (req, res) => {
  try {
    const { resumeText, jobText } = req.body;

    if (!resumeText || !jobText) {
      return res.status(400).json({ error: 'Both resumeText and jobText are required.' });
    }

    // 1. extract resume features
    const resumeFeatures = await extractStructuredFeatures(resumeText, false);
    console.log('\n📄 Resume Features Extracted:');
    console.log('- Core Skills:', resumeFeatures.coreSkills?.length || 0);
    console.log('- Secondary Skills:', resumeFeatures.secondarySkills?.length || 0);
    console.log('- Tools:', resumeFeatures.tools?.length || 0);
    console.log('- Experience:', resumeFeatures.totalExperience);

    // 2. extract job features
    const jobFeatures = await extractStructuredFeatures(jobText, true);
    console.log('\n💼 Job Features Extracted:');
    console.log('- Core Skills:', jobFeatures.coreSkills?.length || 0);
    console.log('- Secondary Skills:', jobFeatures.secondarySkills?.length || 0);
    console.log('- Tools:', jobFeatures.tools?.length || 0);
    console.log('- Experience Required:', jobFeatures.relevantExperience);

    // 3. compute deterministic score
    const { finalScore: score, breakdown } = computeScore(resumeFeatures, jobFeatures);

    console.log('\n✅ Score calculation complete:');
    console.log('- Final Score:', score + '%');
    console.log('- Total Parameters:', Object.keys(breakdown).length);
    console.log('- Matched Parameters:', Object.values(breakdown).filter(p => p.match > 0).length);

    // 4. generate explanation
    const explanation = await explain({ score, breakdown, resumeFeatures, jobFeatures });

    return res.status(200).json({
      score,
      breakdown,
      resumeFeatures,
      jobFeatures,
      reasons: explanation.reasons || [],
      improvements: explanation.improvements || []
    });
  } catch (error) {
    console.error('Error in calculateScoreV2:', error);
    
    // Extract meaningful error message
    let errorMessage = error.message || 'Failed to calculate score.';
    let statusCode = 500;
    
    // Handle OpenAI API errors
    if (error.status === 429) {
      errorMessage = 'API quota exceeded. Please check your billing or wait for quota reset.';
      statusCode = 429;
    } else if (error.status === 401) {
      errorMessage = 'Invalid API key. Please check your configuration.';
      statusCode = 401;
    } else if (error.error && error.error.message) {
      errorMessage = error.error.message;
    }
    
    return res.status(statusCode).json({ 
      error: errorMessage,
      details: error.message 
    });
  }
};

module.exports = {
  calculateScore,
  calculateScoreV2
};
