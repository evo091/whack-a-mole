import { WhackAMole } from "/src/WhackAMole/WhackAMole";
import { useGame } from "/src/GameContext";
import "/src/WhackAMole/Scoreboard.css"

export default function Scoreboard() {
    const { gameState, stopGame } = useGame();

    return (
        <section className="holes" id="holes">
            <div className="scoreboard">
                <p id="score">Score: {gameState.score}</p>
                <button
                    id="restart"
                    className="restart-button"
                    aria-label="restart" 
                    onClick={stopGame}
                >
                    Restart
                </button>
            </div>
            <ul className="game-board">
                <WhackAMole />
            </ul>
        </section>
    );
}
            

/**{emptyHole?.map((moleHole, i) => (
<WhackAMole key={i} moleHole={moleHole} hole={hole}))} />*/