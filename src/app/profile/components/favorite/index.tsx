"use client"
import { FiEdit, FiX } from "react-icons/fi";
import { useState } from "react";

export function Favoritecard(){
    const [input, setInput] = useState("")
    const [showInput, setShowinput] = useState(false)
    const [gameName, setGameName] = useState("")

    function handleButton(){
        setShowinput(!showInput)

        if(input !== ""){
            setGameName(input)
        }

        setInput("")
    }
    return(
        <div className=" w-full bg-gray-900 p-4 h-44 text-white rounded-lg flex justify-between flex-col">
            {showInput ? (
                <div className="flex items-center justify-center gap-3">
                    <input 
                    className=" w-full rounded-md h-8 text-black bg-white px-3"
                    type="text" 
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    />
                
                <button
                className="cursor-pointer"
                onClick={handleButton}
                >
                    <FiX size={24} color="#FFF" />
                </button>

                </div>
            ) : (
                <button 
            className="self-start hover:scale-110 duration-200 transition-all cursor-pointer"
            onClick={handleButton}
            >
                <FiEdit size={24} color="#FFF"/>
            </button>
            )}

            {gameName && (
                <div>
                    <span className="text-white">Jogo Favorito:</span>
                    <p className="font-bold text-white">{gameName}</p>
                </div>
            )}
            {!gameName && (
                <p onClick={handleButton} className=" select-none cursor-pointer font-bold text-white">Adicionar jogo</p>
            )}
        </div>
    )
}