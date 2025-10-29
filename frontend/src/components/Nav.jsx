import { useDispatch, useSelector } from 'react-redux'
import { NavLink, useNavigate } from 'react-router-dom'
import { asynclogoutuser } from '../store/actions/userAction';

const Nav = () => {
    const { user } = useSelector((state) => state.userReducer);
    const { cart } = useSelector((state) => state.cartReducer);
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const logoutUser = () => {
        dispatch(asynclogoutuser(user))
        navigate('/signin')
    }
    return (
        <nav className='w-full flex justify-center relative'>
            {user && <NavLink className="absolute left-[2rem] top-[1rem] text-2xl active:scale-95" to={`/userprofile/${user.id}`}>{user.username}</NavLink>}
            <div className='flex gap-[2rem] bg-gray-700 px-8 py-4 border rounded-xl'>
                <NavLink className={({ isActive }) => isActive ? "text-orange-500" : "text-white"} to='/productlist'>Product</NavLink>
                {user?.isAdmin && <NavLink className={({ isActive }) => isActive ? "text-orange-500" : "text-white"} to='/productcreate'>Create Product</NavLink>}
                {user && <NavLink className={({ isActive }) => isActive ? "text-orange-500" : "text-white"} to={`/cart/${user.id}`}>Cart</NavLink>}
            </div>
            {user ? <button onClick={logoutUser} className='absolute right-[6rem] top-[1rem] bg-red-400 px-4 py-2 rounded-xl active:scale-95'>Logout</button> : <button onClick={() => { navigate('/signin') }} className='absolute right-[6rem] top-[1rem] bg-transparent border text-white px-4 py-2 rounded-xl active:scale-95'>Sign In</button>}
        </nav>
    )
}

export default Nav