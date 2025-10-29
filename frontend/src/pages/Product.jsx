  import { useEffect, useState } from "react";
  import axios from "../api/config"
  import { useDispatch, useSelector } from "react-redux"
  import { useNavigate } from "react-router-dom";
  import { asyncaddtocart } from "../store/actions/cartAction";
  import { nanoid } from "nanoid";
  import { lazyloadproduct } from "../store/reducers/productSlice";
  import InfiniteScroll from "react-infinite-scroll-component";
import { toast } from "react-toastify";

  const Product = () => {
    const product = useSelector((state) => state.productReducer.product);
    const user = useSelector((state) => state.userReducer.user)
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const [hasMore,sethasMore] = useState(true)

    const addincart = (userid, productid) => {
      if(!userid){
        toast.error('Please Login To add items to cart!',{autoClose:1000})
        return
      }
      const cart = {id:nanoid(),userId:userid,productId:productid}
      dispatch(asyncaddtocart(cart))
    }

    const fetchlazyProducts = async () => {
      try {
        const res = await axios.get(
          `/product?_limit=6&_start=${product.length}`
        )
        const data = res.data
        if(data.length == 0){
          sethasMore(false)
        }else{
          dispatch(lazyloadproduct(data))
        }
      } catch (error) {
        toast.error(error)
      }
    }

    useEffect(() => {
    if (product.length === 0) {
      fetchlazyProducts()
    }
  }, []);

    return (
      <InfiniteScroll
              dataLength={product.length}
              next={fetchlazyProducts}
              hasMore={hasMore}
              loader={<h4>Loading...</h4>}
              endMessage={
                  product.length > 0 ? (<p style={{ textAlign: "center" }}>
                      <b>Yay! You have seen it all</b>
                  </p>) : (<h2 className="text-center mt-10">Loading...</h2>)
              }
          >
      <div className="flex flex-wrap p-[2rem] justify-between">{
        product.length > 0 && (product.map((product, id) => {
          return <div key={id} className="flex flex-col mt-4 w-[18rem] text-gray-800 bg-white rounded-2xl p-[1rem] gap-[0.5rem]">
            <img className="w-[10rem] h-[10rem] self-center" src={product.image} alt="pimage" />
            <h6 className="font-bold text-2xl">{product.title}</h6>
            <h6 className="font-medium text-2xl">₹ {product.price}</h6>
            <h6 className="font-mono">{product.category}</h6>
            <p className="font-light">{product.desc.slice(0, 100)}</p>
            <div className="flex justify-between">
              <button onClick={() => { addincart(user.id, product.id) }} className="font-bold w-auto active:scale-95">Add to Cart</button>
              {user?.isAdmin && <h1 onClick={() => { navigate(`/updateproduct/${product.id}`) }} className="font-bold w-auto">Edit Product</h1>}
            </div>
          </div>
        }))
      }</div>
      </InfiniteScroll>
    )
  }

  export default Product