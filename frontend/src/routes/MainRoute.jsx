import { Route, Routes } from 'react-router-dom'
import { lazy, Suspense } from 'react'
const Home = lazy(() => import('../pages/Home'));
const Signin = lazy(() => import('../pages/Signin'));
const About = lazy(() => import('../pages/About'));
const Signup = lazy(() => import('../pages/Signup'));
const CreateProduct = lazy(() => import('../pages/CreateProduct'));
const UpdateProduct = lazy(() => import('../pages/UpdateProduct'));
const PageNotFound = lazy(() => import('../pages/PageNotFound'));
const UserProfile = lazy(() => import('../pages/UserProfile'));
const Cart = lazy(() => import('../pages/Cart'));
const Product = lazy(() => import('../pages/Product'));
import { useSelector } from 'react-redux'

const MainRoute = () => {
    const user = useSelector((state)=>state.userReducer.user)
    return (
        <Suspense fallback={<h2 className='mt-10 text-center'>Loading...</h2>}>
            <Routes>
            <Route path='/productlist' element={<Product />} />
            {user?.isAdmin && <Route path='/updateproduct/:id' element={<UpdateProduct/>}/>}
            {user?.isAdmin && <Route path='/productcreate' element={<CreateProduct />} />}
            {!user?.id && <Route path='/signup' element={<Signup />} />}
            <Route path='/userprofile/:id' element={<UserProfile/>} />
            <Route path='/signin' element={<Signin />} />
            <Route path='/cart/:userId' element={<Cart/>}/>
            <Route path='*' element={<PageNotFound/>}/>
        </Routes>
        </Suspense>
    )
}

export default MainRoute