export function jsonResponse(res,contentType,statusCode, data){
    res.setHeader('Content-Type', contentType)
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Access-Contrul-Allow-Methods', 'GET')
    res.statusCode = statusCode
    res.end(data)
}