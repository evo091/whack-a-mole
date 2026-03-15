import { useGame } from "./GameContext";

export default function WelcomePage() {
    const { startGame, start } = useGame();

    const buttonName = startGame ? "running" : "not_running"

    return (
        <section className="welcome-page" id="welcome">
            <p>Welcome to Whack A Mole!</p>
            <p>Whack a mole to earn points.</p>
            <p>How Many can you get?</p>
            <button
                id="play"
                className="play-button"
                aria-label="play-game"
                onClick={start}
            >
                {buttonName}
            </button>
        </section>
    )
}