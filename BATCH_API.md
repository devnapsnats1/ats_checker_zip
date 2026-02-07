# Batch Resume Scoring API

## Overview

The Batch API allows you to upload a ZIP file containing multiple resumes and score them all against a single job description in one request. This is perfect for:

- **Recruitment teams** reviewing multiple candidates for one position
- **ATS screening** at scale
- **Comparative analysis** of candidates with ranked results

---

## Endpoint

### `POST /api/batch/score-zips`

Score multiple resumes (in a ZIP file) against a job description.

---

## Request

### Headers
```
Content-Type: multipart/form-data
```

### Body (Form Data)

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `zipFile` | File (ZIP) | Yes | ZIP archive containing resume files (PDF/DOCX) |
| `jobText` | Text | Yes | Job description text to match against |

### Constraints

- **ZIP file size:** Max 50MB
- **Supported formats:** .pdf, .docx, .doc
- **Max resumes per ZIP:** Unlimited (but recommended <100 for performance)
- **Job description:** Plain text, no format restrictions

---

## Response

### Success (200 OK)

```json
{
  "success": true,
  "jobDescription": "Senior Software Engineer with 5+ years...",
  "totalResumes": 5,
  "processedResumes": 5,
  "failedResumes": 0,
  "results": [
    {
      "filename": "john_doe.pdf",
      "score": 85.5,
      "status": "success",
      "matchingFactors": [
        {
          "parameter": "coreSkills",
          "name": "Core Skills",
          "match": 95,
          "resumeValue": "Python, JavaScript, React, ...",
          "jobValue": "Python, JavaScript, React, Vue.js",
          "reason": "9/10 core skills matched"
        },
        {
          "parameter": "tools",
          "name": "Tools",
          "match": 88,
          "resumeValue": "Git, Docker, Kubernetes",
          "jobValue": "Git, Docker, Jenkins, AWS",
          "reason": "3/4 tools found"
        },
        {
          "parameter": "relevantExperience",
          "name": "Relevant Experience",
          "match": 90,
          "resumeValue": "6",
          "jobValue": "5",
          "reason": "6 years of relevant experience (exceeds requirement)"
        },
        {
          "parameter": "projects",
          "name": "Projects",
          "match": 75,
          "resumeValue": "Web scraper, Data analysis tool",
          "jobValue": "Full-stack applications, Scalable systems",
          "reason": "2 relevant projects mentioned"
        }
      ],
      "reasons": [
        "Strong Python and JavaScript expertise",
        "6+ years of relevant experience",
        "Docker and Kubernetes experience aligns with DevOps needs",
        "Demonstrated ability with React framework"
      ],
      "improvements": [
        "Add AWS or cloud platform experience",
        "Mention Jenkins or CI/CD pipeline experience",
        "Include more system design examples",
        "Highlight leadership or mentoring experiences"
      ],
      "breakdown": {
        "coreSkills": { "match": 0.95, "reason": "9/10 core skills matched" },
        "tools": { "match": 0.88, "reason": "3/4 tools found" }
        // ... 28 more parameters
      },
      "resumeFeatures": {
        "coreSkills": ["Python", "JavaScript", "React", ...],
        "totalExperience": 6,
        "relevantExperience": 6,
        // ... all 30 parameters
      }
    },
    {
      "filename": "jane_smith.pdf",
      "score": 72.3,
      "status": "success",
      "matchingFactors": [ ... ]
    }
  ],
  "errors": [
    {
      "filename": "invalid_file.txt",
      "error": "Unsupported file format"
    }
  ],
  "summary": {
    "topMatch": {
      "filename": "john_doe.pdf",
      "score": 85.5
    },
    "avgScore": 74.2,
    "scoreRange": {
      "min": 62.1,
      "max": 85.5
    }
  }
}
```

### Response Fields

#### `results` Array
Each result object contains:

| Field | Type | Description |
|-------|------|-------------|
| `filename` | string | Original resume filename |
| `score` | number | ATS score (0-100%) |
| `status` | string | "success" or error status |
| `matchingFactors` | array | Top 10 matching parameters with details |
| `reasons` | array | AI-generated reasons why this candidate matches |
| `improvements` | array | AI-generated improvement suggestions |
| `breakdown` | object | All 30 parameters with match scores |
| `resumeFeatures` | object | Extracted features from resume |

#### `matchingFactors` Items

| Field | Type | Description |
|-------|------|-------------|
| `parameter` | string | Parameter name (camelCase) |
| `name` | string | Readable parameter name |
| `match` | number | Match percentage (0-100%) |
| `resumeValue` | string | Extracted value from resume |
| `jobValue` | string | Required value from job description |
| `reason` | string | Explanation of why/how it matches |

#### `summary` Object

| Field | Type | Description |
|-------|------|-------------|
| `topMatch` | object | Highest-scoring resume |
| `avgScore` | number | Average score across all resumes |
| `scoreRange` | object | Min and max scores |

---

## Error Responses

### 400 Bad Request

**No ZIP file:**
```json
{
  "error": "No ZIP file uploaded."
}
```

**No job description:**
```json
{
  "error": "Job description text is required."
}
```

**Empty ZIP:**
```json
{
  "error": "No valid resume files found in ZIP."
}
```

### 500 Internal Server Error

```json
{
  "error": "Failed to process batch scoring."
}
```

---

## Usage Examples

### cURL

```bash
curl -X POST http://localhost:5000/api/batch/score-zips \
  -F "zipFile=@resumes.zip" \
  -F "jobText=Senior Software Engineer with 5+ years of experience in Node.js and React..."
```

### JavaScript/Fetch

```javascript
const formData = new FormData();
formData.append('zipFile', zipFileObject);
formData.append('jobText', jobDescription);

const response = await fetch('http://localhost:5000/api/batch/score-zips', {
  method: 'POST',
  body: formData
});

const data = await response.json();
console.log('Top candidate:', data.summary.topMatch);
console.log('Average score:', data.summary.avgScore);

// Display all results sorted by score
data.results.forEach(result => {
  console.log(`${result.filename}: ${result.score}%`);
  console.log('Top factors:');
  result.matchingFactors.slice(0, 5).forEach(factor => {
    console.log(`  - ${factor.name}: ${factor.match}% (${factor.reason})`);
  });
});
```

### Python/Requests

```python
import requests

files = {'zipFile': open('resumes.zip', 'rb')}
data = {'jobText': 'Senior Software Engineer with 5+ years...'}

response = requests.post(
    'http://localhost:5000/api/batch/score-zips',
    files=files,
    data=data
)

results = response.json()
print(f"Processed: {results['processedResumes']} resumes")
print(f"Top match: {results['summary']['topMatch']['filename']}")
print(f"Average score: {results['summary']['avgScore']}%")

# Sort by score
for result in results['results']:
    print(f"\n{result['filename']}: {result['score']}%")
    for factor in result['matchingFactors'][:3]:
        print(f"  {factor['name']}: {factor['match']}%")
```

---

## Performance Notes

- **Processing time:** ~30-60 seconds for 10 resumes (depends on API provider)
- **Large batches:** For >50 resumes, consider splitting into multiple requests
- **Memory usage:** ZIP files are extracted to memory, so large files may require adequate RAM
- **Concurrency:** Each resume is processed sequentially; parallel requests are supported

---

## Workflow

1. **Create ZIP file** with all resume PDFs/DOCXs
   ```
   resumes.zip
   ├── john_doe.pdf
   ├── jane_smith.pdf
   ├── folder/
   │   └── candidate_resume.docx
   └── ...
   ```

2. **POST request** with ZIP and job description

3. **Get results** with:
   - Individual scores for each resume
   - Top matching parameters for each candidate
   - AI-generated reasons and improvements
   - Summary with top match and score statistics

4. **Use data** to:
   - Identify top candidates quickly
   - Understand which skills are missing
   - Generate personalized feedback
   - Make data-driven hiring decisions

---

## Integration with Frontend

The frontend can display results as:

```jsx
<BatchResults data={response}>
  <CandidateRanking results={response.results} />
  <ScoreComparison summary={response.summary} />
  <MatchingFactorsTable candidate={selectedCandidate} />
  <ImprovementsPanel candidate={selectedCandidate} />
</BatchResults>
```

---

## Limitations

- Nested folder structures are flattened (only direct files in ZIP are processed)
- File names must be unique within ZIP
- If multiple resumes have the same filename, last one wins
- Non-PDF/DOCX files are skipped silently

---

## Future Enhancements

- Candidate ranking by tier (top/promising/develop)
- Batch export to CSV (with scores and factors)
- Template-based feedback generation
- Skill gap analysis per candidate
- Diversity metrics and bias detection
- Interview question suggestions based on resume gaps
