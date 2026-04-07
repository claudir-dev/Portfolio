'use client'
import Image from "next/image"
import {FaMoon} from 'react-icons/fa'
import { useState, useEffect } from "react"
export default function Navbar () {
    const [frase, setfrase] = useState(0)

    const array = [
        "Node.js",
        "React.js",
        "Next.js",
        "JavaScript",
        "Python",
    ]

    useEffect(() => {
        const intervalo = setInterval(()=> {
            setfrase((prevfrase) => (prevfrase + 1) % array.length)
        },2000)
        return clearInterval(intervalo)
    }, [])

    
    return (
        <div className="h-svh">
            <div className="border-b-white border-b flex justify-between bg-slate-900 p-5">
                <div>
                    
                </div>
                <div className="space-x-10">
                    <a href="">Início</a>
                    <a href="">Tecnologias</a>
                    <a href="">Projetos</a>
                    <a href="">Sobre</a>
                    <a href="">Contato</a>
                </div>
            </div>  

            <div className="flex justify-around items-center">  
                <div>
                    <Image className="animate-girar 2s linear infinite" src='/sala_jogos.png' width={1000} height={700} alt="quarto gamer"></Image>
                </div>

                <div>
                    <p>Desenvolvedor FullStack</p>
                    <p className="text-6xl font-bold bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 shadow-[0_0_40px_rgba(139,92,246,0.5)]">{array[frase]}</p>
                </div>
            </div>    
        </div>
    )
}
