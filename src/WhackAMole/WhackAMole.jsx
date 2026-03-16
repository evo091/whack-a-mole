import {useGame} from "/src/GameContext";
//import "/src/WhackAMole/WhackAMole.css";
import "/src/index.css"

export function WhackAMole() {
    const { gameState, clickMole } = useGame();
 
    const holes = [];

    for (let i = 0; i < 9; i++) {
      if (i == gameState.moleHole) {
        holes.push(<li key={i} className="mole hole" onClick={clickMole}></li>)
      } else {
          holes.push(
          <li key={i} className="hole"></li>
        )
      }
    }

    return (
    <>
      {holes}
    </>
    )
}