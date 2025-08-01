const lengthCountDisplay = document.querySelector('#length-count');
const lengthInput = document.querySelector('#length');
const passwordDisplay = document.querySelector('#password-display');
const generateBtn = document.querySelector('#generate-btn');
const copyMsg = document.querySelector('#copy-msg');

let length = 8;
let password = '';

const chars = `abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890!@#$%^&*()_+-=[]{}|;:',.<>?/`;

lengthInput.addEventListener('input', () => {
    length = Number(lengthInput.value);
    lengthCountDisplay.textContent = length;
});

generateBtn.addEventListener('click', generatePassword);

function generatePassword() {
    if (length < 5 || isNaN(length)) {
        alert("Please choose a valid length between 5 and 20.");
        return;
    }

    let text = '';
    for (let i = 0; i < length; i++) {
        const randomNum = Math.floor(Math.random() * chars.length);
        text += chars.charAt(randomNum);
    }

    password = text;
    passwordDisplay.textContent = password;
}

passwordDisplay.addEventListener('click', () => {
    navigator.clipboard.writeText(password);
    copyMsg.style.opacity = 1;
    setTimeout(() => {
        copyMsg.style.opacity = 0;
    }, 2000);
});

generatePassword();
