require("dotenv").config()
const app = require("./src/app.js")
const connectDb= require("./src/db/db.js")
const dns = require("node:dns")
dns.setServers(["8.8.8.8","8.8.4.4"]);

connectDb();

app.listen(3000,()=> {
    console.log("serevr is running on 3000")
})