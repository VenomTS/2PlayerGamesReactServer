class GameHandler
{
    game = null;
    moveCount = 0;

    constructor(game)
    {
        this.game = game;
    }

    async waitForMessage(ws)
    {
        return new Promise((resolve) =>
        {
            ws.once("message", (msg) =>
            {
                resolve(msg.toString());
            })
        })
    }

    async handleGameLogic()
    {
        let [movePlayer, nonMovePlayer] = this.game.getPlayers(this.moveCount);

        while(!this.game.isFinished())
        {
            const boardState = this.game.getGameState();
            movePlayer.send("BOARD_STATE;" + boardState);
            nonMovePlayer.send("BOARD_STATE;" + boardState);

            const legalMoves = this.game.getLegalMoves(this.moveCount);
            movePlayer.send("YOUR_TURN;" + legalMoves);
            nonMovePlayer.send("OPPONENT_TURN");

            let response = await this.waitForMessage(movePlayer);

            while(response.split(";")[0] !== "MAKE_MOVE")
            {
                response = await this.waitForMessage(movePlayer);
            }

            const responseSplit = response.split(";");

            console.log(responseSplit);

            if(!this.game.makeMove(responseSplit[1], this.moveCount))
                continue;

            this.moveCount += 1;
            const temp = movePlayer;
            movePlayer = nonMovePlayer;
            nonMovePlayer = temp;
        }

        const boardState = this.game.getGameState();
        movePlayer.send("BOARD_STATE;" + boardState);
        nonMovePlayer.send("BOARD_STATE;" + boardState);

        const winner = this.game.getWinner();
        if(winner === null)
        {
            movePlayer.send("DRAW");
            nonMovePlayer.send("DRAW");
        }
        else if(winner === movePlayer)
        {
            movePlayer.send("YOU_WON");
            nonMovePlayer.send("YOU_LOST");
        }
        else
        {
            movePlayer.send("YOU_LOST");
            nonMovePlayer.send("YOU_WON");
        }

        console.log(this.game.getGameState());
    }


}

module.exports = GameHandler;