const http= require('http');
const server = http.Server((req,res)=>{
 if(req.url==="/"){
    res.write('this is main page')
    res.end();
 }
 else if(req.url==="/about"){
    res.write('this is about page');
    res.end();
 }
 else if(req.url==="/contact"){
    res.write("8651598551");
    res.end();
 }
 else{
 res.end(
   ` <h1>hello bro this is not the kinda stuff we provide here</h1>`
 )
} 
})
 server.listen(5000)