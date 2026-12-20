const inputBtn = document.getElementById("input-btn")
const inputEl = document.getElementById("input-el")
const deleteEl = document.getElementById("delete-btn")
let myLeads = []
const ulEl = document.getElementById("ul-el")
let copyEl = document.getElementById("save-btn")

const leadsFromLocalStorage = JSON.parse(localStorage.getItem("myLeads"))

if(leadsFromLocalStorage){
    myLeads = leadsFromLocalStorage
    renderLeads()
}

copyEl.addEventListener("click",function(){
    navigator.clipboard.writeText(localStorage.getItem("myLeads"))
})

deleteEl.addEventListener("click",function(){
    localStorage.clear()
    myLeads = []
    renderLeads()
    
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
    renderLeads()
})

function renderLeads(){
    let listItems = ""
    for(let i = 0;i<myLeads.length; i++){
        listItems += 
            `<li>
                <a href="${myLeads[i]}" target = "_blank"> ${myLeads[i]} </a> 
            </li>`
    }
    ulEl.innerHTML = listItems
}





