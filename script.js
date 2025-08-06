let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#resetbtn");
let newbtn = document.querySelector("#newbtn");
let msgcontainer = document.querySelector(".msgcontainer");
let msg = document.querySelector("#msg");

let turnO = true;

//winning patterns
const winpatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
];

/*printing the x or o to boxes using turn0 by checking boxes anf id it clicks it prints the x or c based on the condition*/
boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (turnO) {
            box.innerText = "O";
            turnO = false;
        } else {
            box.innerText = "X";
            turnO = true;
        }
        box.disabled = true;

        checkwinner();


    });
});
//traverses the win patterns
const checkwinner = () => {
    let winnerFound = false;

    for (let pattern of winpatterns) {
        let posval1 = boxes[pattern[0]].innerText;
        let posval2 = boxes[pattern[1]].innerText;
        let posval3 = boxes[pattern[2]].innerText;

        if (posval1 !== "" && posval1 === posval2 && posval2 === posval3) {
            boxes[pattern[0]].style.backgroundColor = "green";
            boxes[pattern[1]].style.backgroundColor = "green";
            boxes[pattern[2]].style.backgroundColor = "green";
            showWinner(posval1);
            disableBoxes();
            winnerFound = true;
            break;
        }
    }

    // Check for tie only if no winner
    if (!winnerFound) {
        let isTie = true;
        boxes.forEach((box) => {
            if (box.innerText === "") {
                isTie = false;
            }
        });

        if (isTie) {
            showTie();
            disableBoxes();
        }
    }
};
const showTie = () => {
    msg.innerText = `Game Tied!`;
    msgcontainer.classList.remove("hidden");
};

msg.innerText = `🤝 It's a Tie! Try Again.`;

//to display the winner

const showWinner = (winner) => {
    msg.innerText = `Congratualtions,Winner is ${winner}`;
    msgcontainer.classList.remove("hidden");
    boxes.disabled;


}

const resetGame = () => {
    turnO = true;
    msgcontainer.classList.add("hidden");
    boxes.forEach((box) => {
        box.innerText = "";
        box.disabled = false;
        box.style.backgroundColor = "white";
    });
};

// same for now, but ready to reset score and other states in future
const fullResetGame = () => {
    // Add score reset logic here later if needed
    resetGame();
};

resetbtn.addEventListener("click", resetGame);
newbtn.addEventListener("click", fullResetGame);
