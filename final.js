//Since we have a very big module of stream

const fs=require('fs');

const readableStream=fs.createReadStream('largeFile.txt','utf-8');//utf-8 means data will be read as text not as a binary 
//the stream basically allow data to read in small chunks rather than loading it in memory at once

readableStream.on('data',(chunk)=>{
    console.log("Received chunk: ", chunk);
});

//once you reach the end of the fle then this will also run
readableStream.on('end',(chunk)=>{
    console.log("Finished reading file");
});

//.on is basically when we are trying to add listener for this particular stream 
//it will basically try to creaste some sort of event listener here 

//incase if there is an error i am adding listener on top of everything 

readableStream.on('error',(chunk)=>{
    console.error('Error reading file');
});

const file=fs.createWriteStream('./big.file')

for(let i=0;i<=100;i++){
    file.write(`amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
labore et dolore magna aliqua. 1000: lorem ipsum dolor sit amet,
consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore
et dolore magna aliqua\n`);
}

file.end();
//Basically this is an exmple of writable stream 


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
  
//this is how what concept of streaming is this is how you can connect strwaming as well



