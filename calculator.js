const input = document.querySelector("#input-field");
const button = document.querySelectorAll(".btn");
const op = document.querySelectorAll(".btn1")
let firstValue = "";
let operator = "";
let secondValue = "";
const result = document.querySelector("#eql-btn");
let value;

const clear = document.querySelector("#clear");
button.forEach((btn) => {
    btn.addEventListener("click", () => {
        input.value= input.value + btn.textContent;
        
        
    });
});
op.forEach((btn1) => {
    btn1.addEventListener("click", () => {
        operator = btn1.textContent;
        // store first number
        firstValue = input.value; 
        input.value +=  operator;
    });
});


result.addEventListener("click" , () => {
     
     input.value=eval(input.value);
})

clear.addEventListener("click",() => {
    input.value = "";
})