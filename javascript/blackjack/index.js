


// using cards array
let cards = []
let gameFinished = false
let sum = 0
let hasBlackJack = false
let isAlive = false
let message = ""
let messageEl = document.getElementById("message-el")
let sumEl = document.getElementById("sum-el")
// let sumEl = document.querySelector("#sum-el") this canbe used to select body, p, classes, id's using selectors
let cardsEl = document.getElementById("cards-el")


// player objects
let player = {
    name: "swarag",
    chips: 185
}

let playerEl = document.getElementById("player-el")
playerEl.textContent += player.name +" - "+player.chips +"$"

function startgame(){
    if(isAlive===false && gameFinished === false){
        let firstCard = getRandomCard()
        let secondCard = getRandomCard()
        cards.push(firstCard)
        cards.push(secondCard)
        sum = firstCard + secondCard
        isAlive = true
        rendergame()
    }
}

function rendergame(){
    
    sumEl.textContent = "sum: " + sum
    cardsEl.textContent ="cards: " 

    for(let i=0; i<cards.length; i++){
        cardsEl.textContent += cards[i] + " "
    }
    if(sum <= 20){
        message = "draw an other card?"
        console.log(message)
    }else if(sum === 21){
        message = "youve got black jack"
        console.log(message)
        hasBlackJack = true
        isAlive= false
        gameFinished = true

    }else{
        message = "youre out of the game"
        console.log(message)
        isAlive = false
        gameFinished = true
    }
    messageEl.textContent = message
    

}

function newcard(){
    if(isAlive ===true && hasBlackJack === false){
        let newCard = getRandomCard()
        console.log("drawing a new card from the deck")
        sum = sum + newCard
        cards.push(newCard)
        console.log(cards)
        rendergame()

    }
    
}

function getRandomCard(){

    let randomNumber = Math.random()
    randomNumber *= 13
    randomNumber = Math.floor(randomNumber)+1
    if(randomNumber > 10){
        return 10
    }else if(randomNumber === 1){
        return 11
    }else{
        return randomNumber
    }
}