const display =document.getElementById("display")
,increase=document.getElementById("increase")
,decrease=document.getElementById("decrease")
,reset=document.getElementById("reset");

let count=0;

function Display(){
    display.textContent=(count);
}

function changecol(){
    if(count>0){
        display.style.color="green";
    }
    else if(count<0){
        display.style.color="red";
    }

    else if (count==0){
        display.style.color="blue";
    }
}

increase.addEventListener("click",()=>{
    count++;

    Display();
    changecol();
    

});

decrease.addEventListener("click",()=>{
    count--;

    Display();
    changecol();

    

});

reset.addEventListener("click",()=>{
    count=0;

    Display();
    changecol();
    

});
