import { useGame } from "/src/GameContext";
import "./welcome.css";

export default function WelcomePage() {
    const { startGame } = useGame();

    return (
        <section className="welcome-page" id="welcome">
            <p>Welcome to Whack a Mole!</p>
            <p>Whack a mole to earn points.</p>
            <p>How Many can you get?</p>
            <button
                id="play"
                className="play-button"
                aria-label="play-game"
                onClick={startGame}
            >
                Play
            </button>
        </section>
    )
}