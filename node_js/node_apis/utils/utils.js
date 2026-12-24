function setRes(res, contentType, statusCode, result){
    res.setHeader("Content-Type",contentType)
    res.statusCode = statusCode
    res.end(JSON.stringify(result))
}


function filterData(parameter, data, target){
    let result = []
    const temp = data.map((curr)=>{
        if(curr[parameter] === target){
            result.push(curr)
        }
    })
    return result
}

export{setRes, filterData}