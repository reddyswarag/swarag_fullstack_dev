// arrow functions

const arrowFunc = (speed, speedLimit) => speed>speedLimit?`you are going at speed ${speed}`:``

console.log(arrowFunc(55,39))


const arr = [1,1,1,1,1,1]

// const convertedArr = arr.map(arrEl => Math.round(arrEl * 1.6))

// console.log(convertedArr)


// reduce function
arr.reduce((total,sum) =>{
    return sum+total
},0)

// default parameters

function printArrayElements(arr, tax = 0, discount = 0, sum = 0){
    arr.map(arrayEl =>{
        sum += arrayEl+tax - discount
        console.log(sum)
    })
    
}

printArrayElements(arr, 100, 11)
printArrayElements(arr, 10, 11)


// rest parameter

function myFavfoods(place, ...items){
    items.forEach((item)=> console.log(`I love ${item} which is in ${place}`))
}

myFavfoods('hyderabad', "double masala chicken birani from athiti", "shawarma from roosterX",   "samosa from chaat shop")


// understanding map

function strFunc(name, ...favMovies){
    const nameMovies = favMovies.map(curr=>
        `${curr} `
    )
    return nameMovies
}
const movArr = strFunc('swarag', 'topgun maverick', 'dangal', 'ironmal all parts', 'sherlock homes')
console.log(movArr)