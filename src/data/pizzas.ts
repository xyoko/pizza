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
  price_a: number;
  price_b: number;
  price_c: number;
  rating: number;
  type: PizzaType;
};

export const rawPizzas: Pizza[] = [
  {
    img: pizza1,
    title: "CheeseBurger-pizza",
    price_a: 395,
    price_b: 495,
    price_c: 595,
    rating: 4.8,
    type: "meat",
  },
  {
    img: pizza2,
    title: "Pineapple-pizza",
    price_a: 320,
    price_b: 420,
    price_c: 520,
    rating: 4.2,
    type: "vegan",
  },
  {
    img: pizza3,
    title: "DeepDish-Chikago",
    price_a: 460,
    price_b: 560,
    price_c: 660,
    rating: 4.7,
    type: "closed",
  },
  {
    img: pizza4,
    title: "Pizza",
    price_a: 285,
    price_b: 385,
    price_c: 485,
    rating: 4.1,
    type: "grill",
  },
  {
    img: pizza5,
    title: "Peperony-pizza",
    price_a: 410,
    price_b: 510,
    price_c: 610,
    rating: 4.9,
    type: "spicy",
  },
  {
    img: pizza6,
    title: "Sea-pizza",
    price_a: 520,
    price_b: 620,
    price_c: 720,
    rating: 4.5,
    type: "vegan",
  },
  {
    img: pizza7,
    title: "Cheese-pizza",
    price_a: 250,
    price_b: 350,
    price_c: 450,
    rating: 4.0,
    type: "vegan",
  },
  {
    img: pizza8,
    title: "Burger-pizza",
    price_a: 440,
    price_b: 540,
    price_c: 640,
    rating: 4.6,
    type: "meat",
  },
];
