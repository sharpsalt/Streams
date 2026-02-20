// Since we have a very big module of stream

import * as fs from "fs";
import { ReadStream, WriteStream } from "fs";

// Create readable stream
const readableStream: ReadStream = fs.createReadStream(
  "largeFile.txt",
  { encoding: "utf-8" } // means data will be read as text not binary
);

// Stream allows data to be read in small chunks instead of loading entire file into memory

readableStream.on("data", (chunk: string) => {
  console.log("Received chunk:", chunk);
});

// Once file reading is completed
readableStream.on("end", () => {
  console.log("Finished reading file");
});

// In case of error
readableStream.on("error", (err: Error) => {
  console.error("Error reading file:", err.message);
});

// Create write stream
const file: WriteStream = fs.createWriteStream("./big.file");

for (let i = 0; i <= 100; i++) {
  file.write(`amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
labore et dolore magna aliqua. 1000: lorem ipsum dolor sit amet,
consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore
et dolore magna aliqua\n`);
}

// Always close the stream when done writing
file.end();