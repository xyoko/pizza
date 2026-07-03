import { CartButton, type CartPizza } from "./cart-button";
import Logo from "./logo";

type HeaderProps = {
  items: CartPizza[];
};

function Header({ items }: HeaderProps) {
  return (
    <div className="aligh-center justify-between flex">
      <Logo />
      <CartButton items={items} />
    </div>
  );
}
export default Header;
