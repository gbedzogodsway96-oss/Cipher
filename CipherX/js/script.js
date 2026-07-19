console.log("CipherX JS Loaded 🚀");


// ================= TYPING ANIMATION =================

const words = [
    "CipherX",
    "a Creator",
    "a Developer",
    "a Tech Explorer",
    "a Cybersecurity Learner"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

const typing = document.getElementById("typing");


function typeEffect(){

    if(!typing) return;

    let word = words[wordIndex];


    if(!deleting){

        typing.textContent = word.substring(0,charIndex);
        charIndex++;


        if(charIndex > word.length){

            deleting = true;

            setTimeout(typeEffect,1000);
            return;
        }

    }else{


        typing.textContent = word.substring(0,charIndex);
        charIndex--;


        if(charIndex < 0){

            deleting = false;
            charIndex = 0;

            wordIndex++;

            if(wordIndex >= words.length){
                wordIndex = 0;
            }

        }

    }


    setTimeout(typeEffect, deleting ? 60 : 120);

}


typeEffect();





// ================= MOBILE MENU =================

const menuBtn = document.getElementById("menu-btn");
const navLinks = document.querySelector(".nav-links");


if(menuBtn){

    menuBtn.onclick = () => {

        navLinks.classList.toggle("show");

    };

}





// ================= DARK MODE =================


const themeBtn = document.getElementById("theme-toggle");


if(themeBtn){

themeBtn.onclick = () => {


    document.body.classList.toggle("dark-mode");


    if(document.body.classList.contains("dark-mode")){

        themeBtn.textContent="☀️";

    }else{

        themeBtn.textContent="🌙";

    }


};


}





// ================= LOADER =================


window.addEventListener("load",()=>{


const loader=document.querySelector(".loader");


if(loader){

setTimeout(()=>{

loader.style.display="none";

},2000);


}


});





// ================= SCROLL REVEAL =================


const revealElements=document.querySelectorAll(".reveal");


function reveal(){


revealElements.forEach(element=>{


let windowHeight=window.innerHeight;

let top=element.getBoundingClientRect().top;


if(top < windowHeight - 100){

element.classList.add("active");

}


});


}


window.addEventListener("scroll",reveal);

reveal();







// ================= SKILL BARS =================


const skills=document.querySelectorAll(".skill-progress");


function showSkills(){


skills.forEach(skill=>{


let position=skill.getBoundingClientRect().top;


if(position < window.innerHeight){


skill.style.width=skill.dataset.width;


}


});


}


window.addEventListener("scroll",showSkills);

showSkills();








// ================= SCROLL PROGRESS =================


const progress=document.querySelector(".scroll-progress");


window.addEventListener("scroll",()=>{


if(progress){


let height=document.documentElement.scrollHeight - window.innerHeight;

let scrolled=(window.scrollY / height) * 100;


progress.style.width=scrolled+"%";


}


});







// ================= BACK TO TOP =================


const backTop=document.getElementById("back-top");


window.addEventListener("scroll",()=>{


if(backTop){


if(window.scrollY > 500){

backTop.style.display="flex";

}else{

backTop.style.display="none";

}


}


});


if(backTop){


backTop.onclick=()=>{


window.scrollTo({

top:0,

behavior:"smooth"

});


};


}








// ================= CUSTOM CURSOR =================


const cursor=document.querySelector(".cursor");
const cursorDot=document.querySelector(".cursor-dot");


document.addEventListener("mousemove",(e)=>{


if(cursor){

cursor.style.left=e.clientX+"px";
cursor.style.top=e.clientY+"px";

}


if(cursorDot){

cursorDot.style.left=e.clientX+"px";
cursorDot.style.top=e.clientY+"px";

}


});








// ================= TERMINAL =================


const terminalBtn=document.getElementById("terminal-btn");
const terminal=document.getElementById("terminal");
const closeTerminal=document.getElementById("close-terminal");
const terminalInput=document.getElementById("terminal-input");
const terminalOutput=document.getElementById("terminal-output");



if(terminalBtn){


terminalBtn.onclick=(e)=>{


e.preventDefault();

terminal.style.display="flex";


};


}




if(closeTerminal){


closeTerminal.onclick=()=>{


terminal.style.display="none";


};


}





if(terminalInput){


terminalInput.addEventListener("keydown",(e)=>{


if(e.key==="Enter"){


let command=terminalInput.value.toLowerCase();


terminalOutput.innerHTML += 
`<p>> ${command}</p>`;



let response="Command not found";


if(command==="help"){

response="Available commands: about, skills, projects, contact";

}

if(command==="about"){

response="I am Godsway, creator of CipherX.";

}


if(command==="skills"){

response="HTML CSS JavaScript Python Cybersecurity";

}


if(command==="projects"){

response="ZeroTrace, CipherX Portfolio, Python Projects";

}


if(command==="contact"){

response="Email: gbedzogodsway96@gmail.com";

}


terminalOutput.innerHTML += `<p>${response}</p>`;


terminalInput.value="";


terminalOutput.scrollTop=terminalOutput.scrollHeight;


}


});


}









// ================= CIPHER AI =================


const aiButton=document.getElementById("ai-button");
const aiChat=document.getElementById("ai-chat");
const closeAI=document.getElementById("close-ai");

const sendAI=document.getElementById("send-ai");
const aiInput=document.getElementById("ai-input");
const aiMessages=document.getElementById("ai-messages");




if(aiButton){


aiButton.onclick=()=>{


aiChat.style.display="flex";


};


}



if(closeAI){


closeAI.onclick=()=>{


aiChat.style.display="none";


};


}




function askAI(){


let text=aiInput.value.trim();


if(text==="") return;



aiMessages.innerHTML +=
`
<div class="user-message">
${text}
</div>
`;



let reply="I can help you with CipherX, projects, technology and cybersecurity.";



text=text.toLowerCase();



if(text.includes("godsway")){

reply="Godsway is the creator behind CipherX.";

}


if(text.includes("zerotrace")){

reply="ZeroTrace is a cybersecurity content platform.";

}


if(text.includes("project")){

reply="Current projects include CipherX Portfolio, ZeroTrace and Python apps.";

}



setTimeout(()=>{


aiMessages.innerHTML +=
`
<div class="bot-message">
${reply}
</div>
`;


aiMessages.scrollTop=aiMessages.scrollHeight;


},500);



aiInput.value="";


}





if(sendAI){

sendAI.onclick=askAI;

}


if(aiInput){


aiInput.addEventListener("keydown",(e)=>{


if(e.key==="Enter"){

askAI();

}


});


}







// ================= TIMELINE ANIMATION =================


const timelineItems=document.querySelectorAll(".timeline-item");


window.addEventListener("scroll",()=>{


timelineItems.forEach(item=>{


let position=item.getBoundingClientRect().top;


if(position < window.innerHeight - 100){


item.classList.add("active");


}


});


});
// ================= COUNTER =================

const counters = document.querySelectorAll(".counter");

function startCounters(){

    counters.forEach(counter=>{

        if(counter.dataset.started) return;

        const top = counter.getBoundingClientRect().top;

        if(top < window.innerHeight - 100){

            counter.dataset.started = "true";

            const target = +counter.dataset.target;

            let value = 0;

            const speed = target / 60;

            const update = ()=>{

                value += speed;

                if(value < target){

                    counter.textContent = Math.floor(value);

                    requestAnimationFrame(update);

                }else{

                    counter.textContent = target + "+";

                }

            };

            update();

        }

    });

}

window.addEventListener("scroll", startCounters);
startCounters();
