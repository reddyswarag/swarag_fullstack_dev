let featuredPosts = [
    "check out my netflix clone", 
    "here's code for my project", 
    "i have lauched my portfolio"
]
let skills = [
    "HTML",
    "CSS",
    "javascript"
]
let aboutme = ["string", 25, true]

let messages = ["hello!", "hi How are you doing?"]
let newMessage = "im doing great"
messages.push(newMessage)

function arrays(){
    console.log(skills.length)
    // arrays in javascript can contain elements with multiple data types
    console.log(aboutme)
    console.log("current messages: " +"\""+messages[0] +"\""+ " and " +"\""+messages[1] +"\"")
    console.log("new message: " + messages[2])
    console.log("messages array : " + messages)
    messages.pop()
    console.log("used messages.pop()" + messages)
    
}
