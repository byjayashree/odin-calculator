const num = document.querySelectorAll(".number");
const op = document.querySelectorAll(".operator");
const equals = document.querySelector(".answer");
const monitor = document.querySelector("#monitor");
const allClear = document.querySelector(".allClear");
const clear = document.querySelector(".clear");
const del = document.querySelector(".delete");
const deci = document.querySelector(".decimal");

let resetDisplay = false;

num.forEach( (button) => {
   button.addEventListener('click', function() {
        
        if(resetDisplay){
            monitor.value = "";
            resetDisplay = false;
        }

        if (monitor.value === "0") {
            monitor.value = "";
        }

        monitor.value += button.textContent;
        console.log(button.textContent);
   });
});


let firstNumber;
let secondNumber;
let opr;
let result;


op.forEach( (button) => {
    button.addEventListener('click', function() {

        if(!monitor.value)
        {
           opr = button.textContent;
           console.log(opr);
           return;
        }

        firstNumber = monitor.value;
        opr = button.textContent;
        monitor.value = "";
        console.log(opr);   
    });
});


equals.addEventListener('click', function() {
    secondNumber = monitor.value;

    if(!firstNumber || !opr || !secondNumber){
        return;
    }

    if(opr == '+') result = Number(firstNumber) + Number(secondNumber);
    else if(opr == '-') result = Number(firstNumber) - Number(secondNumber);
    else if(opr == '*') result = Number(firstNumber) * Number(secondNumber);
    else if(opr == '/'){
        if(secondNumber == 0){
            return monitor.value='ERROR';
        }
        result = Number(firstNumber) / Number(secondNumber);
    } 
    else if(opr == '%') result = Number(firstNumber) % Number(secondNumber);

    resetDisplay = true;
    firstNumber = result;
    monitor.value = result;
    console.log(result);
});


allClear.addEventListener('click', function() {
    firstNumber = undefined;
    opr = undefined;
    result = undefined;
    secondNumber = undefined;
    monitor.value="";
    resetDisplay = false;
});


clear.addEventListener('click', function() {
    console.log(`overriding ${monitor.value}`);
    monitor.value=0;
    resetDisplay = false;
});


del.addEventListener('click', function() {
    if(resetDisplay) return;
    monitor.value = monitor.value.slice(0,-1);
    if(monitor.value===""){
        monitor.value="0";
    }
});


deci.addEventListener('click', function() {
    if(monitor.value.includes('.')) return;
    else if(monitor.value === "") return monitor.value = "0.";
    monitor.value += '.';
});