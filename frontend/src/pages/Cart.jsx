import { useDispatch, useSelector } from "react-redux"
import { asyncupdatecart } from "../store/actions/cartAction" 

const Cart = () => {
    const dispatch = useDispatch()
    const cart = useSelector((state)=>state.cartReducer.cart)
    const product = useSelector((state)=>state.productReducer.product)
    const getProductDetails = (id) => product.find((p) => p.id === id);

    const IncreaseQuantity = (index) => {
    const copyCart = [...cart.productId];
    copyCart[index] = {
      ...copyCart[index],
      quantity: copyCart[index].quantity + 1,
    };
    dispatch(asyncupdatecart(cart.id, copyCart));
  };

  const DecreaseQuantity = (index) => {
    const copyCart = [...cart.productId];

    if (copyCart[index].quantity === 1) {
      copyCart.splice(index, 1);
    } else {
      copyCart[index] = {
        ...copyCart[index],
        quantity: copyCart[index].quantity - 1,
      };
    }

    dispatch(asyncupdatecart(cart.id, copyCart));
  };
  return (
        <div className="p-5">
            {cart?.productId?.length > 0 ? (cart?.productId?.map((c,i) => {
                const product = getProductDetails(c.id)
                console.log(product)
                return (
                    <div
                        className="mb-3 bg-gray-700 rounded p-[1rem] flex justify-between items-center"
                        key={c.id}
                    >
                        <img
                            className="h-[10vmax]"
                            src={product.image}
                            alt="image"
                        />
                        <h1 className="text-2xl">{product.title}</h1>
                        <h2 className="text-2xl">{product.price}</h2>
                        <div>
                            <button
                                onClick={() => IncreaseQuantity(i,c.id)}
                                className="text-3xl"
                            >
                                +
                            </button>
                            <span className="mx-2 text-xl">{c.quantity}</span>
                            <button
                                onClick={() => DecreaseQuantity(i,c.id)}
                                className="text-3xl"
                            >
                                -
                            </button>
                        </div>
                    </div>
                );
            })) : (<h2 className='mt-10 text-center '>Empty</h2>)}
        </div>
    );
}

export default Cart