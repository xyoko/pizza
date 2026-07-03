// import { Link} from 'react-router-dom'
import cartIcon from '../img/cart.svg'

type ButtonProps = {
    price: number;
    count: number;
  };


function Button({ price, count }: ButtonProps) {
    return(
        <button>
        <div className="bg-orange-600 rounded-3xl w-[150px] h-[50px] flex items-center justify-center gap-2 text-white text-xl">
            <h1>{price == 0 ? "0" : price}₽</h1>
            <h1>|</h1>
            <div className='flex gap-1 text-center'><h1>{count === 0 ? "" : count}</h1><img src={cartIcon} alt="" /></div>
        </div>
        </button>
        
    )
}

export default Button;