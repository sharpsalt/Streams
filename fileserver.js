const fs=require('fs');
const server=require('http').createServer();

server.on('request',(req,res)=>{
    // fs.readFile('./big.file',(err,data)=>{
    //     if(err)throw err;
    //     res.end(data);
    // });
    const src=fs.createReadStream('/big.file');
    src.pipe(res);
});

server.listen(8000);
//to ye localhots:8000 pe load hoga apna dhire dhire
//if you want to see it on terminal 
//then i would say better to use curl 
//curl localhost:8000 to ye terminal me hoga so 
//jab aine kiye ye 1e6 files ka the memory consumption of the terminal have gone till 4gb, this is taking like literally very muhc big size 
//and this is happening when we are not using stream



//now after using stream it is nearly 25MB, //jab hum streams ko use krrhe 
//and jab clients request krrha to hum chunk by chunk streaming krrhe us data ki 
//jisse hume apne memeory me itna jyada data load nhi krna pdrha

















