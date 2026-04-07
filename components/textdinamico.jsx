import { useState, useEffect } from "react"
export default function TextoDinamico() {
    const [Index, setIndex] = useState(0)

    const array = [
        "Node.js",
        "React.js",
        "Next.js",
        "JavaScript",
        "Python"
    ]

    useEffect(() => {
        const intervalo = setInterval(() => {
            setIndex((prevIndex) => (prevIndex + 1) % array.length)
        },2000)
    },[])
    return (
        <div>
            <p>{array[Index]}</p>
        </div>
    )
}