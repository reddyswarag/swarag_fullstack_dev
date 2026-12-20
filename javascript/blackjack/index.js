let firstCard = 8
let secondCard = 9


// using cards array
let cards = [firstCard, secondCard]

let sum = firstCard + secondCard
let hasBlackJack = false
let isAlive = true
let message = ""
let messageEl = document.getElementById("message-el")
let sumEl = document.getElementById("sum-el")
// let sumEl = document.querySelector("#sum-el") this canbe used to select body, p, classes, id's using selectors
let cardsEl = document.getElementById("cards-el")

let newCard = 5

function startgame(){
    rendergame()
}

function rendergame(){
    
    sumEl.textContent = "sum: " + sum
    cardsEl.textContent ="cards: " + cards[0] +" " + cards[1]
    if(sum <= 20){
        message = "draw an other card?"
        console.log(message)
    }else if(sum === 21){
        message = "youve got black jack"
        console.log(message)
        hadBlackJack = true
    }else{
        message = "youre out of the game"
        console.log(message)
        isAlive = false
    }
    messageEl.textContent = message
    

}

function newcard(){
    console.log("drawing a new card from the deck")
    sum = sum + newCard
    cards.push(newCard)
    console.log(cards)
    rendergame()
}