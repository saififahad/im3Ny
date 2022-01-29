let num1 = document.querySelector(".lightning-bolt3");
let num2 = document.querySelector(".cloud3");
let num3 = document.querySelector(".recyclable3");
let count1 = 0;
let count2 = 0;
let count3 = 0;
let flag = false;
let height = 550;
let statics = document.querySelector(".tab-content");
console.log(statics.clientHeight);
window.addEventListener("scroll", function () {
  if (window.scrollY >= statics.clientHeight + height) {
    if (flag == false) {
      flag = true;
      setInterval(() => {
        if (count1 == 1200) {
          clearInterval();
        } else {
          count1 += 2;
          num1.innerHTML = count1 + "+";
        }
      }, 1);
      setInterval(() => {
        if (count2 == 60) {
          clearInterval();
        } else {
          count2 += 1;
          num2.innerHTML = count2 + " kg";
        }
      }, 44);
      setInterval(() => {
        if (count3 == 99) {
          clearInterval();
        } else {
          count3 += 1;
          num3.innerHTML = count3 + "%";
        }
      }, 28);
    }
  }
});

if (window.innerWidth <= 1024) {
  height = 0;
}
if (window.innerWidth <= 767) {
  height = -1000;
}
if (window.innerWidth <= 575) {
  height = 1000;
}

// setInterval(() => {
//   if (count1 == 1200) {
//     clearInterval();
//   } else {
//     count1 += 1;
//     num1.innerHTML = count1 + "+";
//   }
// }, 0);
// setInterval(() => {
//   if (count2 == 60) {
//     clearInterval();
//   } else {
//     count2 += 1;
//     num2.innerHTML = count2 + " kg";
//   }
// }, 82);
// setInterval(() => {
//   if (count3 == 99) {
//     clearInterval();
//   } else {
//     count3 += 1;
//     num3.innerHTML = count3 + "%";
//   }
// }, 49);

let idNames = [
  "automotive-tab",
  "grid-tab",
  "industrial-tab",
  "innovator-tab",
  "devices-tab",
];

let activeMenu = window.location.href.split("#")[1];
// console.log(window.location.href.split("#")[1]);

let button = document.getElementById("solve");
let idName = `${activeMenu}-tab`;
// console.log(idName);

if (activeMenu) {
  // console.log(activeMenu);
  button.ariaSelected = true;
  document.getElementById("pills-home-tab").classList.remove("active");
  document.getElementById("pills-home-tab").ariaSelected = "false";
  button.classList.add("active");
  document.getElementById("pills-home").classList.remove("active", "show");
  document.getElementById("pills-profile").classList.add("active", "show");

  idNames.forEach((el) => {
    let id = el.split("-")[0];
    document.getElementById(el).classList.remove("active");
    document.getElementById(id).classList.remove("show", "active");
  });
  document.getElementById(idName).classList.add("active");
  document.getElementById(activeMenu).classList.add("active", "show");
}

// Selecting All The Required Elements
let slide1 = document.querySelector(".slide1");
let slide2 = document.querySelector(".slide2");
let slide3 = document.querySelector(".slide3");
let slide4 = document.querySelector(".slide4");
console.log(slide4);
let slide5 = document.querySelector(".slide5");

if (activeMenu == "automotive") {
  slide1.classList.add("active");
  slide2.classList.remove("active");
  slide3.classList.remove("active");
  slide4.classList.remove("active");
  slide5.classList.remove("active");
  slide1.id = "automative";
  slide1.scrollIntoView();
}
if (activeMenu == "grid") {
  slide1.classList.remove("active");
  slide2.classList.add("active");
  slide3.classList.remove("active");
  slide4.classList.remove("active");
  slide5.classList.remove("active");
  slide2.scrollIntoView();
}
if (activeMenu == "industrial") {
  slide1.classList.remove("active");
  slide2.classList.remove("active");
  slide3.classList.add("active");
  slide4.classList.remove("active");
  slide5.classList.remove("active");
  slide3.scrollIntoView();
}
if (activeMenu == "innovator") {
  slide1.classList.remove("active");
  slide2.classList.remove("active");
  slide3.classList.remove("active");
  slide4.classList.add("active");
  slide5.classList.remove("active");
  slide4.scrollIntoView();
}
if (activeMenu == "devices") {
  slide1.classList.remove("active");
  slide2.classList.remove("active");
  slide3.classList.remove("active");
  slide4.classList.remove("active");
  slide5.classList.add("active");
  slide5.scrollIntoView();
}
