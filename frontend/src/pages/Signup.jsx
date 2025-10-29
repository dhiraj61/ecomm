import { nanoid } from "nanoid"
import { useForm } from "react-hook-form"
import { useNavigate } from "react-router-dom"
import {useDispatch} from 'react-redux'
import { asyncsignupuser } from "../store/actions/userAction"

const Signup = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { register, handleSubmit, reset, formState: { errors } } = useForm()

  const submitHandler = (user) =>{
    user.id = nanoid();
    user.isAdmin = false;
    dispatch(asyncsignupuser(user))
    navigate('/signin')
  }

  return (
    <form onSubmit={handleSubmit(submitHandler)} className="w-screen h-screen flex flex-col text-white gap-[2rem] items-center mt-[8rem]">
      <input {...register("username")} className="border-b outline-none text-2xl" type="text" placeholder="johndoe" />
      <input {...register("email")} className="border-b outline-none text-2xl" type="email" placeholder="johndoe@gmail.com" />
      <input {...register('password')} className="border-b outline-none text-2xl" type="password" placeholder="********" />
      <button className="bg-transparent border rounded px-4 py-2">Sign Up</button>
      <h6>Already have an acoount ? <span onClick={() => { navigate('/signin') }} className="text-blue-400">Sign In</span></h6>
    </form>
  )
}

export default Signup