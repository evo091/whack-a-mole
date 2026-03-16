import { useContext, createContext, useState } from "react";

const GameContext = createContext({});

export const GameProvider = ({ children }) => {
    
    const getRandHole = () => {
        return Math.floor((Math.random() * 8) + 1)
    }

    const moleToHole = (current) => {
        let newHole;
        while (true) {
            newHole = getRandHole()
            if (newHole !== current) {
                return newHole
            }
        }
    }
    
    const [gameState, setGameState] = useState({
        isRunning: false,
        score: 0,
        moleHole: getRandHole(),
        });

    const startGame = () => {
        setGameState({...gameState, isRunning: true});
    };

    const stopGame = () => {
        setGameState({...gameState, isRunning: false});
    }

    const clickMole = () => {
        setGameState({
            ...gameState, 
            score: gameState.score + 1,
            moleHole: moleToHole(),
        })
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