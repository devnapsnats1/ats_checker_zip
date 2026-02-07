const SYNONYMS = {
  'react': 'react',
  'reactjs': 'react',
  'react.js': 'react',
  'next': 'nextjs',
  'nextjs': 'nextjs',
  'next.js': 'nextjs',
  'node': 'nodejs',
  'nodejs': 'nodejs',
  'node.js': 'nodejs',
  'nest': 'nestjs',
  'nestjs': 'nestjs',
  'express': 'expressjs',
  'expressjs': 'expressjs',
  'mongo': 'mongodb',
  'mongodb': 'mongodb',
  'postgres': 'postgresql',
  'postgresql': 'postgresql',
  'mysql': 'mysql',
  'sql': 'sql',
  'javascript': 'javascript',
  'js': 'javascript',
  'typescript': 'typescript',
  'ts': 'typescript',
  'python': 'python',
  'py': 'python',
  'java': 'java',
  'c++': 'cpp',
  'cpp': 'cpp',
  'c#': 'csharp',
  'csharp': 'csharp',
  'html': 'html',
  'css': 'css',
  'aws': 'aws',
  'azure': 'azure',
  'docker': 'docker',
  'kubernetes': 'kubernetes',
  'k8s': 'kubernetes',
  'git': 'git',
  'github': 'git',
  'gitlab': 'git',
  'btech': 'bachelor',
  'be': 'bachelor',
  'bs': 'bachelor',
  'bsc': 'bachelor',
  'bachelor': 'bachelor',
  'mca': 'master',
  'mtech': 'master',
  'ms': 'master',
  'master': 'master',
  'web developer': 'developer',
  'software engineer': 'developer',
  'developer': 'developer',
  'engineer': 'engineer',
  'technology': 'technology',
  'it': 'technology',
  'software': 'software',
  'tech': 'technology'
};

function normalizeToken(token) {
  if (!token) return '';
  let lower = token.toLowerCase().trim()
    .replace(/\.js$/i, 'js')
    .replace(/\./g, '')
    .replace(/[\s-_]/g, '');
  
  // Check exact match first
  if (SYNONYMS[lower]) return SYNONYMS[lower];
  
  // Check if it contains key patterns
  for (const [key, value] of Object.entries(SYNONYMS)) {
    if (lower.includes(key.replace(/[\s-_]/g, '')) || key.replace(/[\s-_]/g, '').includes(lower)) {
      return value;
    }
  }
  
  return lower;
}

function normalizeTokens(arr) {
  if (!Array.isArray(arr)) return [];
  return arr.map(normalizeToken);
}

function areSimilar(text1, text2) {
  if (!text1 || !text2) return false;
  const t1 = normalizeToken(text1);
  const t2 = normalizeToken(text2);
  return t1 === t2 || text1.toLowerCase().includes(text2.toLowerCase()) || text2.toLowerCase().includes(text1.toLowerCase());
}

module.exports = { normalizeToken, normalizeTokens, areSimilar };
