// ==============================
// PASSWORD
// ==============================

const PASSWORD = "Mistu";

// Sections
const loader = document.getElementById("loader");
const passwordPage = document.getElementById("passwordPage");
const heroPage = document.getElementById("heroPage");
const letterPage = document.getElementById("letterPage");
const reasonsPage = document.getElementById("reasonsPage");
const surprisePage = document.getElementById("surprisePage");
const finalPage = document.getElementById("finalPage");

// Buttons
const unlockBtn = document.getElementById("unlockBtn");
const openLetter = document.getElementById("openLetter");
const continueBtn = document.getElementById("continueBtn");
const lastBtn = document.getElementById("lastBtn");
const giftBtn = document.getElementById("giftBtn");
const restartBtn = document.getElementById("restartBtn");

// Others
const error = document.getElementById("error");
const typingText = document.getElementById("typingText");
const finalText = document.getElementById("finalText");

// ==============================
// LOADER
// ==============================

window.onload = () => {

setTimeout(() => {

loader.style.opacity = "0";

setTimeout(() => {

loader.style.display = "none";

passwordPage.style.display = "flex";

},800);

},2000);

};

// ==============================
// PASSWORD
// ==============================

unlockBtn.onclick = () => {

const value = document.getElementById("password").value.trim();

if(value === PASSWORD){

passwordPage.style.display = "none";

heroPage.style.display = "flex";

}else{

error.style.display = "block";

}

};

document.getElementById("password").addEventListener("keydown",(e)=>{

if(e.key==="Enter"){

unlockBtn.click();

}

});

// ==============================
// HERO
// ==============================

openLetter.onclick = () => {

heroPage.style.display="none";

letterPage.style.display="flex";

typeLetter();

};

// ==============================
// LETTER
// ==============================

const letter = `Dear Fariha ❤️

I made this little website
just for you.

I hope today brings
a beautiful smile
to your face.

Thank you
for every memory,
every laugh,
and every little moment.

Stay happy.

🌸`;

function typeLetter(){

typingText.innerHTML="";

let i=0;

const timer=setInterval(()=>{

typingText.innerHTML += letter.charAt(i);

i++;

if(i>=letter.length){

clearInterval(timer);

}

},35);

}
// ==============================
// CONTINUE
// ==============================

continueBtn.onclick = () => {

letterPage.style.display = "none";

reasonsPage.style.display = "flex";

window.scrollTo({
top:0,
behavior:"smooth"
});

};

// ==============================
// LAST SURPRISE
// ==============================

lastBtn.onclick = () => {

reasonsPage.style.display = "none";

surprisePage.style.display = "flex";

window.scrollTo({
top:0,
behavior:"smooth"
});

};

// ==============================
// GIFT
// ==============================

giftBtn.onclick = () => {

surprisePage.style.display = "none";

finalPage.style.display = "flex";

typeFinal();

window.scrollTo({
top:0,
behavior:"smooth"
});

};

// ==============================
// FINAL MESSAGE
// ==============================

const finalMessage = `Dear Fariha ❤️

Today is your special day.

I just wanted to make
something different,
something that would
bring a smile to your face.

Thank you
for every beautiful memory.

May your life always be
filled with happiness,
peace,
love,
and endless smiles.

Never stop dreaming.

Stay exactly
the wonderful person
you are.

— From Someone
Who Truly Cares ❤️`;

function typeFinal(){

finalText.innerHTML="";

let i=0;

const timer=setInterval(()=>{

finalText.innerHTML += finalMessage.charAt(i);

i++;

if(i>=finalMessage.length){

clearInterval(timer);

}

},35);

}

// ==============================
// FALLING PETALS
// ==============================

const petals = document.querySelector(".petals");

function createPetal(){

const petal=document.createElement("div");

petal.className="petal";

petal.style.left=Math.random()*100+"vw";

petal.style.animationDuration=(5+Math.random()*5)+"s";

petal.style.opacity=Math.random();

petal.style.transform=`rotate(${Math.random()*360}deg)`;

petals.appendChild(petal);

setTimeout(()=>{

petal.remove();

},10000);

}

setInterval(createPetal,300);

// ==============================
// RESTART
// ==============================

restartBtn.onclick=()=>{

location.reload();

};

// ==============================
// CONSOLE
// ==============================

console.log("Made with ❤️ for Fariha");