import http from 'node:http'
import { serveStatic } from './utils/serveStatic.js'
const PORT = 8000
/*
Challenge 1:
1. Get the name of the directory holding this server.js file and store it to a const ‘__dirname’.
*/
const __dirname = import.meta.dirname

const server = http.createServer(async (req, res) => {
    console.log(__dirname)
    await serveStatic(__dirname, res, req)  

})
server.listen(PORT, ()=> console.log(`Connected on port: ${PORT}`))