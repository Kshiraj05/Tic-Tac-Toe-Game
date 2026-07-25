let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#reset-btn");
let newbtn = document.querySelector("#new");
let msgcont = document.querySelector(".msg-cont");
let msg = document.querySelector("#msg");

let turn0 = true;

const winpatt = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8]
];

const resetgame = () => {
    turn0 = true;
    enabtn();
    msgcont.classList.add("hide");
};

const disbtn = () => {
    for(let box of boxes){
        box.disabled = true;
    }
};

const enabtn = () => {
    for(let box of boxes){
        box.disabled = false;
        box.innerText = "";
    }
};

boxes.forEach((box) => {
    box.addEventListener("click", () => {

        if(turn0){
            box.innerText = "O";
            turn0 = false;
        }
        else{
            box.innerText = "X";
            turn0 = true;
        }

        box.disabled = true;

        winner(); // Check winner
    });
});

const showWinner = (winner) => {
    msg.innerText = `Congratulations, winner is ${winner}`;
    msgcont.classList.remove("hide");
    disbtn();
};

const winner = () => {

    for(let pattern of winpatt){

        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;

        if(pos1 !== "" && pos2 !== "" && pos3 !== ""){

            if(pos1 === pos2 && pos2 === pos3){

                console.log("Winner is", pos1);
                showWinner(pos1);

            }
        }
    }
};

newbtn.addEventListener("click", resetgame);
resetbtn.addEventListener("click", resetgame);
