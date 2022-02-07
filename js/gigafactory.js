let bolt = document.querySelector(".lightning-bolt");
let cloud = document.querySelector(".cloud");
let recycle = document.querySelector(".recyclable");
let staticHeight = document.querySelector(".statistics-section");
let home = document.querySelector(".hero");
let boltCounter = 0;
let cloudCounter = 0;
let recycleCounter = 0;
let flag = false;

let height = 2;

window.addEventListener("scroll", function() {
    if (window.scrollY >= home.clientHeight / height) {
        if (flag == false) {
            flag = true;
            setInterval(() => {
                if (boltCounter == 235) {
                    clearInterval();
                } else {
                    boltCounter += 1;
                    bolt.innerHTML = boltCounter + "+";
                }
            }, 18);
            setInterval(() => {
                if (cloudCounter == 175) {
                    clearInterval();
                } else {
                    cloudCounter += 1;
                    cloud.innerHTML = cloudCounter;
                }
            }, 22);
            setInterval(() => {
                if (recycleCounter == 95) {
                    clearInterval();
                } else {
                    recycleCounter += 1;
                    recycle.innerHTML = recycleCounter + "%";
                    ("%");
                }
            }, 38);
        }
    }
});

if (window.innerWidth <= 1024) {
    height = 100;
}
if (window.innerWidth <= 575) {
    height = 2;
}