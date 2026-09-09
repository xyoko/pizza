import { CartButton } from "./cart-button";
import Logo from "./Logo";
import { useCart } from "@/context/cart-context";

function Header() {
  const { cartItems } = useCart();

  return (
    <div className="aligh-center justify-between flex">
      <Logo />
      <CartButton items={cartItems} />
    </div>
  );
}

export default Header;
