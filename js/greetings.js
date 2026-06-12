const logInForm=document.querySelector("#login-form");
const logInInput=document.querySelector("#login-form input");
const greeting=document.querySelector("#greeting");

const HIDDEN_CLASSNAME = "hidden";
const USERNAME_KEY = "username";

function onLoginSubmit(event) {
    event.preventDefault(); 
    logInForm.classList.add(HIDDEN_CLASSNAME);
    const username = logInInput.value;
    localStorage.setItem(USERNAME_KEY, username);
    paintGreetings(username);
}

function paintGreetings(username) {
    greeting.classList.remove(HIDDEN_CLASSNAME);
    greeting.innerText = `Hello ${username}`;
}

const savedUsername = localStorage.getItem(USERNAME_KEY);

if(savedUsername === null){
    logInForm.classList.remove(HIDDEN_CLASSNAME);
    } else {
    paintGreetings(savedUsername);
}
logInForm.addEventListener("submit", onLoginSubmit);
