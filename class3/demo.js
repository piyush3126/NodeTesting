const i = require('lodash');
 
let arr=[[1,[3,4,[5]]]];
 let newArr = i.flattenDeep(arr)
 console.log(newArr);