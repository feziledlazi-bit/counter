const display =document.getElementById("display")
,increase=document.getElementById("increase")
,decrease=document.getElementById("decrease")
,reset=document.getElementById("reset");

let count=0;

function Display(){
    display.textContent=(count);
}

increase.addEventListener("click",()=>{
    count++;

    Display();
    

});

decrease.addEventListener("click",()=>{
    count--;

    Display();
    

});

reset.addEventListener("click",()=>{
    count=0;

    Display();
    

});
