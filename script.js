const image = document.querySelector("#myImage");
const text = document.querySelector("h2");
const buttonOne = document.querySelector("#one");
const buttonTwo = document.querySelector("#two");

buttonOne.addEventListener("click",frontend);
buttonTwo.addEventListener("click",fullstack);

function frontend () {
    image.setAttribute("src", "HTMLCSS.png");
    text.innerHTML = "Learn first HTML and CSS";
    buttonOne.innerHTML = "Learn Javascript";
    buttonTwo.innerHTML = "If you know HTML/CSS/JS, learn React";

    buttonOne.addEventListener("click", javascript);
    buttonTwo.addEventListener("click", react);
}
function javascript () {
    image.setAttribute("src", "JavaScript.png");
    text.innerHTML = "Ready for more?";
    buttonOne.innerHTML = "Learn React";
    buttonTwo.innerHTML = "I will take a break";

    buttonOne.addEventListener("click", react);
    buttonTwo.style = "display:none";
}

function react () {
    image.setAttribute("src", "React.png");
    text.innerHTML = "Ready for more?";
    buttonOne.innerHTML = "Learn Angular";  

    buttonOne.addEventListener("click", angular)
    buttonTwo.style = "display:none";
}

function angular () {
    image.setAttribute("src", "Angular.png");
    text.innerHTML = "Ready for more?";
    buttonOne.innerHTML = "Learn TypeScript";

    buttonOne.addEventListener("click", typeScript);
}

function typeScript () {
    image.setAttribute ("src", "Typescript.png");
    text.innerHTML = "You became a front-end developer!";

    buttonOne.style = "display:none";
}

function fullstack () {
    image.setAttribute("src", "HTMLCSS.png");
    text.innerHTML = "Learn first HTML and CSS";
    buttonOne.innerHTML = "Learn Javascript";
    buttonTwo.innerHTML = "If you know HTML/CSS/JS, learn NodeJs";

    buttonOne.addEventListener("click", javascriptBackend);
    buttonTwo.addEventListener("click", nodeJs);
}

function javascriptBackend () {
    image.setAttribute ("src", "JavaScript.png");
    text.innerHTML = "Ready for more?";
    buttonOne.innerHTML = "Learn NodeJs";

    buttonOne.addEventListener("click", nodeJs);
    buttonTwo.style = "display:none";
}

function nodeJs () {
    image.setAttribute("src", "NodeJs.png");
    text.innerHTML = "Ready for more?";
    buttonOne.innerHTML = "Learn Python";
    
    buttonOne.addEventListener("click", python);
    buttonTwo.style = "display:none";
}
function python () {
    image.setAttribute ("src", "Python.png");
    text.innerHTML = "Ready for more?";
    buttonOne.innerHTML = "Learn Java";

    buttonOne.addEventListener ("click", java);
}

function java () {
    image.setAttribute ("src", "Java.png");
    text.innerHTML = "You became a full-stack developer!";

    buttonOne.style = "display:none";
}
gsap.to ("#one", {opacity: 1, x: 10, duration: 2, delay: .8, ease: "bounce"})
gsap.to ("#two", {opacity: 1, x: 10, duration: 2, delay: 2.8, ease: "bounce"})