import http from 'node:http'

const PORT = 8001

const server = http.createServer((req,res)=>{
    if(req.method === 'POST' && req.url ==='/apis'){
        console.log('/apis endpoint correctly contacted')
        res.write('endpoint reached')
        res.end()
    }else{
        console.log('/apis not accessed')
        res.end('!!!!!!!!!!!!!!!!!!!! WRONG END POINT')
    }
})
server.listen(PORT)