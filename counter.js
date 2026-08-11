const btnD = document.getElementById("btnD");
const btnr = document.getElementById("btnR");
const btnI = document.getElementById("btnI");
const counterNum = document.getElementById("counterNum");
var count = 0;

document.getElementById("btnD").addEventListener("click",function(){
    count--;
    counterNum.textContent = count;
});

document.getElementById("btnR").addEventListener("click",function(){
    count = 0;
    counterNum.textContent = count;
});

document.getElementById("btnI").addEventListener("click",function(){
    count++;
    counterNum.textContent = count;
});
