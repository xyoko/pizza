import Header from "@/components/header";
import triangle from "@/img/pizza_header/Vector.svg";
import { twMerge } from "tailwind-merge";

import PizzaCard from "@/components/pizza-card";
import { rawPizzas } from "@/data/pizzas";
import { useState } from "react";
import { filters, sorts } from "@/lib/constants";
import type { CartPizza } from "../cart-button";

const filters = ["all", "meat", "vegan", "grill", "spicy", "closed"] as const;
const filterRussian: Record<(typeof filters)[number], string> = {
  all: "Все",
  meat: "Мясные",
  vegan: "Веган",
  grill: "Гриль",
  spicy: "Острое",
  closed: "Закрытые",
};
const sorts = ["popularity", "price", "alphabet"] as const;
const sortRussian: Record<(typeof sorts)[number], string> = {
  popularity: "популярности",
  price: "цене",
  alphabet: "алфавиту",
};

export default function HomePage() {
  const [showSortPopup, setShowSortPopup] = useState(false);
  const [filter, setFilter] =
    useState<(typeof filters)[number]["value"]>("all");
  const [sortValue, setSortValue] =
    useState<(typeof sorts)[number]["value"]>("popularity");
  const sort = sorts.find((s) => s.value === sortValue) ?? sorts[0];

  const pizzas = [...rawPizzas]
    .filter((p) => (filter === "all" ? true : p.type === filter))
    .toSorted((p1, p2) => {
      if (sort.value === "price") return p1.sizes["25"] - p2.sizes["25"];
      if (sort.value === "alphabet") return p1.title.localeCompare(p2.title);
      return p2.rating - p1.rating;
    });

  const [cartItems, setCartItems] = useState<CartPizza[]>([]);

  function addToCart(item: CartPizza) {
    setCartItems((prevCart) => [...prevCart, item]);
  }

  function removeFromCart(item: CartPizza) {
    setCartItems((prevCart) =>
      prevCart.filter(
        (cartItem) => !(cartItem.id === item.id && cartItem.size === item.size)
      )
    );
  }

  return (
    <>
      <div className="mx-auto min-w-0 flex flex-col px-6 py-8 gap-5">
        {/*header*/}
        <Header items={cartItems} />
        <div className="bg-black/9 h-px"></div>
        <div className="flex flex-row justify-between items-center">
          <div className="flex flex-row gap-2">
            {filters.map((f) => (
              <button
                key={f.value}
                onClick={() => setFilter(f.value)}
                className={twMerge(
                  "bg-gray-100 cursor-pointer py-2 px-4 text-black text-center rounded-3xl",
                  filter === f.value && "bg-black text-white"
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <img
              src={triangle}
              className={showSortPopup ? "rotate-180" : ""}
            ></img>
            <div className="flex flex-col relative">
              <button
                className="text-orange-700 underline decoration-dotted"
                onClick={() => setShowSortPopup(!showSortPopup)}
              >
                {sort.label}
              </button>
              <div
                className={
                  showSortPopup
                    ? "absolute top-8 right-3 bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden"
                    : "hidden bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden"
                }
              >
                {sorts.map((s) => (
                  <button
                    key={s.value}
                    onClick={() => {
                      setSortValue(s.value);
                      setShowSortPopup(false);
                    }}
                    className="block px-4 py-2 text-gray-700 hover:text-orange-400 hover:bg-orange-100"
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 w-full">
          {pizzas.map((item) => (
            <PizzaCard
              key={item.id}
              item={item}
              cartItems={cartItems}
              addToCart={addToCart}
              removeFromCart={removeFromCart}
            />
          ))}
        </div>
      </div>
    </>
  );
}
