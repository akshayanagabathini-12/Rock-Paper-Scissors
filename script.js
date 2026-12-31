let UserScore=0;
let CompScore=0;

const choices=document.querySelectorAll(".choice");
const userMsg=document.querySelector("#umsg-choice");
const comMsg=document.querySelector("#cmsg-choice");
const yourGame=document.querySelector(".your-game");
const comGame=document.querySelector(".com-game");
const UserScorepara=document.querySelector("#user-score");
const CompScorepara=document.querySelector("#com-score");
const resetbtn=document.querySelector("#reset");

const userImg = yourGame.querySelector(".game-img");
const comImg = comGame.querySelector(".game-img");

const choiceAssets = {
    rock: { src: "Rock.webp", alt: "rock" },
    paper: { src: "paper.webp", alt: "paper" },
    scissors: { src: "scissors.webp", alt: "scissors" },
};

const updateGameImages = (userChoice, comChoice) => {
    userImg.src = choiceAssets[userChoice].src;
    userImg.alt = choiceAssets[userChoice].alt;
    comImg.src = choiceAssets[comChoice].src;
    comImg.alt = choiceAssets[comChoice].alt;
};

const CompChoice =()=>{

    const options =["rock","paper","scissors"];
    const optIdx=Math.floor(Math.random()*3);
    if(optIdx===0)
    {
        comMsg.innerText="comp's choice: rock";
    }
    else if(optIdx===1)
    {
        comMsg.innerText="comp's choice: paper";
    }
    else
    {
        comMsg.innerText="comp's choice: scissors";
    }
    return options[optIdx];
};

const Userwins=(UserWin)=>
{
    if(UserWin)
        {
            UserScore++;
            UserScorepara.innerText=UserScore;
            console.log("your win");
            yourGame.style.borderColor= "rgb(29, 216, 8)";
            yourGame.style.boxShadow="0 0 15px rgb(16, 211, 36)";

            comGame.style.borderColor= "rgb(240, 29, 2)";
            comGame.style.boxShadow= "0 0 15px rgb(197, 7, 7)";

        }
        else
        {
            CompScore++;
            CompScorepara.innerText=CompScore;
            console.log("comp win");
            yourGame.style.borderColor= "rgb(240, 29, 2)";
            yourGame.style.boxShadow="0 0 15px rgb(197, 7, 7)";

            comGame.style.borderColor="rgb(29, 216, 8)";
            comGame.style.boxShadow="0 0 15px rgb(16, 211, 36)";
        }
}
const playGame=(userChoice)=>
    {
        console.log("userChoice",userChoice);
        const ComChoice=CompChoice()
        updateGameImages(userChoice, ComChoice);
        console.log("CompChoice",ComChoice);

        let UserWin=true;
        if(userChoice===ComChoice)
        {
            userMsg.innerText = `Your choice: ${userChoice}`;
            console.log("game draw");
            yourGame.style.borderColor= "rgb(240, 29, 2)";
            yourGame.style.boxShadow="0 0 15px rgb(197, 7, 7)";
            comGame.style.borderColor= "rgb(240, 29, 2)";
            comGame.style.boxShadow= "0 0 15px rgb(197, 7, 7)";
        }
        else
        {
            if(userChoice==="rock")
            {
                if(ComChoice==="paper")
                {
                    UserWin=false;
                }
                else 
                {
                    UserWin=true;
                }
                userMsg.innerText="Your choice: rock";
            }
            else if (userChoice==="paper") 
            {
                if(ComChoice==="scissors")
                {
                    UserWin=false;
                }
                else 
                {
                    UserWin=true;
                }
                userMsg.innerText="Your choice: paper";
            } 
            else 
            {
                if(ComChoice==="rock")
                {
                    UserWin=false;
                }
                else 
                {
                    UserWin=true;
                }
                userMsg.innerText="Your choice: scissor";
            }
            Userwins(UserWin);
        }
    };


choices.forEach((choice)=>{
    choice.addEventListener("click", () => {
    const userChoice=choice.getAttribute("id");
    playGame(userChoice);
 });
});


resetbtn.addEventListener("click",()=>{
    UserScore=0;
    CompScore=0;

    UserScorepara.innerText = "0";
    CompScorepara.innerText = "0";

    userMsg.innerText = "Your choice:";
    comMsg.innerText = "comp's choice:";


    yourGame.style.borderColor = "rgb(121, 186, 244)";
    yourGame.style.boxShadow = "0 0 15px rgb(60, 145, 218)";
    comGame.style.borderColor = "rgb(121, 186, 244)";
    comGame.style.boxShadow = "0 0 15px rgb(60, 145, 218)";
})