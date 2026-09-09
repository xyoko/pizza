import cartIcon from "../img/cart.svg";
import { rawPizzas } from "@/data/pizzas";

export type CartPizza = {
  id: number;
  size?: 25 | 30 | 40;
  price?: number;
  quantity?: number;
};

export type CartButtonProps = {
  items: CartPizza[];
};

export function CartButton({ items }: CartButtonProps) {
  const totalPrice = items.reduce((acc, item) => {
    if (typeof item.price === "number") {
      return acc + item.price * (item.quantity ?? 1);
    }

    const pizza = rawPizzas.find((p) => p.id === item.id);
    if (!pizza || !item.size) return acc;

    return acc + pizza.sizes[item.size] * (item.quantity ?? 1);
  }, 0);

  const totalCount = items.reduce((acc, item) => acc + (item.quantity ?? 1), 0);

  return (
    <button type="button">
      <div className="bg-orange-600 rounded-3xl w-37.5 h-12.5 flex items-center justify-center gap-2 text-white text-xl">
        <h1>{totalPrice}₽</h1>
        <h1>|</h1>
        <div className="flex gap-1 text-center">
          <h1>{totalCount}</h1>
          <img src={cartIcon} alt="cart" />
        </div>
      </div>
    </button>
  );
}
