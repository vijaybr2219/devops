const http = require('http');
http.createServer((req,res)=>{
    res.end("Hello it's me Devops");
    }).listen(8000);