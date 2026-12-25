let gameseq=[];
let userseq=[];

let btns=["red","yellow", "green", "purple"];

let started=false;
let level=0;

let h2=document.querySelector("h2");
let score = document.querySelector(".score h3");

function startGame() {
    if (started == false) {
        console.log("Game is Started");
        started = true;
        levelup();
    }
}

// PC / Laptop support
document.addEventListener("keydown", startGame);

// Mobile support
document.addEventListener("touchstart", startGame);

function gameflash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },250);
};

function userflash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");
    },250);
};

function levelup(){
    userseq=[];
    level++;
    h2.innerText="Level" + level;

    score.innerText = level;

    let randIdx=Math.floor(Math.random()* btns.length);
    let randcolor= btns[randIdx];
    let randBtn = document.querySelector(`#${randcolor}`);
    gameseq.push(randcolor);
    console.log(gameseq);
    gameflash(randBtn);
};

function checkAns(idx){
    if(userseq[idx]==gameseq[idx]){
        if(userseq.length == gameseq.length){
            setTimeout(levelup,1000);
        }
        //code
    }else{
       h2.innerHTML = `Game over!! Your score is <b>${level}</b><br>Press any key to start!!`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout( function(){
            document.querySelector("body").style.backgroundColor="#101322"
        },150);
        reset();
    }
};


function btnpress(){
    let btn = this;
    userflash(btn);
     let userColor=btn.getAttribute("id");
     userseq.push(userColor);

     checkAns(userseq.length-1);
}

let allbtns=document.querySelectorAll(".btn")
    for(let  btn of allbtns){
        btn.addEventListener("click",btnpress);
    }


function reset(){
    started=false;
    gameseq=[];
    userseq=[];
    level=0;
    score.innerText = 0;
    h2.innerText = "Press any key to start the game";
};