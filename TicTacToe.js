class TicTacToe
{
    playerOne = null;
    playerTwo = null;

    rows = 3;
    cols = 3;

    board;

    constructor(playerOne, playerTwo)
    {
        this.playerOne = playerOne;
        this.playerTwo = playerTwo;

        this.createBoard();
    }

    createBoard()
    {
        const board = [];
        for(let i = 0; i < this.rows; i++)
        {
            board[i] = [];
            for(let j = 0; j < this.cols; j++)
            {
                board[i][j] = "Unoccupied";
            }
        }
        this.board = board;
    }

    getPlayers(moveCount)
    {
        return moveCount % 2 === 0 ? [this.playerOne, this.playerTwo] : [this.playerTwo, this.playerOne];
    }

    isFinished()
    {
        for(let i = 0; i < this.rows; i++)
        {
            if(this.board[i][0] === this.board[i][1] &&
            this.board[i][1] === this.board[i][2] &&
            this.board[i][0] !== "Unoccupied")
                return true;

            if(this.board[0][i] === this.board[1][i] &&
                this.board[1][i] === this.board[2][i] &&
                this.board[0][i] !== "Unoccupied")
                return true;
        }

        if(this.board[0][0] === this.board[1][1] &&
        this.board[1][1] && this.board[2][2] &&
        this.board[0][0] !== "Unoccupied")
            return true;

        if(this.board[2][0] === this.board[1][1] &&
            this.board[1][1] && this.board[0][2] &&
            this.board[2][0] !== "Unoccupied")
            return true;

        for(let i = 0; i < this.rows; i++)
            for(let j = 0; j < this.cols; j++)
                if(this.board[i][j] === "Unoccupied")
                    return false;

        return true;
    }

    getWinner()
    {
        for(let i = 0; i < this.rows; i++)
        {
            if(this.board[i][0] === this.board[i][1] &&
                this.board[i][1] === this.board[i][2] &&
                this.board[i][0] !== "Unoccupied")
                return this.board[i][0] === "PlayerOne" ? this.playerOne : this.playerTwo;

            if(this.board[0][i] === this.board[1][i] &&
                this.board[1][i] === this.board[2][i] &&
                this.board[0][i] !== "Unoccupied")
                return this.board[0][i] === "PlayerOne" ? this.playerOne : this.playerTwo;
        }

        if(this.board[0][0] === this.board[1][1] &&
            this.board[1][1] && this.board[2][2] &&
            this.board[0][0] !== "Unoccupied")
            return this.board[0][0] === "PlayerOne" ? this.playerOne : this.playerTwo;

        if(this.board[2][0] === this.board[1][1] &&
            this.board[1][1] && this.board[0][2] &&
            this.board[2][0] !== "Unoccupied")
            return this.board[2][0] === "PlayerOne" ? this.playerOne : this.playerTwo;

        return null;
    }

    getLegalMoves()
    {
        const legalMoves = [];
        for(let i = 0; i < this.rows; i++)
            for(let j = 0; j < this.cols; j++)
                if(this.board[i][j] === "Unoccupied")
                    legalMoves.push((i * this.rows + j).toString());

        return legalMoves.join(",");
    }

    makeMove(move, moveCount)
    {
        const actualMove = parseInt(move);

        const row = Math.floor(actualMove / 3);
        const col = actualMove % 3;

        this.board[row][col] = moveCount % 2 === 0 ? "PlayerOne" : "PlayerTwo";
        return true;
    }

    getGameState()
    {
        return this.board.join(',');
    }
}

module.exports = TicTacToe;