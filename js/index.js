// Selecting all the required elements
const navbar = document.querySelector(".home .navbar");
const home = document.querySelector(".home");

// Fired a event on window scrolling
window.addEventListener('scroll', function() {
    if (window.scrollY >= home.clientHeight) {
        navbar.classList.add('sticky');
    } else {
        navbar.classList.remove('sticky');
    }
});