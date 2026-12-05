const express=require("express");
const app= express();
const port= process.env.PORT || 3000;
console.log("I am in server.js");
console.log("I am in VMEG");

app.use(express.static("frontend"));

app.listen(port,function(){
    console.log("server is running on port: http://localhost:"+port);
});