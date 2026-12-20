function loop(){
    for(let count = 10; count<100; count+=10){
        console.log(count)
    }
}

let messages = [
    "hi",
    "helloooooo",
    "how are you?",
    "im fine how are you????"
]

let msgEl = document.getElementById("msg")

function loop(){
    for(let i = 0; i< messages.length; i+=1){
        msgEl.innerHTML = messages[i]
    }
}