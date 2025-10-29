import { useDispatch, useSelector } from "react-redux"
import Nav from "./components/Nav"
import MainRoute from "./routes/MainRoute"
import { useEffect } from "react"
import { asyncgetcurrentuser } from "./store/actions/userAction"
import { asyncproductlist } from "./store/actions/productAction"
import { asyncgetcart } from "./store/actions/cartAction"

function App() {
  const dispatch = useDispatch()
  const user = useSelector((state)=>state.userReducer.user)
  useEffect(()=>{
    dispatch(asyncproductlist());
    dispatch(asyncgetcurrentuser());
  },[dispatch])

  useEffect(() => {
    if (user?.id) {
      dispatch(asyncgetcart(user.id));
    }
  }, [user, dispatch]);
  
  return (
    <div className="bg-gray-800 w-full min-h-dvh text-white p-[2rem]">
      <Nav />
      <MainRoute />
    </div>
  )
}

export default App
