let cookieButton = document.getElementById("cookieButton")
let cookieDisplay = document.getElementById("cookieDisplay")

let upgradeClicker = document.getElementById("upgradeClicker")
let autoClicker = document.getElementById("autoClicker")


let cookies=0

let multiplier=1
let multiplierCost=25

let autoClickers=0
let autoClickerCost = 15


function displayCookiesAmt(){
    cookieDisplay.innerText = "Você tem "+Math.round(cookies*100)/100+" cookies."
}

cookieButton.addEventListener('click',function(){
    cookies+=multiplier
    displayCookiesAmt()
})

upgradeClicker.addEventListener('click',function(){
    if (cookies>=multiplierCost){
        cookies-=multiplierCost
        multiplierCost*=1.3
        multiplier++
        displayCookiesAmt()
        upgradeClicker.innerText = "Melhorar clicker por "+Math.round(multiplierCost*100)/100+" cookies."
    }
    else{
        alert("Não tem cookies o bastante")
    }
})

autoClicker.addEventListener('click',function(){
    if (cookies>=autoClickerCost){
        cookies-=autoClickerCost
        autoClickerCost*=1.25
        autoClickers++
        displayCookiesAmt()
        autoClicker.innerText = "Auto Clicker comprado por "+Math.round(autoClickerCost*100)/100+" cookies."
    }
    else{
        alert("Não tem cookies o bastante")
    }
})


setInterval(function(){
    cookies+=autoClickers*0.1
    displayCookiesAmt()
},1000/6)