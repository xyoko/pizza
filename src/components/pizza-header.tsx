import triangle from '../img/pizza_header/Vector.svg';
import { useState } from 'react';

function Pizza_Header() {
  const hidden =
    'hidden bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden';
  const unhidden =
    'absolute top-8 right-3 bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden';
  const [isvisi, isnotvisi] = useState<boolean>(true);
  const [sort, setSort] = useState<string>('popularity'); //'popularity' | 'price' | 'alphabet'
  const popularity = 'popularity';
  const price = 'price';
  const alphabet = 'alphabet';
  const all = 'Все';
  const meat = 'Мясные';
  const vegan = 'Веган';
  const grill = 'Гриль';
  const spicy = 'Острое';
  const closed = 'Закрытые';
  const [active, setActive] = useState(all);
  const secondaryBg =
    'bg-gray-100 cursor-pointer py-2 px-4 text-black text-center rounded-3xl';
  const primaryBg =
    'bg-black py-2 cursor-pointer px-4 text-white text-center rounded-3xl';
  return (
    <>
      <div className="flex flex-row justify-between items-center">
        <div className="flex flex-row gap-2">
          <a
            onClick={() => setActive(all)}
            className={active === all ? primaryBg : secondaryBg}
          >
            {all}
          </a>
          <a
            onClick={() => setActive(meat)}
            className={active === meat ? primaryBg : secondaryBg}
          >
            {meat}
          </a>
          <a
            onClick={() => setActive(vegan)}
            className={active === vegan ? primaryBg : secondaryBg}
          >
            {vegan}
          </a>
          <a
            onClick={() => setActive(grill)}
            className={active === grill ? primaryBg : secondaryBg}
          >
            {grill}
          </a>
          <a
            onClick={() => setActive(spicy)}
            className={active === spicy ? primaryBg : secondaryBg}
          >
            {spicy}
          </a>
          <a
            onClick={() => setActive(closed)}
            className={active === closed ? primaryBg : secondaryBg}
          >
            {closed}
          </a>
        </div>
        <div className="flex gap-2">
          <img src={triangle}></img>
          <h1>Сортировка по:</h1>
          <div className="flex flex-col relative">
            <button
              className="text-orange-700 underline decoration-dotted"
              onClick={() => isnotvisi(false)}
            >
              {sort}
            </button>
            <div className={isvisi ? hidden : unhidden}>
              <a
                onClick={() => {
                  isnotvisi(true);
                  setSort(popularity);
                }}
                href="#"
                className="block px-4 py-2 text-gray-700 hover:text-orange-400 hover:bg-orange-100"
              >
                {popularity}
              </a>
              <a
                onClick={() => {
                  isnotvisi(true);
                  setSort(price);
                }}
                href="#"
                className="block px-4 py-2 text-gray-700 hover:text-orange-400 hover:bg-orange-100"
              >
                {price}
              </a>
              <a
                onClick={() => {
                  isnotvisi(true);
                  setSort(alphabet);
                }}
                href="#"
                className="block px-4 py-2 text-gray-700 hover:text-orange-400 hover:bg-orange-100"
              >
                {alphabet}
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Pizza_Header;
