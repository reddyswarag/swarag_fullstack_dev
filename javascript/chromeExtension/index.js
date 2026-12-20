const inputBtn = document.getElementById("input-btn")
const inputEl = document.getElementById("input-el")
const deleteEl = document.getElementById("delete-btn")
let myLeads = []
const ulEl = document.getElementById("ul-el")

const leadsFromLocalStorage = JSON.parse(localStorage.getItem("myLeads"))

if(leadsFromLocalStorage){
    myLeads = leadsFromLocalStorage
    renderLeads(myLeads)
}

const tabBtn = document.getElementById("tab-btn")


tabBtn.addEventListener("click",function(){
    chrome.tabs.query({active:true, currentWindow: true}, function(tabs){
        for(let i =0; i<myLeads.length;i+=1){
            if(myLeads[i] === tabs[0].url){
                return
            }
        }
        myLeads.push(tabs[0].url)
        localStorage.setItem("myLeads", JSON.stringify(myLeads))
        renderLeads(myLeads)
    })
})


let copyEl = document.getElementById("save-btn")


function copyToClipBoard(){
    let currLinks = JSON.parse(localStorage.getItem("myLeads"))
    clipBoardStr = ""
    for(let i =0; i<currLinks.length;i+=1){
        if(i !== currLinks.length -1){
            clipBoardStr += currLinks[i] + "\n"
        }else{
            clipBoardStr += currLinks[i]
        }
    }
    return clipBoardStr
}

copyEl.addEventListener("click", function(){
    navigator.clipboard.writeText(copyToClipBoard())
})


deleteEl.addEventListener("click",function(){
    localStorage.clear()
    myLeads = []
    renderLeads(myLeads)
    
})


inputBtn.addEventListener("click", function(){
    if(myLeads.length > 0){
        for(let i =0; i<myLeads.length;i+=1){
            if(myLeads[i]===inputEl.value){
                inputEl.value= ""
                return
            }
        }
    }
    myLeads.push(inputEl.value)
    inputEl.value = ""
    localStorage.setItem("myLeads", JSON.stringify(myLeads))
    renderLeads(myLeads)
})

function renderLeads(leads){
    let listItems = ""
    for(let i = 0;i<leads.length; i++){
        listItems += 
            `<li>
                <a href="${leads[i]}" target = "_blank"> ${leads[i]} </a> 
            </li>`
    }
    ulEl.innerHTML = listItems
}





