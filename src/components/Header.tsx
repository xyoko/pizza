import Button from './button';
import Logo from './Logo';

type HeaderProps = {
  cartCount: number;
  cartTotal: number;
};

function Header({ cartCount, cartTotal }: HeaderProps) {
  return (
    <div className="aligh-center justify-between flex">
      <Logo />
      <Button price={cartTotal} count={cartCount} />
    </div>
  );
}
export default Header;
