import { Audio } from "../icons/Audio"
import { Docs } from "../icons/Docs"
import { Trash } from "../icons/Trash"
import { Header } from "./Header"
import { Inputbox } from "./InputBox"
import { PlayGround } from "./Playground"
import { Wrapper } from "./Wrappper"


export const Main = () => {
    return <main className="p-4 max-w-full min-h-screen flex flex-col text-primar-text">
        <div className="flex gap-2 max-w-full ">
            <PlayGround />
            <Wrapper>
                <Header heading="Model output diff View" subheading="Compare output from two model versions" />
            </Wrapper>
        </div>
        <div>

        </div>
    </main>
}