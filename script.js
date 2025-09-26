const boxes = document.querySelectorAll(".box");
const gameInfo = document.querySelector(".game-info");
const newGameButton = document.querySelector(".btn");

let currentPlayer;
let gameGrid;

const winningPositions =[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

function initGame(){
    currentPlayer = "X";
    gameGrid = ["","","","","","","","",""];
    boxes.forEach((box, index)=>{
        box.innerText = "";
        box.style.pointerEvents = "all";
        // initalise boxes with css propertu again
        box.classList = `box box${index+1}`;

    });
    newGameButton.classList.remove("active");
    gameInfo.innerText = `Current Player - ${currentPlayer}`;
    
}
initGame(); 

function swapTurn(){
    if(currentPlayer === "X"){
        currentPlayer = "O";
    }
    else{
        currentPlayer = "X"
    }
    gameInfo.innerText = `Current Player - ${currentPlayer}`;
}

function checkGameOver(){
    let answer = "";
    winningPositions.forEach((position)=>{
        // all three boxes should be no empty and same in value(X or O)
        if((gameGrid[position[0]] !== "" || gameGrid[position[1]] !== "" || gameGrid[position[2]] !== "")
            && (gameGrid[position[0]] === gameGrid[position[1]]) && (gameGrid[position[1]] === gameGrid[position[2]]) )
        {
            // check if X is winer 
            if(gameGrid[position[0]] === "X"){
                answer = "X";
            }
            else{
                answer = "O";
            }

            // disable pointer events to end game after winner is decided 
            boxes.forEach((box)=>{
                box.style.pointerEvents = "none";
            });
            //now X or O is winner 
            boxes[position[0]].classList.add("win");
            boxes[position[1]].classList.add("win");
            boxes[position[2]].classList.add("win");
        }
    });

    if(answer !== ""){
        gameInfo.innerText = `Winner Player - ${answer}`;
        newGameButton.classList.add("active");
        return;
    }

    // when their is no winner i.e it's a tie/draw
    let fillCount = 0;
    gameGrid.forEach((box)=>{
        if(box !== ""){
            fillCount++;
        }
    });

    //board is filled, game is TIED
    if(fillCount === 9){
        gameInfo.innerText = "Game Tied !";
        newGameButton.classList.add("active");
    }


}

function handleClick(index){
    if(gameGrid[index] === ""){
        boxes[index].innerText = currentPlayer;
        gameGrid[index] = currentPlayer;
        boxes[index].style.pointerEvents = "none";
        swapTurn();
        checkGameOver();
    }
}

boxes.forEach((box, index)=>{
    box.addEventListener("click",()=>{
        handleClick(index);
    })
})

newGameButton.addEventListener("click",initGame);

