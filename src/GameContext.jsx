import { useContext, createContext, useState } from "react";

const GameContext = createContext({});

export const GameProvider = ({ children }) => {
    const [gameState, setGameState] = useState({
        isRunning: false,
        score: 0,
        moleHole: 1,
        });

    const startGame = () => {
        setGameState({...gameState, isRunning: true});
    };

    const stopGame = () => {
        setGameState({...gameState, isRunning: false});
    }

    const clickMole = () => {
        console.log(clickMole)
    }

    const gameContextValue = {
        gameState,
        startGame,
        stopGame,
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