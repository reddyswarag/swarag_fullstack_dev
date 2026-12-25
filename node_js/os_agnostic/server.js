import http from 'node:http'
import { serveStatic } from './utils/serveStatic.js'
import {getData} from './utils/getData.js'
import {handleGet, handlePost, handleNews} from './handlers/routeHandlers.js'
const PORT = 8000



/*
Challenge 1:
1. Get the name of the directory holding this server.js file and store it to a const ‘__dirname’.
*/
const __dirname = import.meta.dirname

const server = http.createServer(async (req, res) => {
    console.log(__dirname)
    if(req.url.startsWith('/api')){

        if(req.url === '/api/news'){
            return handleNews(req, res)
        }else if(req.method === 'GET'){
            handleGet(res)

        }else if(req.method === 'POST'){
            handlePost(req, res)
        }

    }else if(!req.url.startsWith('/api')){

        return await serveStatic(__dirname, res, req)  

    }else{

    }

})
server.listen(PORT, ()=> console.log(`Connected on port: ${PORT}`))