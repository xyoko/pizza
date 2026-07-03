export const filters = [
  { value: "all", label: "Все" },
  { value: "meat", label: "Мясные" },
  { value: "vegan", label: "Вегетарианская" },
  { value: "grill", label: "Гриль" },
  { value: "spicy", label: "Острые" },
  { value: "closed", label: "Закрытые" },
] as const;

export const sorts = [
  { value: "popularity", label: "популярности" },
  { value: "price", label: "цене" },
  { value: "alphabet", label: "алфавиту" },
] as const;
