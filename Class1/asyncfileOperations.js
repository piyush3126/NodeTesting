const {readFile, writeFile}= require('fs');
console.log("before reading file");

readFile('./session1.txt',"utf8",(err,result)=>{
    //callback 
    if(err){
        console.log(err+' error occured')
        return
    }
    console.log(result);
})
 console.log("after reading file")