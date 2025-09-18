import { useState } from "react";
import styles from "./Board.module.css";

// Better design would be to have an enum of game states, e.g.:
// enum GameState {
//   X_TURN,
//   O_TURN,
//   X_WIN,
//   O_WIN,
//   GAME_OVER_NO_WIN,
// }

// Vite toolchain doesn't like using enums like this
// "This syntax is not allowed when 'erasableSyntaxOnly' is enabled."
// But it still works in the production app.
enum SquareValue {
  None = "",
  X = "X",
  O = "O",
}

function Board() {
  const [squares, setSquares] = useState<SquareValue[]>(
    Array.from({ length: 9 }, () => SquareValue.None)
  );
  const [currentPlayer, setCurrentPlayer] = useState<SquareValue>(
    SquareValue.X
  );
  const [gameOver, setGameOver] = useState<boolean>(false);
  const [gameStatus, setGameStatus] = useState<string>(
    `To Move: ${currentPlayer}`
  );

  const checkWinner = (squares: SquareValue[]) => {
    let winner = null;
    if (
      squares[0] != SquareValue.None &&
      squares[0] == squares[1] &&
      squares[1] == squares[2]
    ) {
      winner = squares[0];
    } else if (
      squares[3] != SquareValue.None &&
      squares[3] == squares[4] &&
      squares[4] == squares[5]
    ) {
      winner = squares[3];
    } else if (
      squares[6] != SquareValue.None &&
      squares[6] == squares[7] &&
      squares[7] == squares[8]
    ) {
      winner = squares[6];
    } else if (
      squares[0] != SquareValue.None &&
      squares[0] == squares[3] &&
      squares[3] == squares[6]
    ) {
      winner = squares[0];
    } else if (
      squares[1] != SquareValue.None &&
      squares[1] == squares[4] &&
      squares[4] == squares[7]
    ) {
      winner = squares[1];
    } else if (
      squares[2] != SquareValue.None &&
      squares[2] == squares[5] &&
      squares[5] == squares[8]
    ) {
      winner = squares[2];
    } else if (
      squares[0] != SquareValue.None &&
      squares[0] == squares[4] &&
      squares[4] == squares[8]
    ) {
      winner = squares[0];
    } else if (
      squares[2] != SquareValue.None &&
      squares[2] == squares[4] &&
      squares[4] == squares[6]
    ) {
      winner = squares[2];
    }

    if (winner) {
      console.log("winner: " + winner);
      setGameOver(true);
    }

    return winner;
  };

  const checkBoardFull = (squares: SquareValue[]) => {
    let boardFull = true;
    for (let i = 0; i < 9; i++) {
      if (squares[i] == SquareValue.None) {
        boardFull = false;
        break;
      }
    }
    if (boardFull) {
      setGameOver(true);
    }

    return boardFull;
  };

  const handleSquareClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (gameOver) {
      return;
    }

    const squareId: number = parseInt(
      (event.target as HTMLDivElement).dataset.id || "-1"
    );
    console.log(squareId);

    if (
      squareId < 0 ||
      squares[squareId] == SquareValue.X ||
      squares[squareId] == SquareValue.O
    ) {
      return;
    }

    const newSquares = [...squares];
    newSquares[squareId] = currentPlayer;
    setSquares(newSquares);

    // Check if someone won
    const winner = checkWinner(newSquares);
    if (winner) {
      setGameStatus(`${winner} Wins!`);
      return;
    }

    const boardFull = checkBoardFull(newSquares);
    if (boardFull) {
      setGameStatus(`Game Over`);
      return;
    }

    const nextPlayer =
      currentPlayer == SquareValue.X ? SquareValue.O : SquareValue.X;
    setCurrentPlayer(nextPlayer);
    setGameStatus(`To Move: ${nextPlayer}`);
  };

  return (
    <>
      <div className={styles.board}>
        {squares.map((element, index) => (
          <div
            className={styles.square}
            key={index}
            data-id={index}
            onClick={handleSquareClick}
          >
            {element}
          </div>
        ))}
      </div>
      <div>{gameStatus}</div>
    </>
  );
}

export default Board;
