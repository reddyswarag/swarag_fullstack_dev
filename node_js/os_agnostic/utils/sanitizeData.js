import sanitizeHTML from 'sanitize-html'
export async function sanitizeData(data){
    for(const [key, value] of Object.entries(data)){
        data[key] = await sanitizeHTML(data[key],{allowedTags:['b'],allowedAttributes:{}})
    }
    return data
}