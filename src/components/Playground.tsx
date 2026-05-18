import { useState } from "react"
import { Audio } from "../icons/Audio"
import { Docs } from "../icons/Docs"
import { Trash } from "../icons/Trash"
import { Header } from "./Header"
import { Inputbox } from "./InputBox"
import { Wrapper } from "./Wrappper"
import type { InputType } from "../types/input-types"
import { Textbox } from "./Textbox"
import { LiveMetrices } from "./LiveMetrices"




export const PlayGround = () => {

    const [input,setInput] = useState<InputType>("text");

    return <Wrapper>
        <div className="flex flex-col gap-10">
            <Header heading="Inference Playground" subheading="Test on device Inference" />
            <div className="flex flex-col gap-5">
                <div className="flex justify-between items-center">
                    <div className="flex justify-between items-center gap-1 ">
                        <Inputbox icon={<Docs size="sm"/>} text="Text"  input={input} onClick={() => setInput("text")} type="text" />
                        <Inputbox icon={<Audio size="sm"/>} text="Audio" onClick={() => setInput("audio")} type="audio" input={input} />
                    </div>
                    <div>
                        <Inputbox icon={<Trash size="sm"/>} text="Clear" onClick={() => {}} />
                    </div>
                </div>
                <Textbox />
            </div>
            <div className="flex justify-between items-center ">
                <p className="text-xl font-semibold">Model Response</p>
                <Inputbox icon={<Trash size="sm"/>} text="Stop" onClick={() => {}} />
            </div>
            <div className="min-h-screen bg-stone-900 rounded-3xl p-4 overflow-auto ">
                
            </div>
            <LiveMetrices />
        </div>
    </Wrapper> 
}