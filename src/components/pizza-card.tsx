import type { Pizza } from "@/data/pizzas";
import { useState } from "react";
import { twMerge } from "tailwind-merge";
import type { CartPizza } from "./cart-button";
// import Button from "./button";
//

type PizzaType = "slim" | "thick";
type CmType = 25 | 30 | 40;
// type PizzaCardProps = {
//   item: Pizza;
//   onAddToCart: (price: number) => void;
// };

const pizzaTypeArr: PizzaType[] = ["slim", "thick"];
const cmTypeArr: CmType[] = [25, 30, 40];

type PizzaCardProps = {
  item: Pizza;
  cartItems: CartPizza[];
  addToCart: (item: CartPizza) => void;
  removeFromCart: (item: CartPizza) => void;
};

export default function PizzaCard({
  item,
  cartItems,
  addToCart,
  // removeFromCart,
}: PizzaCardProps) {
  const [activePizzaType, setActivePizzaType] = useState<PizzaType>("thick");
  const [activeCmType, setActiveCmType] = useState<CmType>(25);

  const count = cartItems.filter((cartItem) => cartItem.id === item.id).length;

  return (
    <div className="flex flex-col items-center justify-center gap-2">
      <img src={item.img} />
      <h1 className="text-center font-bold">{item.title}</h1>
      <div className="flex flex-col bg-gray-200 gap-2 text-center px-5 py-2 rounded-xl">
        <div className="flex flex-row text-center items-center justify-between mx-2">
          {pizzaTypeArr.map((el) => (
            <a
              key={el}
              onClick={() => setActivePizzaType(el)}
              className={twMerge(
                "px-5 cursor-pointer",
                activePizzaType === el && "bg-white rounded-lg"
              )}
            >
              {el}
            </a>
          ))}
        </div>
        <div className="flex flex-row gap-3 justify-between">
          {cmTypeArr.map((el) => (
            <a
              key={el}
              onClick={() => setActiveCmType(el)}
              className={twMerge(
                "px-2 cursor-pointer",
                activeCmType === el && "bg-white rounded-lg"
              )}
            >
              {el}cm.
            </a>
          ))}
        </div>
      </div>
      <div className="flex flex-row items-center gap-16 justify-between text-sm">
        <h1>от {item.sizes[activeCmType]} $</h1>
        <button
          onClick={() => addToCart({ id: item.id, size: activeCmType })}
          className={twMerge(
            "flex p-2 bg-orange-600 rounded-full items-center text-center text-white justify-center",
            count > 0 &&
              "flex justify-between gap-3 bg-white border border-orange-700 text-orange-700 rounded-full"
          )}
        >
          <span>+ Добавить</span>
          <span className="flex text-white bg-orange-600 px-2 text-center rounded-full">
            {count === 0 ? "" : count}
          </span>
        </button>
      </div>
    </div>
  );
}
