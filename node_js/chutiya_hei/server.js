// creating a server and sending response for get method - nodejs basics

import http from 'node:http'
import fs from 'node:fs'
const PORT = 8000

const server = http.createServer((req,res)=>{
    if (req.url === '/') {
        
        res.setHeader('Content-Type', 'text/html')
        res.write('copyright @theBhenchodGroup')
        res.end(`
            <html>
                <body style = "text-align:center; background-color: yellow">
                    <h1 style = "background-color:red; font-size:100px; width: 800px; margin:150px auto 30px auto" text-align:center style="margin:auto">Rohith Bada Chutiya hei</h1>
                    <img width="300px" src="./images/chutiya.png">
                </body>
            </html>
        `)
    }

    else if (req.url === '/images/chutiya.png') {
        res.setHeader('Content-Type', 'image/png')
        fs.createReadStream('./images/chutiya.png').pipe(res)
    }

})

server.listen(PORT, ()=>{
    console.log('Server side log to user console')
})