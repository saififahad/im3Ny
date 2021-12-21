const navbar = document.querySelector(".home .navbar");
const home = document.querySelector(".home");

window.addEventListener('scroll', function() {
    if (window.scrollY >= home.clientHeight) {
        navbar.classList.add('sticky');
    } else {
        navbar.classList.remove('sticky');
    }
});