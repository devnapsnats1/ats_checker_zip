const unzipper = require('unzipper');
const { extractText } = require('../utils/extractText');
const { cleanText } = require('../utils/cleanText');
const { extractStructuredFeatures } = require('../services/geminiExtractor');
const { computeScore } = require('../services/scoreEngine');
const { explain } = require('../services/geminiExplainer');

/**
 * Score multiple resumes from a ZIP file against a job description
 * Maps structured features to match summary for each resume
 */
const scoreResumesZip = async (req, res) => {
  try {
    const zipFile = req.file;
    const { jobText } = req.body;

    // Validation
    if (!zipFile) {
      return res.status(400).json({ error: 'No ZIP file uploaded.' });
    }

    if (!jobText || typeof jobText !== 'string' || jobText.trim().length === 0) {
      return res.status(400).json({ error: 'Job description text is required.' });
    }

    console.log(`[Batch] Processing ZIP: ${zipFile.originalname} (${zipFile.size} bytes)`);
    console.log(`[Batch] Job description: ${jobText.substring(0, 100)}...`);

    // 1. Extract job features once (same for all resumes)
    const jobFeatures = await extractStructuredFeatures(jobText, true);
    console.log('[Batch] Job features extracted');

    // 2. Parse ZIP and extract resumes
    const resumes = await extractResumesFromZip(zipFile.buffer);
    console.log(`[Batch] Extracted ${resumes.length} resumes from ZIP`);

    if (resumes.length === 0) {
      return res.status(400).json({ error: 'No valid resume files found in ZIP.' });
    }

    // 3. Process each resume
    const results = [];
    const errors = [];

    for (let i = 0; i < resumes.length; i++) {
      const resume = resumes[i];
      try {
        console.log(`[Batch] Processing resume ${i + 1}/${resumes.length}: ${resume.filename}`);

        // Extract features from resume
        const resumeFeatures = await extractStructuredFeatures(resume.text, false);

        // Calculate score
        const { finalScore: score, breakdown } = computeScore(resumeFeatures, jobFeatures);

        // Generate explanation
        let reasons = [];
        let improvements = [];
        try {
          const explanation = await explain({ score, breakdown, resumeFeatures, jobFeatures });
          reasons = explanation.reasons || [];
          improvements = explanation.improvements || [];
        } catch (explainError) {
          console.warn(`[Batch] Explanation generation failed for ${resume.filename}:`, explainError.message);
        }

        // Extract top matching factors
        const matchingFactors = extractTopMatchingFactors(breakdown, resumeFeatures, jobFeatures);

        results.push({
          filename: resume.filename,
          score,
          status: 'success',
          matchingFactors,
          reasons,
          improvements,
          breakdown,
          resumeFeatures
        });
      } catch (error) {
        console.error(`[Batch] Error processing ${resume.filename}:`, error.message);
        errors.push({
          filename: resume.filename,
          error: error.message
        });
      }
    }

    // 4. Sort results by score (highest first)
    results.sort((a, b) => b.score - a.score);

    // 5. Return comprehensive response
    return res.status(200).json({
      success: true,
      jobDescription: jobText.substring(0, 200) + '...',
      totalResumes: resumes.length,
      processedResumes: results.length,
      failedResumes: errors.length,
      results,
      errors: errors.length > 0 ? errors : undefined,
      summary: {
        topMatch: results.length > 0 ? {
          filename: results[0].filename,
          score: results[0].score
        } : null,
        avgScore: results.length > 0 ? Math.round(results.reduce((sum, r) => sum + r.score, 0) / results.length * 100) / 100 : 0,
        scoreRange: results.length > 0 ? {
          min: Math.round(Math.min(...results.map(r => r.score)) * 100) / 100,
          max: Math.round(Math.max(...results.map(r => r.score)) * 100) / 100
        } : null
      }
    });
  } catch (error) {
    console.error('[Batch] Error in batchController:', error);
    return res.status(500).json({
      error: error.message || 'Failed to process batch scoring.'
    });
  }
};

/**
 * Extract all resume files from ZIP buffer
 * Returns array of { filename, text }
 */
async function extractResumesFromZip(zipBuffer) {
  const resumes = [];
  const validExtensions = ['.pdf', '.docx', '.doc'];
  
  const directory = await unzipper.Open.buffer(zipBuffer);
  
  for (const file of directory.files) {
    const filename = file.path;
    const isFile = file.type === 'File';
    const hasValidExtension = validExtensions.some(ext => filename.toLowerCase().endsWith(ext));
    
    if (isFile && hasValidExtension) {
      try {
        const data = await file.buffer();
        const mimeType = getMimeType(filename);
        const text = await extractText(data, mimeType);
        const cleanedText = cleanText(text);
        
        if (cleanedText.trim().length > 0) {
          resumes.push({
            filename: filename.split('/').pop(),
            text: cleanedText
          });
        }
      } catch (error) {
        console.warn(`[ZIP] Failed to process ${filename}:`, error.message);
      }
    }
  }
  
  return resumes;
}

/**
 * Extract top 5 matching factors from breakdown
 * Shows which parameters matched and by how much
 */
function extractTopMatchingFactors(breakdown, resumeFeatures, jobFeatures) {
  // Convert breakdown to array and sort by match score descending
  const factors = Object.entries(breakdown)
    .map(([param, data]) => ({
      parameter: param,
      name: formatParameterName(param),
      match: Math.round(data.match * 100),
      resumeValue: formatValue(resumeFeatures[param]),
      jobValue: formatValue(jobFeatures[param]),
      reason: data.reason || 'No details'
    }))
    .filter(f => f.match > 0) // Only show matched factors
    .sort((a, b) => b.match - a.match)
    .slice(0, 10); // Top 10 factors

  return factors;
}

/**
 * Convert camelCase parameter names to readable format
 */
function formatParameterName(param) {
  return param
    .replace(/([A-Z])/g, ' $1')
    .replace(/^./, str => str.toUpperCase())
    .trim();
}

/**
 * Format values for readability
 */
function formatValue(value) {
  if (Array.isArray(value)) {
    return value.slice(0, 3).join(', ') + (value.length > 3 ? ` +${value.length - 3}` : '');
  }
  if (typeof value === 'object') {
    return JSON.stringify(value);
  }
  return String(value || '-');
}

/**
 * Determine MIME type from filename
 */
function getMimeType(filename) {
  const ext = filename.toLowerCase().slice(-4);
  if (ext === '.pdf') return 'application/pdf';
  if (ext === 'docx') return 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
  if (ext === '.doc') return 'application/msword';
  return 'application/pdf';
}

module.exports = {
  scoreResumesZip
};
