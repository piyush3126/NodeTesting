const path = require('path');
// shows seperator
const sep= path.sep;
console.log(`Seperator:"${sep}"`);
// join path
const joinedPath= path.join('hello','piyush','bedu')
console.log(joinedPath);
// getting base path
const base = path.basename(joinedPath);
console.log(base);