//  since chrome cant access this im using this function inside the index.js 

//  output of node index.mjs command was Swarag-Reddy:clockTicker swaragreddy$ node index.mjs
// { name: 'QtechAI', sym: 'QTA', price: '1.931', time: '11:34:20 PM' }
export default function getStockData(){
    return{
        name: "QtechAI",
        sym: "QTA",
        price: (Math.random() * 3).toFixed(2) + 1,
        time: new Date().toLocaleTimeString()
    }
}