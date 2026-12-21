import getStockData from "./fakeStockAPI.js"
console.log(getStockData())

setInterval(function(){
    const stockData = getStockData()
    renderStockTicker(stockData)
}, 1500)

let diff = 0
function renderStockTicker(stockData){
    const stockDisplayNameTag = document.getElementById("name-tag")
    const symbolTag = document.getElementById("symbol-tag")
    const priceTag = document.getElementById("price-tag")
    const timeTag = document.getElementById("time-tag")
    const {name, symbol, price, time} = stockData
    
    diff = price - diff

    stockDisplayNameTag.innerHTML = `NAME: ${name}`
    symbolTag.innerHTML = `SYMBOL: ${symbol}`
    priceTag.innerHTML =`PRICE: ${price} ${diff > 0?"^":diff<0?"v":"-"}`
    timeTag.innerHTML =`TIME: ${time}`
    diff = price

}

// since chrome cant access the modules from my mac when using different modules since i did not configure my mac to be a server 
// I need to keep the import export codes to be commented out. 

// function getStockData(){
//     return{
//         name: "QtechAI",
//         sym: "QTA",
//         price: (Math.random() * 3).toFixed(2) + 1,
//         time: new Date().toLocaleTimeString()
//     }
// }