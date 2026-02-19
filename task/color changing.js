
let box = document.getElementById("box");
let img = 'https://images.pexels.com/photos/10396212/pexels-photo-10396212.jpeg';

function changeColor(color) {
    box.style.backgroundColor = color;
    box.style.backgroundImage = '';
}

function reset() {
    box.style.backgroundColor = 'white';
    box.style.backgroundImage = '';
}

function image() {
    box.style.backgroundImage = `url('${img}')`;
    box.style.backgroundSize = 'cover';
}
