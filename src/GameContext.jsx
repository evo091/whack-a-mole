import { useContext, createContext, useState } from "react";

const GameContext = createContext({});

export const GameProvider = ({ children }) => {
    const [gameState, setGameState] = useState({
        isRunning: false,
        score: 0,
        });

    const startGame = () => {
        setGameState({...gameState, isRunning: true});
    };

    const stopGame = () => {
        setGameState({...gameState, isRunning: false});
    }

    const moleHole = () => {
        console.log(moleHole)
    }

    const clickMole = () => {
        console.log(clickMole)
    }

    const gameContextValue = {
        gameState,
        startGame,
        stopGame,
        moleHole,
        clickMole,
    };

    return (
        <GameContext value={gameContextValue}>
            {children}
        </GameContext>
    );
}

export const useGame = () => {
    return useContext(GameContext);
}