let allBtn = document.querySelectorAll(".btn");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let winMsg = document.querySelector("#winMsg");

let turnO = true;

let winPattern = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];
const resetGame = () => {
    turnO = true;
    enableBtns();
    msgContainer.classList.add("hide");
};

allBtn.forEach((btn) => {
    btn.addEventListener("click", () => {
        if (turnO) {
            btn.innerText = "O";
            turnO = false;
        } else {
             btn.innerText = "X";
             turnO = true;
        }
        btn.disabled = true;

        checkWinner();
    });
});
const disableBtns = () => {
    for(let btn of allBtn) {
        btn.disabled = true;
    }
};
const enableBtns = () => {
    for(let btn of allBtn) {
        btn.disabled = false;
        btn.innerText = "";
    }
};

const showWinner = (winner) => {
    winMsg.innerText = `Congratulations, Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableBtns();
}

const checkWinner = () => {
    for (let pattern of winPattern) {
        let pos1Val = allBtn[pattern[0]].innerText;
        let pos2Val = allBtn[pattern[1]].innerText;
        let pos3Val = allBtn[pattern[2]].innerText;
        
        if (pos1Val != "" && pos2Val != "" && pos3Val != "") {
            if (pos1Val === pos2Val && pos2Val === pos3Val) {
                showWinner(pos1Val);
            }
            
        }

    }
};

newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);