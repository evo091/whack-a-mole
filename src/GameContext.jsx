import { useContext, createContext, useState } from "react";

const GameContext = createContext({});

export GameProvider = ({ children }) => {

}


export const useGame = () => {
    return useContext(GameContext);
}