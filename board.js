const boardElement = document.querySelector(".board")
const turnText = document.querySelector(".turn-text")
const gameArea = document.querySelector(".game-area")
const symbolSelector = document.querySelector(".symbol-selector")

const board = [
    [".", ".", "."],
    [".", ".", "."],
    [".", ".", "."]
]

let selectedSymbol = "X"
let turn = "X"

function getSymbol(player) {
    return player == "X" ? "✕" : "◯"
}

function createBoard() {

    let n = 0
    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            const cell = document.createElement('div')
            cell.classList.add("cell", "empty")

            function mouseOver() {
                cell.innerHTML = getSymbol(selectedSymbol)
            }
            function mouseOut() {
                cell.innerHTML = ""
            }

            function mouseClick() {
                if(turn != selectedSymbol) return
                cell.removeEventListener("mouseover", mouseOver)
                cell.removeEventListener("mouseout", mouseOut)


                cell.classList.remove("empty")
                cell.innerHTML = getSymbol(selectedSymbol)
                board[i][j] = selectedSymbol
                turn = opponent(selectedSymbol)

                const winner = findWinner(board)

                if (winner.status == "win" && winner.player == selectedSymbol) {
                    const combo = winner.combination
                    combo.forEach((num, i) => {
                        const c = document.querySelector(`.cell[data-sno="${num}"]`)

                        setTimeout(() => {
                            c.classList.add("player")

                        }, i * 50);
                    })
                    turnText.innerHTML = getSymbol(selectedSymbol) + " Wins"

                    removePointerEvents()

                }
                if (winner.status == "draw") {
                    gameDraw()
                }

                if (winner.status == "can-go-on") {
                    turn = opponent(selectedSymbol)
                    turnText.innerHTML = getSymbol(turn) + "'s Turn"
                    nextTurn()
                }

                cell.removeEventListener("click", mouseClick)
            }
 
            cell.dataset.posi = i
            cell.dataset.posj = j
            cell.dataset.sno = n



            cell.addEventListener("mouseover", mouseOver)
            cell.addEventListener("mouseout", mouseOut)
            cell.addEventListener("click", mouseClick)

            boardElement.appendChild(cell)

            n++
        }
    }
}

function gameDraw() {
    turnText.innerHTML = "Draw"
    removePointerEvents()



    document.querySelectorAll(".cell").forEach((cell, i) => {
        setTimeout(() => {
            cell.classList.add("draw")

        }, i * 50);
    })

}

function removePointerEvents() {
    const cells = document.querySelectorAll(".cell")
    cells.forEach(cell => {
        cell.style.pointerEvents = "none"
    })
}

function nextTurn() {

    if(turn != opponent(selectedSymbol)) return

    const best = bestMove(board, opponent(selectedSymbol))
    const i = best.move[0]
    const j = best.move[1]

    const cell = document.querySelector(`.cell[data-posi="${i}"][data-posj="${j}"]`)
    cell.style.pointerEvents = "none"
    board[i][j] = opponent(selectedSymbol)
    setTimeout(() => {
        cell.innerHTML = getSymbol(opponent(selectedSymbol)) 
        cell.classList.remove("empty")
        const winner = findWinner(board)

        if (winner.status == "win" && winner.player == opponent(selectedSymbol)) {
            const combo = winner.combination
            combo.forEach((num, i) => {
                const c = document.querySelector(`.cell[data-sno="${num}"]`)
                setTimeout(() => {
                    c.classList.add("opponent")

                }, (i) * 50);
            })

            turnText.innerHTML = getSymbol(opponent(selectedSymbol)) + " Wins"
            removePointerEvents()

        }
        if (winner.status == "draw") {
            gameDraw()

        }

        if (winner.status == "can-go-on") {
            turn = selectedSymbol
            turnText.innerHTML = getSymbol(turn) + "'s Turn"
        }
    }, 250);
}

function startGame(player) {

    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            board[i][j] = "."
        }
    }

    selectedSymbol = player
    turn = "X"
    boardElement.innerHTML = ""
    createBoard()
    symbolSelector.style.display = "none"
    gameArea.style.display = "block"
    turnText.innerHTML = "X's Turn"
    
    if (selectedSymbol == "O") {
        nextTurn()
    }

}

function restartGame() {
    startGame(selectedSymbol)
}

function chooseSymbol() {
    boardElement.innerHTML = ""
    symbolSelector.style.display = "block"
    gameArea.style.display = "none"
}


function setBoard(newBoard, player, cuurentTurn) {
    boardElement.innerHTML = ""
    createBoard()
    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            board[i][j] = "."
        }
    }
    selectedSymbol = player
    turn = cuurentTurn

    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            board[i][j] = newBoard[i][j]
            if (newBoard[i][j] != ".") {
                const cell = document.querySelector(`.cell[data-posi="${i}"][data-posj="${j}"]`)
                cell.innerHTML = getSymbol(newBoard[i][j])
                cell.style.pointerEvents = "none"
                cell.classList.remove("empty")
            }
        }
    }
    
    if (cuurentTurn == opponent(selectedSymbol)) {
        nextTurn()
    }
}