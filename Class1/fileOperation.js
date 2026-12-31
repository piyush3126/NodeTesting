const {readFileSync, writeFileSync}= require('fs');

writeFileSync('./useDemo.txt',"hello from other side , written by writefileSync", {flag:'a'})
// flag here denotes wheathers the line to be written is ammended or existing text to be deleted then put in new one
const readSession = readFileSync('./useDemo.txt','utf-8');
console.log(readSession);