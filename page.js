"use client"

import { useEffect ,useState} from "react";

const Joke = ()=>{
     const [result, setResult] = useState(null);
    const url = "https://official-joke-api.appspot.com/random_joke";
    const fetchJoke = async()=>{
        const res = await fetch (url)
        const data =await res.json()
        console.log(data)
        setResult(data)
    } 

    useEffect(()=>{
         fetchJoke ();
    },[])
    return(
    <div className="flex w-2xl h-0.5">
        <div>
            <h1>{result?result.setup:"loading.."}</h1>
    <br />
    <button onClick={fetchJoke}>Next Joke</button>
        </div>
    
    </div>
    )
}

export default Joke;