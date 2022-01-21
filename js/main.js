// SELECTING ALL THE REQUIRED ELEMENTS
let number = document.querySelector('.lightning-bolt');
let number2 = document.querySelector('.cloud');
let number3 = document.querySelector('.recyclable');
let counter = 0;
let counter2 = 0;
let counter3 = 0;

setInterval(() =>{
    if(counter == 1200){
        clearInterval();
    }
    else{
        counter += 1;
        number.innerHTML = counter + "+";
    }
},0);
setInterval(() =>{
    if(counter2 == 60){
        clearInterval();
    }
    else{
        counter2 += 1;
        number2.innerHTML = counter2 + " kg";
    }
},82);
setInterval(() =>{
    if(counter3 == 99){
        clearInterval();
    }
    else{
        counter3 += 1;
        number3.innerHTML = counter3 + "%";"%";
    }
},49);
