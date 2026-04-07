'use client'
import Image from "next/image"
import {FaMoon} from 'react-icons/fa'
import { useState, useEffect } from "react"
import Text from '@/components/textdinamico'
export default function Navbar() {
    const [carregando, setcarregando] = useState(true)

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

            <div className="flex justify-between items-center p-10">  
                <div className="-ml-20">
                    <Image className="animate-girar" src='/sala_jogos.png' width={1000} height={700} alt="quarto gamer"></Image>
                </div>

                <div >
                    <div>
                        <p>Desenvolvedor FullStack</p>
                    </div>
                    <div className="max-w-xs ">
                        <p className="text-6xl break-all font-bold text-background-gradient-to-r from-blue-500 via-purple-500 to-pink-500">{<Text/>}</p>
                    </div>
                </div>    
            </div>    
        </div>
    )
}
