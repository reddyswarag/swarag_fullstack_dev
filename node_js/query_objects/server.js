import http from 'node:http'

const PORT = 8000

const server = http.createServer((req, res)=>{
    if(req.url.startsWith('/api')){
        const urlObj = new URL(req.url, `http://${req.headers.host}`)
        // const paramObj = Object.fromEntries(urlObj.para)
        console.log(urlObj)
        res.write('youve reached the correct end point, work in progress...')

    }else{
        res.end('wrong api endpoint')
    }
})

server.listen(PORT)