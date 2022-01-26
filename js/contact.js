let button = document.getElementById('pills-profile-tab');
console.log(button);
let activemenu = window.location.href.split('#')[1];
console.log(activemenu);

if(activemenu){
    button.ariaSelected = true;
    document.getElementById('pills-home-tab').classList.remove('active');
    document.getElementById('pills-home-tab').ariaSelected = false;
    button.classList.add('active');
    document.getElementById('pills-home').classList.remove('active', 'show');
    document.getElementById('pills-profile').classList.add('active', 'show');
}