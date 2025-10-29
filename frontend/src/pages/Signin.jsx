import { useNavigate } from "react-router-dom"
import { useForm } from 'react-hook-form'
import { useDispatch, useSelector } from "react-redux"
import { asyncsigninuser } from "../store/actions/userAction"
import { useEffect } from "react"

const Signin = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { register, handleSubmit, reset, formState: { errors } } = useForm()

  const user = useSelector((state)=>state.userReducer.user)

  useEffect(()=>{
    if(user?.id){
    navigate('/productlist')
  }
  },[user,navigate])

  const submitHandler = async (user) => {
    const res = await dispatch(asyncsigninuser(user));
    if (res) {
      navigate('/productlist');
    } else {
      alert('Please enter valid credentials!');
    }
  }

  return (
    <form onSubmit={handleSubmit(submitHandler)} className="w-full h-full flex flex-col text-white gap-[2rem] items-center mt-[8rem]">
      <input {...register('email')} className="border-b outline-none text-2xl" type="email" placeholder="johndoe@gmail.com" />
      <input {...register('password')} className="border-b outline-none text-2xl" type="password" placeholder="********" />
      <button className="bg-transparent border rounded px-4 py-2">Sign In</button>
      <h6>Don't have an acoount ? <span onClick={() => { navigate('/signup') }} className="text-blue-400">Sign Up</span></h6>
    </form>
  )
}

export default Signin