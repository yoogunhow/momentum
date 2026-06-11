const a = 5;
const b = 2;
let myName = "yoogunhow";

console.log(a+b);
console.log(a*b);
console.log(a/b);
console.log("hello im " + myName);

myName = "hyogun";

console.log("your name is " + myName);



const mon = " Monday";
const tue = " Tuesday";
const wed = " Wednesday";
const thu = " Thursday";
const fri = " Friday";
const sat = " Saturday";
const sun = " Sunday";

const daysOfWeek = [mon, tue, wed, thu, fri, sat];

console.log(daysOfWeek);

// Get Item from Array
// Add one more day to the array
daysOfWeek.push(sun);

console.log(daysOfWeek);



const player = {
    name: "yoogunhow",
    point: 10,
    fat: false
};
console.log(player);
console.log(player.name);   
player.hobby = "soccer";
player.point = player.point + 15;
console.log(player);


function sayHello(name, age){
    console.log("Hello my name is " + name + " and I'm " + age);
}

sayHello("yoogunhow", 26);
sayHello("hyogun", 26);
sayHello("sangjun", 24);

function plus(first, second){
    console.log(first + second);
}

plus(8, 60);


const player2 = {
    name: "yoogunhow",
    sayHello: function(otherPersonsName){
        console.log("hello " + otherPersonsName + " nice to meet you");
    }
};

player2.sayHello("hyogun");


calculater = {
    add: function(a, b) {
        console.log(a + b);
    },
    minus: function(a, b) {
        console.log(a - b);
    },
    multiply: function(a, b) {
        console.log(a * b);
    },
    divide: function(a, b) {
        console.log(a / b);
    },
    powerof: function(a, b) {
        console.log(a ** b);
    }
}

calculater.add(2, 10);
calculater.minus(2, 10);
calculater.multiply(2, 10);
calculater.divide(2, 10);
calculater.powerof(2, 10);

const calculater = {
    add : function(a, b) {
        return a + b;},
    minus : function(a, b) {
        return a - b;},
    multiply : function(a, b) {
        return a * b;},
    divide : function(a, b) {
        return a / b;},
    powerof : function(a, b) {
        return a ** b;}
}

const plusResult = calculater.add(2, 3);
const minusResult = calculater.minus(plusResult, 10);
const multiplyResult = calculater.multiply(10, minusResult);
const divideResult = calculater.divide(multiplyResult, plusResult);
const powerofResult = calculater.powerof(divideResult, minusResult);


const age = parseInt(prompt("How old are you?"))
;

if(isNaN(age) || age < 0){
    console.log("Please write a real positive number");   
}
else if(age < 18){console.log("You are not old enough");}
else if(age >= 18 && age <= 50){console.log("You can drink");}
else if(age > 50 && age <= 80){console.log("You should exercise");}
else if(age === 100){console.log("Wow you are wise");}
else if(age > 80){console.log("You can do whatever you want");}
   

const title = document.getElemnetById("title");

title.innerText = "Hello! From JS";

console.log(title.id);
console.log(title.className);


const h1 = document.querySelector("div.hello:first-child h1");

function handleTitleClick() {
    h1.style.color = "blue";
}
function handleMouseEnter() {
    h1.innerText = "Mouse is here!";
}
function handleMouseLeave() {
    h1.innerText = "Mouse is gone!";
}
function handlewindowResize() {
    document.body.style.backgroundColor = "tomato";
}
function handleWindowCopy() {
    alert("copier!");
}
function handleWindowOffline() {
    alert("SOS no WIFI");
}
function handleWindowOnline() {
    alert("ALL GOOD");
}

h1.addEventListener("click", handleTitleClick);
h1.addEventListener("mouseenter", handleMouseEnter);
h1.addEventListener("mouseleave", handleMouseLeave);

window.addEventListener("resize", handlewindowResize);
window.addEventListener("copy", handleWindowCopy);
window.addEventListener("offline", handleWindowOffline);
window.addEventListener("online", handleWindowOnline);

const h1 = document.querySelector("div.hello:first-child h1");

function handleTitleClick() {
    const currentColor = h1.style.color;
    let newColor;
    if(currentColor === "blue"){
        newColor = "tomato";
    } else {
        newColor = "blue";
    }
    h1.style.color = newColor;
};

h1.addEventListener("click", handleTitleClick);



