// import { Link} from 'react-router-dom'
import { rawPizzas } from "@/data/pizzas";
import cartIcon from "../img/cart.svg";

export type CartPizza = {
  id: number;
  size: 25 | 30 | 40;
};

export type CartButtonProps = {
  items: CartPizza[];
};

export function CartButton({ items }: CartButtonProps) {
  const totalPrice = items.reduce((acc, item) => {
    const pizza = rawPizzas.find((p) => p.id === item.id);
    if (!pizza) return acc;
    return acc + pizza["sizes"][item.size];
  }, 0);

  const totalCount = items.length;

  return (
    <button>
      <div className="bg-orange-600 rounded-3xl w-37.5 h-12.5 flex items-center justify-center gap-2 text-white text-xl">
        <h1>{totalPrice}₽</h1>
        <h1>|</h1>
        <div className="flex gap-1 text-center">
          <h1>{totalCount}</h1>
          <img src={cartIcon} alt="" />
        </div>
      </div>
    </button>
  );
}
