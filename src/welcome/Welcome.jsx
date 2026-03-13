import { useGame } from "./GameContext";

export default function WelcomePage() {
    const

    const buttonName = 

    return (
        <section className="welcome-page">
            <p>Welcome to Whack a Mole!</p>
            <p>Whack a mole to earn points.</p>
            <p>How Many can you get?</p>
            <button
                id="play"
                className="play-button"
                aria-label="play-game"
                onClick={}
            >
                {buttonName}
            </button>
        </section>
    )
}