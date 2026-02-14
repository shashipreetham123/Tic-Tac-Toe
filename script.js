function opponent(player) {
    return (player == "X") ? "O" : "X"
}


function findWinner(board) {
    let combinations = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],

        [0, 4, 8],
        [2, 4, 6],

        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8]
    ]

    for (const [a, b, c] of combinations) {
        const a2 = a % 3;
        const a1 = (a - a2) / 3;

        const b2 = b % 3;
        const b1 = (b - b2) / 3;

        const c2 = c % 3;
        const c1 = (c - c2) / 3;

        if (board[a1][a2] != "." && board[a1][a2] == board[b1][b2] && board[b1][b2] == board[c1][c2]) {
            return { status: "win", player: board[a1][a2], combination: [a, b, c]}
        }
        
    }

    for (let i = 0; i < board.length; i++) {
        if (board[i].includes(".")) {
            return {status: "can-go-on", player: null, combination: null}
        }
    }

    return {status: "draw", player: null, combination: null};
}

function minimax(board, depth, alpha, beta, isMaximizing, ai) {

    const winner = findWinner(board)

    if (winner.status == "draw") {
        return 0
    }
    if (winner.status == "win" && winner.player == ai) {
        return 10 - depth
    }
    if (winner.status == "win" && winner.player == opponent(ai)) {
        return -10 + depth
    }
    

    if (isMaximizing) {
        let bestScore = -Infinity
        for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 3; j++) {
                if(board[i][j] != ".") continue
                board[i][j] = ai
                let score = minimax(board, depth + 1, alpha, beta, false, ai)
                bestScore = Math.max(bestScore, score)
                alpha = Math.max(alpha, bestScore)
                board[i][j] = "."

                if (alpha >= beta) {
                    return bestScore
                }
            }
        }
        return bestScore
    } else {
        let bestScore = Infinity
        for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 3; j++) {
                if (board[i][j] != ".") continue
                board[i][j] = opponent(ai)
                let score = minimax(board, depth + 1, alpha, beta, true, ai)
                bestScore = Math.min(bestScore, score)

                beta = Math.min(beta, bestScore)
                board[i][j] = "."

                if (alpha >= beta) {
                    return bestScore
                }
            }
        }
        return bestScore
    }

}

function bestMove(board, player) {

    let move = []
    let bestScore = -Infinity

    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            if (board[i][j] != ".") continue
            board[i][j] = player
            let score = minimax(board, 1, -Infinity, Infinity, false, player)
            if (bestScore < score) {
                bestScore = score
                move = [i, j]
            }
            board[i][j] = "."
        }
    }

    return {move, bestScore}
}

