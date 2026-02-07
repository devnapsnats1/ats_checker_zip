const express = require('express');
const router = express.Router();
const upload = require('../middleware/uploadMiddleware');
const { scoreResumesZip } = require('../controllers/batchController');

/**
 * POST /api/batch/score-zips
 * 
 * Upload a ZIP file with multiple resumes and a job description text
 * Returns ATS scores for all resumes with key matching factors
 * 
 * Request:
 * - Form data with:
 *   - zipFile: ZIP file containing resumes (PDF/DOCX)
 *   - jobText: Job description as text
 * 
 * Response:
 * {
 *   success: true,
 *   totalResumes: 5,
 *   processedResumes: 5,
 *   failedResumes: 0,
 *   results: [
 *     {
 *       filename: "resume_john.pdf",
 *       score: 85.5,
 *       status: "success",
 *       matchingFactors: [
 *         { parameter: "coreSkills", match: 95, reason: "9/10 skills matched" },
 *         { parameter: "tools", match: 88, reason: "8 of 10 tools found" }
 *       ],
 *       reasons: [ "Strong Python skills", "AWS experience" ],
 *       improvements: [ "Add Docker knowledge" ]
 *     }
 *   ],
 *   summary: {
 *     topMatch: { filename: "resume_john.pdf", score: 85.5 },
 *     avgScore: 72.3,
 *     scoreRange: { min: 45.2, max: 85.5 }
 *   }
 * }
 */
router.post('/score-zips', upload.single('zipFile'), scoreResumesZip);

module.exports = router;
