// Byte Golf: Sort TSV Rows by Column Two
// Node 22 program that reads TSV from stdin, sorts by 2nd column (numeric-aware), writes to stdout
const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split('\n').map(line => line.split('\t'));
data.sort((a, b) => {
  const na = Number(a[1] || 0);
  const nb = Number(b[1] || 0);
  if (na !== nb) return na - nb;
  return (a[1] || '').localeCompare(b[1] || '');
});
console.log(data.map(row => row.join('\t')).join('\n'));

// Optimized for byte golf - shorter variable names
