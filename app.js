let userscore = 0;
let compscore = 0;
let msg = document.querySelector(".msg");
const choices = document.querySelectorAll(".choice");
const scoreuser = document.querySelector("#user-score");
const scorecomp = document.querySelector("#comp-score");

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userchoice = choice.getAttribute("id");
        playgame(userchoice);
    })
})

const playgame = (userchoice)=> {
    console.log("User choice is ", userchoice);
    const compchoice = gencompchoice();
    console.log("Computer choice is ", compchoice);
    if (userchoice === compchoice){
        drawgame();
    }
    else {
        let userwin = true;
        if (userchoice === "rock"){
        userwin = compchoice === "paper" ? false : true;
        }
        else if (userchoice === "paper"){
            userwin = compchoice === "scissor" ? false : true;
        }
        else {
            userwin = compchoice === "rock" ? false : true;
        }
    showWinner(userwin, userchoice, compchoice);
    }

}

const drawgame = () => {
    console.log("The game was draw");
    msg.innerText = "Game was draw. Play Again"
    msg.style.backgroundColor = "#4876D1";
}

const showWinner = (userwin, userchoice, compchoice) => {
    if (userwin){
        userscore++;
        console.log("You Win");
        msg.innerText= `You Win !! Your ${userchoice} beats ${compchoice}`;
        msg.style.backgroundColor = "green";
        scoreuser.innerText = userscore;
    }
    else {
        compscore++;
        console.log("Computer Win")
        msg.innerText = `You lost !! ${compchoice} beats your ${userchoice}`
        msg.style.backgroundColor = "red";
        scorecomp.innerText = compscore;
    }
}

const gencompchoice = () => {
    const option = ["rock", "paper", "scissor"];
    const random = Math.floor(Math.random() * 3);
    return option[random];
}

