import {useGame} from "/src/GameContext";
import "/src/WhackAMole/WhackAMole.css";

export function WhackAMole() {
    const { moleHole } = useGame();
    const moleHoleClass = moleHole ? "moleHole" : null;

    return (
    <>
      <li className={`hole ${moleHoleClass}`}><img src="hole.png"></img></li>
      <li className={`hole ${moleHoleClass}`}><img src="hole.png"></img></li>
      <li className={`hole ${moleHoleClass}`}><img src="hole.png"></img></li>
      <li className={`hole ${moleHoleClass}`}><img src="hole.png"></img></li>
      <li className={`hole ${moleHoleClass}`}><img src="hole.png"></img></li>
      <li className={`hole ${moleHoleClass}`}><img src="hole.png"></img></li>
      <li className={`hole ${moleHoleClass}`}><img src="hole.png"></img></li>
      <li className={`hole ${moleHoleClass}`}><img src="hole.png"></img></li>
      <li className={`hole ${moleHoleClass}`}><img src="hole.png"></img></li>
    </>
    )
}
