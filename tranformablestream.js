const { write } = require('fs');
const {Transform} =require('stream');

const uppercaseTranform=new Transform({
    transform(chunk,encoding,callback){
        this.push(chunk.toString().topUpperCase());
        callback();
    }
});

//example of stranfrom stream

//basically sequence ye hota ki hum pehle proper data ko read krrhe hote hai 
//pjir data ko tranform krrhe hote hai 
//and then aap us data ko final output file me likhna tha 

const writeableStream=fstat.createWriteStream('outfile.txt');

writeableStream.on('finish',()=>{
    console.log('Finished writing to files');
})

//ye s krne ke baad piping ka concept use krte hai apan, like saari streams ko ek saath connect krna hai to pipe method use krna pdega 
 //isse dataflow krpta ahai readable stream, tranformable stream se writable stream me 

ReadableStream.pip(uppercaseTranform).pipe(writeableStream);
  


