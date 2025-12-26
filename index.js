
/*
const path = require("path");
const fs = require("fs");
const os = require("os");
const EventEmitter = require("events");
*/

// ---------------------------------------
// 1-- Log current file path and directory
/*
function logPaths() {
  console.log({
    File: __filename,
    Dir: __dirname
  });
}
logPaths();
*/

// ---------------------------------------
// 2-- Get file name from path
/*
function getFileName(filePath) {
  return path.basename(filePath);
}
console.log(getFileName("/user/files/report.pdf"));
*/

// ---------------------------------------
// 3-- Build path from object
/*
function buildPath(obj) {
  return path.join(obj.dir, obj.name + obj.ext);
}
console.log(buildPath({ dir: "/folder", name: "app", ext: ".js" }));
*/

// ---------------------------------------
// 4-- Get file extension
/*
function getExtension(filePath) {
  return path.extname(filePath);
}
console.log(getExtension("/docs/readme.md"));
*/

// ---------------------------------------
// 5-- Parse path and return name & ext
/*
function parsePath(filePath) {
  const parsed = path.parse(filePath);
  return { Name: parsed.name, Ext: parsed.ext };
}
console.log(parsePath("/home/app/main.js"));
*/

// ---------------------------------------
// 6-- Check if path is absolute
/*
function isAbsolutePath(filePath) {
  return path.isAbsolute(filePath);
}
console.log(isAbsolutePath("/home/user/file.txt"));
*/

// ---------------------------------------
// 7-- Join multiple segments
/*
function joinSegments(...segments) {
  return path.join(...segments);
}
console.log(joinSegments("src", "components", "App.js"));
*/

// ---------------------------------------
// 8-- Resolve relative path
/*
function resolvePath(relPath) {
  return path.resolve(relPath);
}
console.log(resolvePath("./index.js"));
*/

// ---------------------------------------
// 9-- Join two paths
/*
function joinTwoPaths(p1, p2) {
  return path.join(p1, p2);
}
console.log(joinTwoPaths("/folder1", "folder2/file.txt"));
*/

// ---------------------------------------
// 10-- Delete file asynchronously
/*
function deleteFile(filePath) {
  fs.unlink(filePath, () => {
    console.log("The file is deleted.");
  });
}
deleteFile("./file.txt");
*/

// ---------------------------------------
// 11-- Create folder synchronously
/*
function createFolder(folderName) {
  fs.mkdirSync(folderName);
  console.log("Success");
}
createFolder("newFolder");
*/

// ---------------------------------------
// 12-- EventEmitter start event
/*
const emitter = new EventEmitter();

emitter.on("start", () => {
  console.log("Welcome event triggered!");
});

emitter.emit("start");
*/

// ---------------------------------------
// 13-- Emit login event with username
/*
emitter.on("login", (username) => {
  console.log(`User logged in: ${username}`);
});

emitter.emit("login", "Ahmed");
*/

// ---------------------------------------
// 14-- Read file synchronously
/*
function readFileSync(pathName) {
  const data = fs.readFileSync(pathName, "utf-8");
  console.log(data);
}
readFileSync("./notes.txt");
*/

// ---------------------------------------
// 15-- Write to file asynchronously
/*
function writeAsync(pathName, content) {
  fs.writeFile(pathName, content, () => {
    console.log("Async save");
  });
}
writeAsync("./async.txt", "Async save");
*/

// ---------------------------------------
// 16-- Check if file or directory exists
/*
function checkExists(pathName) {
  return fs.existsSync(pathName);
}
console.log(checkExists("./notes.txt"));
*/

// ---------------------------------------
// 17-- Get OS platform and architecture
/*
function getOSInfo() {
  return {
    Platform: os.platform(),
    Arch: os.arch()
  };
}
console.log(getOSInfo());
*/
