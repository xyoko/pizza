import logo from '../img/logo_pizza.png'

function Logo(){
    return(
        <div className="flex flex-row gap-2 items-center">
            <img src={logo}></img>
            <div className="flex flex-col items-start ">
                <h1 className="text-bold text-black text-2xl font-bold">REACT PIZZA</h1>
                <p className="text-gray-600 ">самая вкуная пицца во всленной</p>
            </div>
        </div>
        
    )
}

export default Logo