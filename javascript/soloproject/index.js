let homeScore = document.getElementById("home-score")
let guestScore = document.getElementById("guest-score")

let home = 0
let guest = 0

function oneh(){
    home = home +1
    homeScore.textContent = home;
}
function twoh(){
    home = home +2
    homeScore.textContent = home;
}
function threeh(){
    home = home +3
    homeScore.textContent = home;
}

function oneg(){
    guest = guest +1
    guestScore.textContent = guest

}
function twog(){
    guest = guest +1
    guestScore.textContent = guest
}
function threeg(){
    guest = guest +1
    guestScore.textContent = guest
}

function reset(){
    guestScore.textContent = 0
    homeScore.textContent = 0
    home = 0
    guest = 0
}