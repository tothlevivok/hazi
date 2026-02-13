import { useState } from 'react'

export default function Third(){
    const [data, setData] = useState({name: '...', price: '...'})

    async function getData(){
        const response = await fetch('http://localhost:3000/')
        const result = await response.json()
        setData(result.data)
    }

    return (
        <>
            <section>
                <p>{data.name}</p>
                <p>{data.price}</p>
                <button onClick={getData}>Betöltés</button>
            </section>
        </>
    )
}