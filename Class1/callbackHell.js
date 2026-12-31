
const {readFile, writeFile}= require('fs');
console.log("before reading file");

readFile('./session1.txt',"utf8",(err,result)=>{
    //callback 
    if(err){
        console.log(err+' first read error occured')
        return
    }
    const first = result;

    readFile('./useDemo.txt','utf-8', (err,result)=>{
        if(err){
            console.log(err+ ' error second read');
            return;
        }
        const second = result;

     writeFile(
        './writeresultofcallbackHEll.txt',
        `result : ${first},${second}`,
        (err,result)=>{
            if(err){
                console.log(err+`write error`)
                return;
            }
            console.log(result)
        }
    )
    })
   
})
 console.log("after reading file")