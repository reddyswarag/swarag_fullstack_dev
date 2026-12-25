export function jsonResponse(res,contentType,statusCode, data){
    res.setHeader('Content-Type', contentType)
    res.statusCode = statusCode
    res.end(data)
}