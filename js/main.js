// SELECTING ALL THE REQUIRED ELEMENTS
let number = document.querySelector(".lightning-bolt");
let number2 = document.querySelector(".cloud");
let number3 = document.querySelector(".recyclable");
let a = document.querySelector('.products-content-2.middle');
let counter = 0;
let counter2 = 0;
let counter3 = 0;
let flag = false;
let statics = document.querySelector(".products");
window.addEventListener("scroll", function () {
  if (window.scrollY >= statics.clientHeight + 400) {
    if (flag == false) {
      flag = true;
      counter = 0;
      const timer1 = setInterval(() => {
        if (counter == 1200) {
          clearInterval(timer1);
        } else {
          counter += 2;
          number.innerHTML = counter + "+";
        }
      }, 1);
      setInterval(() => {
        if (counter2 == 60) {
          clearInterval();
        } else {
          counter2 += 1;
          number2.innerHTML = counter2 + " kg";
        }
      }, 44);
      setInterval(() => {
        if (counter3 == 99) {
          clearInterval();
        } else {
          counter3 += 1;
          number3.innerHTML = counter3 + "%";
          ("%");
        }
      }, 28);
    }
  }
});