const TicTacToe = require('./TicTacToe');
const GameHandler = require('./GameHandler');

const WebSocket = require('ws');
const ConnectFour = require("./ConnectFour");

const wss = new WebSocket.Server({ host: '0.0.0.0', port: 8080 });

const gameQueue = {
    "TIC_TAC_TOE": null,
    "CONNECT_FOUR": null,
    "CHECKERS": null,
};

const inGame = [];

wss.on('connection', (ws) =>
{
    console.log('Client connected');

    ws.on('message', async (msg) => {
        if(inGame.some(player => player === ws))
            return;
        inGame.push(ws);
        ws.send("ENTER_QUEUE");
        if (msg.toString() === "TIC_TAC_TOE") {
            if (gameQueue[msg.toString()] == null) {
                gameQueue[msg.toString()] = ws;
                return;
            }

            const playerOne = gameQueue[msg.toString()];
            const ttt = new TicTacToe(playerOne, ws);

            gameQueue[msg.toString()] = null;

            playerOne.send("START_GAME");
            ws.send("START_GAME");

            const gameHandler = new GameHandler(ttt);
            gameHandler.handleGameLogic();
            console.log("Game finished");
        }
        else if(msg.toString() === "CONNECT_FOUR")
        {
            if(gameQueue[msg.toString()] == null)
            {
                gameQueue[msg.toString()] = ws;
                return;
            }

            const playerOne = gameQueue[msg.toString()];
            const connectFour = new ConnectFour(playerOne, ws);

            gameQueue[msg.toString()] = null;
            playerOne.send("START_GAME");
            ws.send("START_GAME");

            const gameHandler = new GameHandler(connectFour);
            gameHandler.handleGameLogic();
        }
    });

    ws.on('close', () =>
    {
        console.log('Client disconnected');
    });
});

console.log('WebSocket server running on ws://localhost:8080');
