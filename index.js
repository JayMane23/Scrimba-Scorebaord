let homeEl = document.getElementById("home-scoreboard")
let guestEl = document.getElementById("guest-scoreboard")


let homeScore = 0
let guestScore = 0

function changeHomeScore(x) {
    homeScore += x
    homeEl.textContent = homeScore
}

function changeGuestScore(x) {
    guestScore += x
    guestEl.textContent = guestScore
}

// add new game function
function newGame(){
    homeScore = 0
    guestScore = 0
    homeEl.textContent = 0
    guestEl.textContent = 0 
}


// function home1(){
//     num1 += 1
//     homeEl.textContent = num1
// }

// function home2(){
//     num1 += 2
//     homeEl.textContent = num1
// }

// function home3(){
//     num1 += 3
//     homeEl.textContent = num1
// }

// added new functions to reduce the scores
// function homeRed1(){
//     num1 += -1
//     homeEl.textContent = num1
// }
// function homeRed2(){
//     num1 += -2
//     homeEl.textContent = num1
// }
// function homeRed3(){
//     num1 += -3
//     homeEl.textContent = num1
// }

// end new reducing functions


// function guest1(){
//     num2 += 1
//     guestEl.textContent = num2
// }

// function guest2(){
//     num2 += 2
//     guestEl.textContent = num2
// }

// function guest3(){
//     num2 += 3
//     guestEl.textContent = num2
// }


// added new functions to reduce the scores
// function guestRed1(){
//     num2 += -1
//     guestEl.textContent = num2
// }
// function guestRed2(){
//     num2 += -2
//     guestEl.textContent = num2
// }
// function guestRed3(){
//     num2 += -3
//     guestEl.textContent = num2
// }
// end new reducing functions


