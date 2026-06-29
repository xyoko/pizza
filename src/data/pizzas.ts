import pizza1 from "../img/pizza/pizza1.png";
import pizza2 from "../img/pizza/pizza2.png";
import pizza3 from "../img/pizza/pizza3.png";
import pizza4 from "../img/pizza/pizza4.png";
import pizza5 from "../img/pizza/pizza5.png";
import pizza6 from "../img/pizza/pizza6.png";
import pizza7 from "../img/pizza/pizza7.png";
import pizza8 from "../img/pizza/pizza8.png";

export type PizzaType = "meat" | "vegan" | "grill" | "spicy" | "closed";

export type Pizza = {
  img: string;
  title: string;
  price: number;
  rating: number;
  type: PizzaType;
};

export const rawPizzas: Pizza[] = [
  {
    img: pizza1,
    title: "CheeseBurger-pizza",
    price: 395,
    rating: 4.8,
    type: "meat",
  },
  {
    img: pizza2,
    title: "Pineapple-pizza",
    price: 320,
    rating: 4.2,
    type: "vegan",
  },
  {
    img: pizza3,
    title: "DeepDish-Chikago",
    price: 460,
    rating: 4.7,
    type: "closed",
  },
  {
    img: pizza4,
    title: "Pizza",
    price: 285,
    rating: 4.1,
    type: "grill",
  },
  {
    img: pizza5,
    title: "Peperony-pizza",
    price: 410,
    rating: 4.9,
    type: "spicy",
  },
  {
    img: pizza6,
    title: "Sea-pizza",
    price: 520,
    rating: 4.5,
    type: "vegan",
  },
  {
    img: pizza7,
    title: "Cheese-pizza",
    price: 250,
    rating: 4.0,
    type: "vegan",
  },
  {
    img: pizza8,
    title: "Burger-pizza",
    price: 440,
    rating: 4.6,
    type: "meat",
  },
];
