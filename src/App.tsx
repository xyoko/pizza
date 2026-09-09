import { Route, Routes } from 'react-router-dom';
import './App.css';
import HomePage from './components/home/page';
import CartPage from './components/cart';
import { CartProvider } from './context/cart-context';

function App() {
  return (
    <CartProvider>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="*" element={<div>Not found</div>} />
      </Routes>
    </CartProvider>
  );
}

export default App;
