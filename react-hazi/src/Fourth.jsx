import { useState, useEffect, use } from "react"

export default function Fourth(){
    
    const [data, setData] = useState({url: '', list: []});

    async function getData(){
        const response = await fetch('http://localhost:3000/f')
        const result = await response.json()
        setData(result.data)
    }

    useEffect(() => {
        getData()
    }, [])

    return(
        <>
        {data.url && <img src={data.url} width="300"/>}
            <ol>
                {data.list.map((item, index) => <li key={index}>{item}</li>)}
            </ol>
        </>
    )
}