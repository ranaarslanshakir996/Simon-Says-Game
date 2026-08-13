// let gameseq = [];
// let userseq = [];
// let btns = ["yellow","green","red","purple"];

// let started = false;
// let level = 0;
// let h3 = document.querySelector("h3");

// document.addEventListener("keypress", function(){
//     if(started == false){
//         started=true;
//         console.log("Game Started.");
//         levelup();
//     }

// });

// function btnflash(btn){
//     btn.classList.add("flash");
//     setTimeout(function(){
//         btn.classList.remove("flash");
//     },100);

// }

// function levelup(){
//     level++;
//     h3.innerText = `Level ${level}`;
//     let randinx = Math.floor(Math.random() * 3);
//     let randcol = btns[randinx];
//     let randbtn = document.querySelector(`.${randcol}`);
//     gameseq.push(randcol);
    

//     btnflash(randbtn);
// }
// function checkans(){    
//     let idx = level-1;
//     // console.log(`current level: ${level}`);

//     if(userseq[idx] === gameseq[idx]){
//         if(userseq.length-1==gameseq.length-1){
//             levelup();
//         }
//         console.log("Same Value")
//     }else {
//         h3.innerText = `Game Over press any key to start.`;
//     }
// }

// function btnpress(){
//     console.log(this);
//     let btn = this;
//     btnflash(btn  );
//     let usercolor = btn.getAttribute("id");
//     userseq.push(usercolor);

//     checkans();
// }

// let allbtns = document.querySelectorAll(".btn");

// for (btn of allbtns){
//     btn.addEventListener("click", btnpress);
// }

let gameseq = [];
let userseq = [];

let btns = ["yellow", "green", "red", "purple"];

let started = false;
let level = 0;

let h3 = document.querySelector("h3");


// Start / Restart game
document.addEventListener("keypress", function () {

    if (started == false) {

        started = true;

        gameseq = [];
        userseq = [];
        level = 0;

        levelup();
    }

});


function btnflash(btn) {

    btn.classList.add("flash");

    setTimeout(function () {
        btn.classList.remove("flash");
    }, 250);

}


function levelup() {

    userseq = [];

    level++;

    h3.innerText = `Level ${level}`;

    let randinx = Math.floor(Math.random() * btns.length);
    let randcol = btns[randinx];
    let randbtn = document.querySelector(`.${randcol}`);

    gameseq.push(randcol);
    btnflash(randbtn);
}


function showScore() {

    h3.innerText = `Game Over! Final Score: ${level - 1}`;

}


function checkans() {

    let idx = userseq.length - 1;

    if (userseq[idx] === gameseq[idx]) {
        if (userseq.length === gameseq.length) {

            setTimeout(function () {
                levelup();
            }, 500);

        }
    }
    else {

        showScore();
        started = false;
    }

}


function btnpress() {

    let btn = this;
    btnflash(btn);

    let usercolor = btn.getAttribute("id");

    userseq.push(usercolor);
    checkans();

}


let allbtns = document.querySelectorAll(".btn");

for (let btn of allbtns) {

   btn.addEventListener("click", btnpress);

}