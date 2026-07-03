import Header from "@/components/Header";
import triangle from "@/img/pizza_header/Vector.svg";
import { twMerge } from "tailwind-merge";

import PizzaCard from "@/components/pizza-card";
import { rawPizzas } from "@/data/pizzas";
import { useState } from "react";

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
  const [filter, setFilter] = useState<(typeof filters)[number]>("all");
  const [sort, setSort] = useState<(typeof sorts)[number]>("popularity");
  const pizzas = [...rawPizzas]
    .filter((p) => (filter === "all" ? true : p.type === filter))
    .toSorted((p1, p2) => {
      if (sort === "price") return p1.price_a - p2.price_b;
      if (sort === "alphabet") return p1.title.localeCompare(p2.title);
      return p2.rating - p1.rating;
    });
  const [cartCount, setCartCount] = useState(0);
  const [cartTotal, setCartTotal] = useState(0);

  const handleAddToCart = (price: number) => {
    setCartCount((prev) => prev + 1);
    setCartTotal((prev) => prev + price);
  };

  return (
    <>
      <div className="mx-auto min-w-0 flex flex-col px-6 py-8 gap-5">
        {/*header*/}
        <Header cartCount={cartCount} cartTotal={cartTotal} />
        <div className="bg-black/9 h-px"></div>
        <div className="flex flex-row justify-between items-center">
          <div className="flex flex-row gap-2">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={twMerge(
                  "bg-gray-100 cursor-pointer py-2 px-4 text-black text-center rounded-3xl",
                  filter === f && "bg-black text-white"
                )}
              >
                {filterRussian[f]}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <img src={triangle} className={showSortPopup ? "rotate-180" : ""}></img>
            <div className="flex flex-col relative">
              <button
                className="text-orange-700 underline decoration-dotted"
                onClick={() => setShowSortPopup(!showSortPopup) }
              >
                {sortRussian[sort]}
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
                    key={s}
                    onClick={() => {
                      setSort(s);
                      setShowSortPopup(false);
                    }}
                    className="block px-4 py-2 text-gray-700 hover:text-orange-400 hover:bg-orange-100"
                  >
                    {sortRussian[s]}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 w-full">
          {pizzas.map((item, index) => (
            <PizzaCard key={index} item={item} />
          ))}
        </div>
      </div>
    </>
  );
}
