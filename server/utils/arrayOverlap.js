const { normalizeToken } = require('./synonymNormalizer');

function calculateOverlap(arr1, arr2) {
  if (!arr1 || !arr2 || arr1.length === 0 || arr2.length === 0) return { ratio: 0, matched: 0, required: 0 };
  
  const set1 = new Set(arr1.map(normalizeToken));
  const set2 = new Set(arr2.map(normalizeToken));
  
  console.log('  Normalized required:', Array.from(set1).slice(0, 5));
  console.log('  Normalized candidate:', Array.from(set2).slice(0, 5));
  
  const intersection = new Set([...set1].filter(item => set2.has(item)));
  const ratio = intersection.size / arr1.length;
  
  if (intersection.size > 0) {
    console.log('  ✅ Matched items:', Array.from(intersection).slice(0, 10));
  }
  
  return { ratio, matched: intersection.size, required: arr1.length };
}

function matchArraysKeywords(required, candidate) {
  if (!required || !candidate || required.length === 0 || candidate.length === 0) {
    return { match: 0, reason: 'No data provided' };
  }
  
  const tokenize = (arr) => {
    const tokens = new Set();
    arr.forEach(str => {
      const words = str.toLowerCase()
        .replace(/[^a-z0-9\s]/g, '')
        .split(/\s+/)
        .filter(w => w.length > 3);
      words.forEach(w => tokens.add(w));
    });
    return tokens;
  };
  
  const tokens1 = tokenize(required);
  const tokens2 = tokenize(candidate);
  
  if (tokens1.size === 0 || tokens2.size === 0) {
    return { match: 0, reason: 'No data provided' };
  }
  
  const intersection = new Set([...tokens1].filter(t => tokens2.has(t)));
  const matched = intersection.size;
  const total = tokens1.size;
  const ratio = matched / total;
  
  if (ratio >= 0.4) return { match: 1, reason: `Strong match (${matched}/${total} keywords)` };
  if (ratio >= 0.15) return { match: 0.7, reason: `Partial match (${matched}/${total} keywords)` };
  if (matched > 0) return { match: 0.4, reason: `Some match (${matched}/${total} keywords)` };
  
  return { match: 0, reason: `Low overlap (${matched}/${total} keywords)` };
}

function matchArrays(required, candidate) {
  if (!required || !candidate || required.length === 0 || candidate.length === 0) {
    console.log('⚠️  matchArrays: Empty arrays', { requiredLen: required?.length || 0, candidateLen: candidate?.length || 0 });
    return { match: 0, reason: 'No data provided' };
  }
  
  console.log('🔍 Comparing:', { 
    required: required.slice(0, 5), 
    candidate: candidate.slice(0, 5),
    requiredTotal: required.length,
    candidateTotal: candidate.length
  });
  
  const { ratio, matched, required: total } = calculateOverlap(required, candidate);
  
  console.log('✓ Match result:', { ratio: ratio.toFixed(2), matched, total });
  
  if (ratio >= 0.4) return { match: 1, reason: `${matched} of ${total} matched` };
  if (ratio >= 0.15) return { match: 0.7, reason: `${matched} of ${total} matched` };
  if (matched > 0) return { match: 0.4, reason: `${matched} of ${total} matched` };
  
  return { match: 0, reason: `Only ${matched} of ${total} matched` };
}

module.exports = { calculateOverlap, matchArrays, matchArraysKeywords };
