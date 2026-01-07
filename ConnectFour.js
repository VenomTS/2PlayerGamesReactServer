class ConnectFour
{
    playerOne = null;
    playerTwo = null;

    rows = 6;
    cols = 7;

    board;

    lowestRow = [];

    constructor(playerOne, playerTwo)
    {
        this.playerOne = playerOne;
        this.playerTwo = playerTwo;

        this.createBoard();
        this.createLowestRow();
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
        console.log(board);
        this.board = board;
    }

    createLowestRow()
    {
        for(let col = 0; col < this.cols; col++)
        {
            this.lowestRow[col] = 0;
        }
    }

    getPlayers(moveCount)
    {
        return moveCount % 2 === 0 ? [this.playerOne, this.playerTwo] : [this.playerTwo, this.playerOne];
    }

    isFinished()
    {
        for(let row = 0; row < this.rows - 3; row++)
        {
            for(var col = 0; col < this.cols; col++)
            {
                if(this.board[row][col] === this.board[row + 1][col]
                && this.board[row + 1][col] === this.board[row + 2][col]
                && this.board[row + 2][col] === this.board[row + 3][col]
                && this.board[row][col] !== "Unoccupied")
                    return true;
            }
        }

        for(let col = 0; col < this.cols - 3; col++)
        {
            for(let row = 0; row < this.rows; row++)
            {
                if(this.board[row][col] === this.board[row][col + 1]
                    && this.board[row][col + 1] === this.board[row][col + 2]
                    && this.board[row][col + 2] === this.board[row][col + 3]
                    && this.board[row][col] !== "Unoccupied")
                    return true;
            }
        }

        for(let row = 0; row < this.rows - 3; row++)
        {
            for(let col = 0; col < this.cols - 3; col++)
            {
                if(this.board[row][col] === this.board[row + 1][col + 1]
                    && this.board[row + 1][col + 1] === this.board[row + 2][col + 2]
                    && this.board[row + 2][col + 2] === this.board[row + 3][col + 3]
                    && this.board[row][col] !== "Unoccupied")
                    return true;
            }
        }

        for(let row = this.rows - 1; row > 2; row--)
        {
            for(let col = 0; col < this.cols - 3; col++)
            {
                console.log(row, col);
                if(this.board[row][col] === this.board[row - 1][col + 1]
                && this.board[row - 1][col + 1] === this.board[row - 2][col + 2]
                && this.board[row - 2][col + 2] === this.board[row - 3][col + 3]
                && this.board[row][col] !== "Unoccupied")
                    return true;
            }
        }

        for(let i = 0; i < this.rows; i++)
            for(let j = 0; j < this.cols; j++)
                if(this.board[i][j] === "Unoccupied")
                    return false;

        return true;
    }

    getWinner()
    {
        for(let row = 0; row < this.rows - 3; row++)
        {
            for(var col = 0; col < this.cols; col++)
            {
                if(this.board[row][col] === this.board[row + 1][col]
                    && this.board[row + 1][col] === this.board[row + 2][col]
                    && this.board[row + 2][col] === this.board[row + 3][col]
                    && this.board[row][col] !== "Unoccupied")
                    return this.board[row][col] === "PlayerOne" ? this.playerOne : this.playerTwo;
            }
        }

        for(let col = 0; col < this.cols - 3; col++)
        {
            for(let row = 0; row < this.rows; row++)
            {
                if(this.board[row][col] === this.board[row][col + 1]
                    && this.board[row][col + 1] === this.board[row][col + 2]
                    && this.board[row][col + 2] === this.board[row][col + 3]
                    && this.board[row][col] !== "Unoccupied")
                    return this.board[row][col] === "PlayerOne" ? this.playerOne : this.playerTwo;
            }
        }

        for(let row = 0; row < this.rows - 3; row++)
        {
            for(let col = 0; col < this.cols - 3; col++)
            {
                if(this.board[row][col] === this.board[row + 1][col + 1]
                    && this.board[row + 1][col + 1] === this.board[row + 2][col + 2]
                    && this.board[row + 2][col + 2] === this.board[row + 3][col + 3]
                    && this.board[row][col] !== "Unoccupied")
                    return this.board[row][col] === "PlayerOne" ? this.playerOne : this.playerTwo;
            }
        }

        for(let row = this.rows - 1; row > 2; row--)
        {
            for(let col = 0; col < this.cols - 3; col++)
            {
                if(this.board[row][col] === this.board[row - 1][col + 1]
                    && this.board[row - 1][col + 1] === this.board[row - 2][col + 2]
                    && this.board[row - 2][col + 2] === this.board[row - 3][col + 3]
                    && this.board[row][col] !== "Unoccupied")
                    return this.board[row][col] === "PlayerOne" ? this.playerOne : this.playerTwo;
            }
        }

        return null;
    }

    getLegalMoves()
    {
        const legalMoves = [];

        for(var col = 0; col < this.cols; col++)
        {
            if(this.lowestRow[col] >= 6)
                continue;

            legalMoves.push(col);
        }

        return legalMoves.join(",");
    }

    makeMove(move, moveCount)
    {
        const actualMove = parseInt(move);

        const row = this.lowestRow[actualMove]++;
        this.board[row][actualMove] = moveCount % 2 === 0 ? "PlayerOne" : "PlayerTwo";
        return true;
    }

    getGameState()
    {
        return this.board.join(',');
    }
}

module.exports = ConnectFour;