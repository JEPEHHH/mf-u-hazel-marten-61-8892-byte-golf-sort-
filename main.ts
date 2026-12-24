// Byte Golf: Sort TSV Rows by Column Two
const fs=require('fs');let a=fs.readFileSync(0,'utf8').trim().split('\n').map(x=>x.split('\t'));a.sort((x,y)=>{const a=+(x[1]||0),b=+(y[1]||0);return a-b?a-b:((x[1]||'').localeCompare(y[1]||''))});console.log(a.map(x=>x.join('\t')).join('\n')));
