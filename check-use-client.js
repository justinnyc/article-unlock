const fs = require('fs');
const path = require('path');

function checkFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  const firstLine = content.split('\n')[0].trim();
  
  if (content.includes('useState') || content.includes('useEffect')) {
    if (firstLine !== "'use client'" && firstLine !== '"use client"') {
      console.log(`❌ ${filePath} - Missing or misplaced 'use client'`);
      return false;
    }
  }
  
  if (firstLine === "'use client'" || firstLine === '"use client"') {
    console.log(`✅ ${filePath} - 'use client' correctly placed`);
  }
  
  return true;
}

function scanDir(dir) {
  const files = fs.readdirSync(dir);
  files.forEach(file => {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    
    if (stat.isDirectory() && !file.includes('node_modules') && !file.startsWith('.')) {
      scanDir(fullPath);
    } else if (file.endsWith('.tsx') || file.endsWith('.jsx')) {
      checkFile(fullPath);
    }
  });
}

console.log('Checking for use client issues...\n');
scanDir('./components');
scanDir('./app');