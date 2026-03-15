import {useGame} from "./GameContext";

export default function WhackAMole({moleHole, emptyHole}) {
    const {isRunning} = useGame();
    const holeClass = (isRunning && moleHole) ? "moleHole" : null;

    return (
            <li className={`whack-a-mole ${holeClass}`}>{emptyHole}</li>
    )
}