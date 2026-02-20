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

for(let i=0;i<=1e6;i++){
    file.write(`amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
labore et dolore magna aliqua. 1000: lorem ipsum dolor sit amet,
consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore
et dolore magna aliqua\n`);
}

file.end();
//Basically this is an exmple of writable stream 


