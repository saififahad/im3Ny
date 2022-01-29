let bolt = document.querySelector(".lightning-bolt");
let cloud = document.querySelector(".cloud");
let recycle = document.querySelector(".recyclable");
let staticHeight = document.querySelector(".statistics-section");
let home = document.querySelector('.hero');
let boltCounter = 0;
let cloudCounter = 0;
let recycleCounter = 0;
let flag = false;

setInterval(() => {
    if (boltCounter == 1200) {
      clearInterval();
    } else {
      boltCounter += 2;
      bolt.innerHTML = boltCounter + "+";
    }
  }, 1);
  setInterval(() => {
    if (cloudCounter == 60) {
      clearInterval();
    } else {
      cloudCounter += 1;
      cloud.innerHTML = cloudCounter + " kg";
    }
  }, 44);
  setInterval(() => {
    if (recycleCounter == 99) {
      clearInterval();
    } else {
      recycleCounter += 1;
      recycle.innerHTML = recycleCounter + "%";
      ("%");
    }
  }, 28);
