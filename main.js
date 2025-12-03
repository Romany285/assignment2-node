////////////////////  Assignment2   ///////////////////


// 1. Write a function that logs the current file path and directory.

//console.log(__filename , ";" ,__dirname)



// 2. Write a function that takes a file path and returns its file name.

// const path = require("node:path")
// console.log(path.basename("/user/files/report.pd"))



// 3. Write a function that builds a path from an object

// const path = require("node:path")
// console.log(path.format({ dir: "/folder", name: "app", ext: ".js"}))



// 4. Write a function that returns the file extension from a given file path.

// const path = require("node:path")
// console.log(path.extname("/docs/readme.md"))



// 5. Write a function that parses a given path and returns its name and ext.

// const path = require("node:path")
// const name = path.basename("/home/app/main.js");
// const ext = path.extname("/home/app/main.js");
// console.log({ Name: name, Ext: ext })



// 6. Write a function that checks whether a given path is absolute.

// const path = require("node:path")
// console.log(path.isAbsolute("/home/user/file.txt"))



// 7. Write a function that joins multiple segments

// const path = require("node:path")
// console.log(path.join("src","components", "App.js"))



// 8. Write a function that resolves a relative path to an absolute one.

// const path = require("node:path")
// console.log(path.resolve("./main.js"))



// 9. Write a function that joins two paths.

// const path = require("node:path")
// console.log(path.join("/folder1", "folder2/file.txt"))



// 10. Write a function that deletes a file asynchronously.

// const fs = require("node:fs")
// fs.unlink('./file .txt',(error)=>{
//   if(error){
//     console.log(error)
//   }
//   return console.log("The file.txt is deleted")
// })



// 11. Write a function that creates a folder synchronously.

  // const path = require("node:path")
  // const fs = require("node:fs")
  // function createNewFolder(folder){
  //   if (!fs.existsSync(folder)) {
  //     fs.mkdirSync(folder), { recursive: true }
  //     console.log(`“Success”`);
  //   } else {
  //     console.log(`Folder already exists`);
  //   }
  // }
  // createNewFolder(path.join(__dirname,"Folder"))



// 12. Create an event emitter that listens for a "start" event and logs a welcome message.

// const {EventEmitter} = require("node:events")
// const event = new EventEmitter
// event.on("start",( )=>{
//   console.log("Welcome event triggered!")
// })
// event.emit('start' )



// 13. Emit a custom "login" event with a username parameter.

// const {EventEmitter} = require("node:events")
// const event = new EventEmitter
// event.on("login",(userName)=>{
//   console.log(`User logged in: ${userName}`)
// })
// event.emit('login',"romany")



// 14. Read a file synchronously and log its contents.

// const fs = require("node:fs")
// try{
//   const data = fs.readFileSync( "./file.txt",{encoding:"utf-8"})
//   console.log(data)
// }catch(error){
//   console.log(error)
// }



// 15. Write asynchronously to a file.

// const fs = require("node:fs")
// fs.writeFile('./file.txt','Async save',{flag:'w'},(error)=>{
//   if(error){
//     return console.log(error)
//   }
//   return console.log("Done")
// })



// 16. Check if a directory exists.

// const fs = require("node:fs")
// console.log(fs.existsSync('./folder/'))



// 17. Write a function that returns the OS platform and CPU architecture.

// const os = require("node:os");
// console.log({Platform: os.platform(),Arch: os.arch()});