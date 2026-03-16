import { useGame } from "./GameContext";
//import { useRef } from "react";
import WelcomePage from "./welcome/Welcome";
import Scoreboard from "/src/WhackAMole/Scoreboard";

/**const NUM_HOLES = 9;
const MOLE_CHANCE = .11;

function moleToHole(n = NUM_HOLES, c = MOLE_CHANCE) {
  return Array.from({ length: n }, () => Math.random() < c);
}*/

export default function App() {

  //const moles = useRef(moleToHole());
  const {gameState} = useGame();
  console.log(gameState);

    return (
      <>
        <h1>Whack a Mole</h1>
        {gameState.isRunning ? (
          <Scoreboard />
        ) : (
          <WelcomePage />
        )}
      </>
    );
  }


//  <WhackAMole className={game}/>

//label="Holes" hole="hole.png" whereMole={moles.current}