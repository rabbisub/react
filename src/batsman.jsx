import { useState } from "react"

export default function Batsman(){

    const [run, setRun] =useState(0)
    const [four, setFour] =useState(0)
    const [six, setSix] =useState(0)

    const handleSingle=()=>{
        setRun(run+1)

    }
    const handleDouble=()=>{
        setRun(run+2)

    }
    const handleTriple=()=>{
        setRun(run+3)

    }
    const handleFour=()=>{
        const newFour= four +1
        setFour(newFour)
        setRun(run+4)

    }
    const handleSix=()=>{
        const newSix= six +1
        setSix(newSix)
        setRun(run+6)

    }


    return (
        <div style={{border: '1px solid black', margin: '10px', padding: '10px'}}>
            
            <p>Runs: {run}</p>
            <p>Four:{four}</p>
            <p>Six:{six}</p>
            {
                run> 50 && <P>You scored:50 </P>
            }

           <button onClick={handleSingle}>Single</button>
           <button onClick={handleDouble}>Double</button>
           <button onClick={handleTriple}>Triple</button>
           <button onClick={handleFour}>Four</button>
           <button onClick={handleSix}>Six</button>
           <button>Out</button>
        </div>
    )
}