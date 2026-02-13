import { useState } from 'react'

export default function Second(){
    const [shown, setShown] = useState(true)
    return (
        <>
            <section>
                <img src="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fimage.tmdb.org%2Ft%2Fp%2Foriginal%2FolPXihyFeeNvnaD6IOBltgIV1FU.jpg&f=1&nofb=1&ipt=01171d26e0c4c672079d73c2faa141d80a48932ea5175ed0d1401e20b9f6f28b" alt="Ez egy kép" title=":)" width="300" style={{display: shown? "block" : "none"}}/>
                <button id="showPicture" onClick={() => setShown(true)}>Mutat</button>
                <button id="hidePicture" onClick={() => setShown(false)}>Elrejt</button>
            </section>
        </>
    )
}