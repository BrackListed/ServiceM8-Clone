import { Bell, ChevronDown, CircleQuestionMark, Mail, Search } from "lucide-react";

export function Header(){
    return(
        <div className="w-full h-1/12 bg-zinc-50 border-b-2 border-black/5 flex justify-between">
            <div className="flex gap-5 p-3">
                <img src = "/images/servicem8.png"></img>
                <div className="flex justify-center gap-10 items-center text-[#555] font-semibold">
                    <span>Home</span>
                    <span>Dispatch Board</span>
                    <span>Invoicing</span>
                    <span className="flex items-center">Account<ChevronDown/></span>
                    <button className="py-2 px-6 bg-lime-500 text-zinc-50 rounded-full">New Job</button>
                </div>
            </div>
            <div className="flex justify-center gap-8 items-center px-3">
                <Search/>
                <Bell/>
                <Mail/>
                <CircleQuestionMark/>
                <span className="flex items-center">BrackListed <ChevronDown/></span>
            </div>
        </div>
    )
}