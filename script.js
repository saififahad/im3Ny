let input_field = document.getElementById('input_file');
let label = document.querySelector('.label');
input_field.addEventListener('change', function() {
    input_field.style.opacity = '1';
    label.style.color = "transparent";
    input_field.style.color = '#a9a9a9';
});