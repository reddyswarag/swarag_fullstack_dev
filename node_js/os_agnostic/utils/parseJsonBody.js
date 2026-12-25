export async function parseJsonBody(req){
    try{
        let body = ""
        for await (const chunk of req){
            body+=chunk
        }
        const jsonBody = JSON.parse(body)
        return jsonBody
    }catch(err){
        console.log(err)

    }
}