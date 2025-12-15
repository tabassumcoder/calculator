const num = document.querySelectorAll(".number")
const operator = document.querySelectorAll(".operator")
const display = document.querySelector("#display")
const equal = document.querySelector("#equals");




let num1 = 0
let num2 = 0
let op = ''
let result = 0

num.forEach((item) => {
    item.addEventListener("click", () => {
        display.innerHTML += item.innerHTML
        console.log(item)
    })
})

operator.forEach((item) => {
    item.addEventListener("click", () => {
        op = item.innerHTML
        num1 = Number(display.innerHTML)
        display.innerHTML = ''
        console.log("num1", num1)
        console.log("op", op)
    })
})


equal.addEventListener("click", () => {
    num2 = Number(display.innerHTML)
    console.log("num2", num2)

    if (op === "+") {
        result = num1 + num2
        display.innerHTML = result
    }
    else if(op === "-") {
        result = num1 - num2
        display.innerHTML = result
    }
    else if(op === "x") {
        result = num1 * num2
        display.innerHTML = result
    }
    else if(op === "/") {
        result = num1 / num2
        display.innerHTML = result
    }
})

on.addEventListener("click", () => {
    display.innerHTML = ''
})

percentage.addEventListener('click', () => {
    display.innerHTML = display.innerHTML / 100
})

clear.addEventListener('click', () => {

    if (display.innerHTML === 'Infinity' ||
        display.innerHTML === '-Infinity' ||
        display.innerHTML === 'NaN')
        display.innerHTML = ''
    else
        display.innerHTML = display.innerHTML.slice(0, -1)
})


plusMinus.addEventListener('click', () => {
    display.innerHTML *= -1
})


decimal.addEventListener('click', () => {
    if (!display.innerHTML.includes('.'))
        display.innerHTML += decimal.innerHTML
})