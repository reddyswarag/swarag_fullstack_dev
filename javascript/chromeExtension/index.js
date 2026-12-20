const inputBtn = document.getElementById("input-btn")
const inputEl = document.getElementById("input-el")
let myLeads = []
const ulEl = document.getElementById("ul-el")


inputBtn.addEventListener("click", function(){
    console.log("button clicked from addEventListner() ")
    renderLeads()
    inputEl.value = ""
})

function renderLeads(){
    myLeads.push(inputEl.value)
    console.log(myLeads)
    console.log(ulEl)
    let listItems = ""
    for(let i = 0;i<myLeads.length; i++){
        listItems += 
            `<li>
                <a href="${myLeads[i]}" target = "_blank"> ${myLeads[i]} </a> 
            </li>`
    }
    ulEl.innerHTML = listItems
}
