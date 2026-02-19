
// Get all input fields
let nm = document.getElementById('nm');
let pwd = document.getElementById('pwd');
let email = document.getElementById('email');

// Function to handle focus
function handleFocus(event) {
    event.target.style.border = '2px solid red';
}

// Function to handle blur
function handleBlur(event) {
    event.target.style.border = '2px solid green';
}

// Attach events to all inputs
[nm, pwd, email].forEach(input => {
    input.addEventListener('focus', handleFocus);
    input.addEventListener('blur', handleBlur);
});



 

