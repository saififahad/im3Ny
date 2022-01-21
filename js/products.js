let num1 = document.querySelector('.lightning-bolt3');
let num2 = document.querySelector('.cloud3');
let num3 = document.querySelector('.recyclable3');
let count1 = 0;
let count2= 0;
let count3 = 0;

setInterval(() =>{
    if(count1 == 1200){
        clearInterval();
    }
    else{
        count1 += 1;
        num1.innerHTML = counter + "+";
    }
},0);
setInterval(() =>{
    if(count2 == 60){
        clearInterval();
    }
    else{
        count2 += 1;
        num2.innerHTML = counter2 + " kg";
    }
},82);
setInterval(() =>{
    if(count3 == 99){
        clearInterval();
    }
    else{
        count3 += 1;
        num3.innerHTML = counter3 + "%";
    }
},49);