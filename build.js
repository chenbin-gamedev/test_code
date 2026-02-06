const fs = require('fs');

const str = fs.readFileSync('./dev/stdin').toString('ascii').trim();
 
process.exit();