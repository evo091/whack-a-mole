import { useRef } from "react";
import { useGame } from "./GameContext";
import { WelcomePage } from "./welcome/Welcome";

const NUM_HOLES = 9;
const SHOW_MOLE = .1;

function makeHoles(n=NUM_HOLES, k=SHOW_MOLE) {
  return Array.from({length: n}, () => Math.random() < k);
}

export default function App() {
  const holes = useRef(makeHoles());
  const game = useGame();
  return (
  <>
    <div>
      <WelcomePage />
    </div>
  </>
  );
}
