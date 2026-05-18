import { Add } from "../icons/Add"
import { Audio } from "../icons/Audio"


export const Textbox = () => {
    return <div className="w-full grid grid-cols-[30px_1fr] grid-rows-2 py-3 px-4 bg-stone-900 rounded-3xl   " >
        <div className="col-span-3 row-span-1 flex items-center ">
            <textarea  placeholder="Ask Anything" className=" w-full rounded-3xl px-2  outline-none "/>
        </div>
        <div className="flex items-center justify-center rounded-4xl hover:bg-stone-700 px-5 cursor-pointer">
            <Add size="sm" />
        </div>
        <div className="flex flex-row items-center justify-end gap-3">
           <div>
                <Audio size="sm" />
           </div>
           <div>
                <Audio size="sm" />
           </div>
        </div>
    </div>
}