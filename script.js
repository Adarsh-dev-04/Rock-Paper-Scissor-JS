let userScore = 0;
let compScore = 0;
let draw=0;
let r = true;
let f=null;
let fname=prompt("Enter your name");
let n=document.getElementById("name");
n.innerText=fname;

const choices = document.querySelectorAll(".opt");

choices.forEach((opt) => {
    opt.addEventListener("click", () => {
        let userChoice = opt.getAttribute("id");
        playGame(userChoice);
    })
})

const compChoice = () => {
    ch = ["rock", "paper", "scissor"];
    var ind = Math.floor(Math.random() * 3);
    var ops=document.querySelectorAll(".comp-opt");
    for(i=0;i<3;i++)
    {
        if(i==ind)
        ops[i].classList.add("comp-opt-select");

        else
        ops[i].classList.remove("comp-opt-select");
    }
    return ch[ind];
}

const playGame = (userChoice) => {
    let compCh = compChoice();
    if (compCh === userChoice) {
        let msg = document.querySelector(".msg");
        msg.innerText = "Draw";
        let ds=document.querySelector("#draw-score");
        ds.innerText=++draw;
        msg.classList.remove("msg-lose");
        msg.classList.remove("msg-win");
    }
    else {
        if (userChoice === "rock") {
            r = compCh === "paper" ? false : true;
        }
        else if (userChoice === "paper") {
            r = compCh === "scissor" ? false : true;
        }
        else {
            r = compCh === "rock" ? false : true;
        }
    
        if (r == true) {
            userScore++;
            let us = document.getElementById("user-score");
            us.innerText = userScore;
            let msg = document.querySelector(".msg");
            msg.innerText = `Your ${userChoice} beats ${compCh}`;
            msg.classList.add("msg-win");
            msg.classList.remove("msg-lose");
        }
        else {
            compScore++;
            let cs = document.getElementById("comp-score");
            cs.innerText = compScore;
            let msg = document.querySelector(".msg");
            msg.innerText = ` ${compCh} beats your ${userChoice}`;
            msg.classList.add("msg-lose");
            msg.classList.remove("msg-win");
        }
    }
}