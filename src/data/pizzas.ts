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
  id: number;
  img: string;
  title: string;
  sizes: {
    25: number;
    30: number;
    40: number;
  };
  rating: number;
  type: PizzaType;
};

export const rawPizzas: Pizza[] = [
  {
    id: 1,
    img: pizza1,
    title: "CheeseBurger-pizza",
    sizes: {
      25: 295,
      30: 495,
      40: 595,
    },
    rating: 4.8,
    type: "meat",
  },
  {
    id: 2,
    img: pizza2,
    title: "Pineapple-pizza",
    sizes: {
      25: 320,
      30: 420,
      40: 520,
    },
    rating: 4.2,
    type: "vegan",
  },
  {
    id: 3,
    img: pizza3,
    title: "DeepDish-Chikago",
    sizes: {
      25: 460,
      30: 560,
      40: 660,
    },
    rating: 4.7,
    type: "closed",
  },
  {
    id: 4,
    img: pizza4,
    title: "Pizza",
    sizes: {
      25: 285,
      30: 385,
      40: 485,
    },
    rating: 4.1,
    type: "grill",
  },
  {
    id: 5,
    img: pizza5,
    title: "Peperony-pizza",
    sizes: {
      25: 410,
      30: 510,
      40: 610,
    },
    rating: 4.9,
    type: "spicy",
  },
  {
    id: 6,
    img: pizza6,
    title: "Sea-pizza",
    sizes: {
      25: 520,
      30: 620,
      40: 720,
    },
    rating: 4.5,
    type: "vegan",
  },
  {
    id: 7,
    img: pizza7,
    title: "Cheese-pizza",
    sizes: {
      25: 250,
      30: 350,
      40: 450,
    },
    rating: 4.0,
    type: "vegan",
  },
  {
    id: 8,
    img: pizza8,
    title: "Burger-pizza",
    sizes: {
      25: 440,
      30: 540,
      40: 640,
    },
    rating: 4.6,
    type: "meat",
  },
];
