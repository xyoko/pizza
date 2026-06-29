import { useState } from "react"
import { pizzas } from "../data/pizzas.tsx"
import { twMerge } from "tailwind-merge"


type PizzaType = "slim" | "thick"
type CmType = '25'| '30'|'40'

type PizzaItem = typeof pizzas[number]

const pizzaTypeArr: PizzaType[] = ["slim", "thick"]
const cmTypeArr: CmType[] = ['25', '30', '40']


function PizzaCard({ item }: { item: PizzaItem }) {
    const [activePizzaType, setActivePizzaType] = useState<PizzaType>("thick")
    const [activeCmType, setActiveCmType] = useState<CmType>('25')

    const [count, setCout] = useState(0)
    return (
        
        <div className="flex flex-col items-center justify-center gap-2">
            <img src={item.img} />
            <h1 className="text-center font-bold">{item.title}</h1>
            <div className="flex flex-col bg-gray-200 gap-2 text-center px-5 py-2 rounded-xl">
                <div className="flex flex-row text-center items-center justify-between mx-2">
                    {pizzaTypeArr.map(el => (
                        <a
                            key={el}
                            onClick={() => setActivePizzaType(el)}
                            className={twMerge("px-5 cursor-pointer", activePizzaType === el && "bg-white rounded-lg")}
                        >
                            {el}
                        </a>
                    ))}
                </div>
                <div className="flex flex-row gap-3 justify-between">
                    {cmTypeArr.map(el => (
                        <a
                            key={el}
                            onClick={() => setActiveCmType(el)}
                            className={twMerge("px-2 cursor-pointer", activeCmType === el && "bg-white rounded-lg")}
                        >
                            {el}cm.
                        </a>
                    ))}
                </div>
                
            </div>
            <div className="flex flex-row items-center gap-16 justify-between ">
                    <h1>от 12 $</h1>
                    <button onClick={()=>{setCout(prevState => prevState + 1)} } className={twMerge('flex p-2 bg-orange-600 rounded-full items-center text-center text-white justify-center', count > 0 && "flex justify-between gap-3 bg-white border-[1px] border-orange-700 text-orange-700 rounded-full")}>
                        <a >+ Добавить</a>
                        <a className="flex text-white bg-orange-600 px-2 text-center rounded-full">{count === 0 ? '' : count}</a>
                    </button>

            </div>
        </div>
    )
}

export function Cards(){
    return(
        <>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 w-full">
                {pizzas.map(item => (
                    <PizzaCard key={item.title} item={item} />
                ))}
            </div>
        </>
    )
}
