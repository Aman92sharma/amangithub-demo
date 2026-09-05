console.log("Welcome To My Tic Toi Game");


let turn = "X";


let isgameover = false;


let audioTurn = new Audio("ting.mp3");
let gameover = new Audio("gameover.mp3");

const changeTurn = () => {
    return turn === "X" ? "0" : "X";
};


const checkWin = () => {

    let wins = [
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6],
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8]
    ];

    wins.forEach(e => {

        let boxtexts = document.getElementsByClassName("boxtext");

        if (
            boxtexts[e[0]].innerText !== "" &&
            boxtexts[e[0]].innerText === boxtexts[e[1]].innerText &&
            boxtexts[e[1]].innerText === boxtexts[e[2]].innerText
        ) {

            document.querySelector(".info").innerText =
                boxtexts[e[0]].innerText + " won";

            isgameover = true;

            gameover.play();

        }
    });
};

// Game Logic
let boxes = document.getElementsByClassName("box");

Array.from(boxes).forEach(element => {

    let boxtext = element.querySelector(".boxtext");

    element.addEventListener("click", () => {

       
        if (boxtext.innerText === "" && !isgameover) {


            boxtext.innerText = turn;

            
            audioTurn.play();

           
            checkWin();

            // Change turn only if game is not over
            if (!isgameover) {

                turn = changeTurn();

                document.querySelector(".info").innerText =
                    "Turn for " + turn;
            }
        }
    });
});


// Reset button
let reset = document.getElementById("reset");

reset.addEventListener("click", () => {

    let boxtexts = document.querySelectorAll(".boxtext");

  
    boxtexts.forEach(element => {
        element.innerText = "";
    });

   
    turn = "X";

    isgameover = false;

    document.querySelector(".info").innerText =
        "Turn for " + turn;
});