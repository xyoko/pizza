// import { Link} from 'react-router-dom'
import cartIcon from '../img/cart.svg'

function Button(){
    const price = 0;
    const count = 0;

    return(
        <button>
        <div className="bg-orange-600 rounded-3xl w-[150px] h-[50px] flex items-center justify-center gap-2 text-white text-xl">
            <h1>{price}₽</h1>
            <h1>|</h1>
            <div className='flex gap-1 text-center'><h1>{count}</h1><img src={cartIcon} alt="" /></div>
        </div>
        </button>
        
    )
}

export default Button;