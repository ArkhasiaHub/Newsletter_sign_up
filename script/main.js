/**********************
***Show-Hide Section***
**********************/

function showSuccessMessage() {
    const successMessage = document.querySelector(".success-message");
    successMessage.classList.remove('hidden');
    successMessage.setAttribute('aria-hidden', false);
    successMessage.inert = false;
}

function hideSuccessMessage() {
    const successMessage = document.querySelector(".success-message");
    successMessage.classList.add('hidden');
    successMessage.setAttribute('aria-hidden', true);
    successMessage.inert = true;
}

function showSignUp() {
    const signUp = document.querySelector(".sign-up");
    signUp.classList.remove('hidden');
    signUp.setAttribute('aria-hidden', false);
    signUp.inert = false;
}

function hideSignUp() {
    const signUp = document.querySelector(".sign-up");
    signUp.classList.add('hidden');
    signUp.setAttribute('aria-hidden', true);
    signUp.inert = true;
}

/**********************
***Submit email********
**********************/

const form = document.getElementById("form");

function updateEmail(emailData) {
    const email = document.getElementById('emailData');
    const input = form.querySelector('input');
    
    email.textContent = emailData;
    input.value = "";
    console.log(emailData);
}

function handleSubmit(e) {
    e.preventDefault();

    const data = Object.fromEntries(new FormData(e.target));
    updateEmail(data.email);
    hideSignUp();
    showSuccessMessage();
}

form.addEventListener('submit', handleSubmit);

/***************************
***Success Message button***
***************************/

const messageButton = document.getElementById('dismiss-button');

messageButton.addEventListener('click', function() {
    hideSuccessMessage();
    showSignUp();
});
