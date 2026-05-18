import { Dropdown } from "./Dropdown"
import { Header } from "./Header"
import { Wrapper } from "./Wrappper"


export const Diffview = () => {
    return  <Wrapper>
        <div className="flex flex-col gap-10">
            <Header heading="Model output diff View" subheading="Compare output from two model versions" />
            <div className="flex justify-between gap-2">
                <Dropdown />
                <Dropdown />
            </div>
            <div className="flex gap-2 min-h-screen ">
                <div className="bg-stone-900 flex-1 rounded-3xl px-4 py-3 ">
               
                </div>
                <div className="bg-stone-900 flex-1"> 

                </div>
            </div>
        </div>
    </Wrapper>
}