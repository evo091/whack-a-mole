import { useContext, createContext, useState } from "react";

const GameContext = createContext({});

export const GameProvider = ({ children }) => {
    const [isRunning, setIsRunning] = useState();

    const gameState = {
        isRunning: false,
        score: 0,
    }

    const toggleGameState = () => {
        setIsRunning(isRunning=> !isRunning);
    };

    const gameContextValue = {
        gameState,
        toggleGameState,
        isRunning,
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