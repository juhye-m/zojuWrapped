/* ======================================================
   OUR YEAR WRAPPED
   script.js
====================================================== */


/* ======================================================
   SETTINGS
   Change these only.
====================================================== */

// YYYY, Month (0-11), Day, Hour, Minute

const anniversary = new Date(2025, 7, 17, 0, 0);

// Average resting heart rate

const HEART_RATE = 72;

// Hero title

const text1 = "zoju wrapped";
const text2 = "(pt. 1)";


/* ======================================================
   TYPEWRITER
====================================================== */

const line1El = document.getElementById("line1");
const line2El = document.getElementById("line2");

// Helper function to handle timing pauses easily
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Reusable function to type text out character by character
async function typeText(element, text, speed = 120) {
    for (let i = 0; i < text.length; i++) {
        element.textContent += text.charAt(i);
        await delay(speed);
    }
}

// Master loop function to run the full typewriter sequence
async function runTypewriterLoop() {
    while (true) {
        // 1. Clear previous text
        line1El.textContent = "";
        line2El.textContent = "";

        // 2. Type out the first line
        await typeText(line1El, text1, 120);
        
        // 3. Pause briefly between the first and second line
        await delay(300); 

        // 4. Type out the second line
        await typeText(line2El, text2, 120);

        // 5. Wait 3 seconds with both full texts visible before looping
        await delay(2000); 
    }
}

// Start the loop sequence
runTypewriterLoop();

/* ======================================================
   LIVE TIMER
====================================================== */

function updateTimer(){

    const now = new Date();

    const diff = now - anniversary;

    const days =
        Math.floor(diff / (1000*60*60*24));

    const hours =
        Math.floor(diff / (1000*60*60)) % 24;

    const minutes =
        Math.floor(diff / (1000*60)) % 60;

    const seconds =
        Math.floor(diff / 1000) % 60;

    document.getElementById("days").textContent = days;

    document.getElementById("hours").textContent = hours;

    document.getElementById("minutes").textContent = minutes;

    document.getElementById("seconds").textContent = seconds;

}

updateTimer();

setInterval(updateTimer,1000);


/* ======================================================
   HEARTBEATS
====================================================== */

function updateHeartbeats(){

    const now = new Date();

    const seconds =
        (now - anniversary)/1000;

    const beats =
        Math.floor(seconds/60 * HEART_RATE);

    document.getElementById("heartbeats")
        .textContent =
        beats.toLocaleString();

}

updateHeartbeats();

setInterval(updateHeartbeats,1000);


/* ======================================================
   SCROLL REVEAL
====================================================== */

const panels =
document.querySelectorAll(".panel");

const reveal =
new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:.25
});

panels.forEach(panel=>{

    reveal.observe(panel);

});


/* ======================================================
   COUNT UP NUMBERS
====================================================== */

const counters =
document.querySelectorAll(".counter");

const counterObserver =
new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(!entry.isIntersecting) return;

const counter =
entry.target;

const target =
+counter.dataset.target;

let current = 0;

const increment =
Math.max(1,Math.ceil(target/10000));

function update(){

    current += increment;

    if(current > target){

        current = target;

    }

    counter.textContent = current;


    if(current < target){
         setTimeout(() => { 
            requestAnimationFrame(update);
        }, 40); 

    }

}

update();

counterObserver.unobserve(counter);

});

},{
threshold:.6
});

counters.forEach(counter=>{

counterObserver.observe(counter);

});


/* ======================================================
   ENVELOPE
====================================================== */

const envelope =
document.getElementById("envelope");

const letter =
document.getElementById("letter");

if(envelope){

envelope.addEventListener("click",()=>{

if(letter.style.display==="block"){

letter.style.display="none";

}

else{

letter.style.display="block";

letter.animate([

{

opacity:0,

transform:

"translateY(-40px) scale(.95)"

},

{

opacity:1,

transform:

"translateY(0) scale(1)"

}

],{

duration:700,

fill:"forwards",

easing:"ease-out"

});

}

});

}


/* ======================================================
   GIFT
====================================================== */

const gift =
document.getElementById("gift");

const giftReveal =
document.getElementById("giftReveal");

if(gift){

gift.addEventListener("click",()=>{

if(giftReveal.style.display==="block"){

giftReveal.style.display="none";

}

else{

giftReveal.style.display="block";

gift.animate([

{

transform:"scale(.9)"

},

{

transform:"scale(1.1)"

},

{

transform:"scale(1)"

}

],{

duration:450

});

giftReveal.animate([

{

opacity:0,
transform:"translateY(20px)"

},

{

opacity:1,
transform:"translateY(0)"

}

],{

duration:500,
fill:"forwards"

});

}

});

}


/* ======================================================
   POLAROIDS
====================================================== */

document
.querySelectorAll(".polaroid")
.forEach(card=>{

card.addEventListener("mousemove",(e)=>{

const rect =
card.getBoundingClientRect();

const x =
e.clientX - rect.left;

const y =
e.clientY - rect.top;

const rotateY =
(x-rect.width/2)/25;

const rotateX =
(rect.height/2-y)/25;

card.style.transform =
`perspective(800px)
rotateX(${rotateX}deg)
rotateY(${rotateY}deg)
scale(1.03)`;

});

card.addEventListener("mouseleave",()=>{

if(card.classList.contains("rotate-right")){

card.style.transform="rotate(6deg)";

}
else if(card.classList.contains("rotate-left")){

card.style.transform="rotate(-5deg)";

}
else{

card.style.transform="rotate(0deg)";

}

});

});


/* ======================================================
   PARALLAX PAPER
====================================================== */

// window.addEventListener("scroll",()=>{

// const offset =
// window.pageYOffset;

// document.body.style.backgroundPositionY =
// offset * .15 + "px";

// });


/* ======================================================
   SCROLL INDICATOR FADE
====================================================== */

const scrollText =
document.querySelector(".scroll-down");

window.addEventListener("scroll",()=>{

if(!scrollText) return;

if(window.scrollY > 150){

scrollText.style.opacity=0;

}

else{

scrollText.style.opacity=.6;

}

});

/* PAGE PROGRESS */

// window.addEventListener("scroll",()=>{

// const scroll =
// document.documentElement.scrollHeight
// -
// window.innerHeight;


// const progress =
// (window.scrollY / scroll)*100;


// document.querySelector(".progress-bar")
// .style.width =
// progress+"%";

// });

document.querySelectorAll(".page").forEach(page=>{

page.addEventListener("mousemove",(e)=>{

const x=e.offsetX/page.offsetWidth-.5;
const y=e.offsetY/page.offsetHeight-.5;

page.style.transform=

`rotateX(${y*-1.2}deg)
 rotateY(${x*1.2}deg)`;

});

page.addEventListener("mouseleave",()=>{

page.style.transform="rotateX(0) rotateY(0)";

});

});