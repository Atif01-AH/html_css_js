let button1 = document.getElementById("btn");
button1.addEventListener("click",()=>{
    window.location.href="loginpage.html";
})
let button2 = document.getElementById("btn1");
button2.addEventListener("click",()=>{
    window.location.href="signup.html";
})
let button3 = document.getElementById("btn2");
button3.addEventListener("click",()=>{
    window.location.href="signup.html";
})
let button4 = document.getElementById("btn3");
button4.addEventListener("click",()=>{
    window.location.href="loginpage.html";
})
let button5 = document.getElementById("btn6");
button5.addEventListener("click",()=>{
    window.location.href="loginpage.html";
})
let button6 = document.getElementById("btn7");
button6.addEventListener("click",()=>{
    window.location.href="signup.html";
})

let Idabout = document.getElementById("about");
let about = document.getElementById("box3");

Idabout.addEventListener('click', () => {
    about.scrollIntoView({ 
        behavior: "smooth",  
        block: "start"       
    });
});
let Idservice = document.getElementById("service");   // button ka id h ye
let service = document.getElementById("box5"); // jis section mei jana h wo id h

Idservice.addEventListener('click', () => {
    service.scrollIntoView({ 
        behavior: "smooth",  // smooth scrolling
        block: "start"       // section top se start hota h
    });
});
let Idabout2 = document.getElementById("about2");   // button ka id h ye
let about2 = document.getElementById("box3"); // jis section mei jana h wo id h

Idabout2.addEventListener('click', (event) => {
    event.preventDefault();
    about2.scrollIntoView({ 
        behavior: "smooth",  // smooth scrolling
        block: "start"       // section top se start hota h
    });
});
let Idservice2 = document.getElementById("service2");   // button ka id h ye
let service2 = document.getElementById("box5"); // jis section mei jana h wo id h

Idservice2.addEventListener('click', (event) => {
    event.preventDefault();
    service2.scrollIntoView({ 
        behavior: "smooth",  // smooth scrolling
        block: "start"       // section top se start hota h
    });
});
let heading = document.getElementById("hdng");
let paragraph = document.getElementById("pp");

let leftButton = document.getElementById("btn4");
let rightButton = document.getElementById("btn5");

let dots = document.querySelectorAll("#swipe div");

let slides = [
    {
        heading: "Complete Auth Flow",
        paragraph: "Beautiful dark/light mode with smooth transitions, persisted across all pages and sessions."
    },
    {
        heading: "Complete Auth Flow 2",
        paragraph: "Beautiful dark/light mode with smooth transitions, persisted across all pages and sessions."
    },
    {
        heading: "Complete Auth Flow 3",
        paragraph: "Beautiful dark/light mode with smooth transitions, persisted across all pages and sessions."
    }
];

let currentSlide = 0;

function showSlide() {

    heading.textContent = slides[currentSlide].heading;
    paragraph.textContent = slides[currentSlide].paragraph;

    // Change active dot
    dots.forEach((dot) => {
        dot.style.backgroundColor = "#F1F3F4";
        dot.style.borderColor = "#F1F3F4";
    });

    dots[currentSlide].style.backgroundColor = "#4ECDC4";
    dots[currentSlide].style.borderColor = "#4ECDC4";
}

rightButton.addEventListener("click", () => {

    currentSlide++;

    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }

    showSlide();
});

leftButton.addEventListener("click", () => {

    currentSlide--;

    if (currentSlide < 0) {
        currentSlide = slides.length - 1;
    }

    showSlide();
});