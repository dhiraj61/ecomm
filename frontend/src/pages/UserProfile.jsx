import { useForm } from "react-hook-form"
import { useDispatch, useSelector } from 'react-redux'
import { asyncdeleteuser, asyncupdateuser, asyncupdateuserep } from "../store/actions/userAction"
import { useNavigate, useParams } from "react-router-dom"

const UserProfile = () => {
    const user = useSelector((state) => state.userReducer.user)
    const { id } = useParams()
    const dispatch = useDispatch()
    const { register, handleSubmit, reset, formState: { errors } } = useForm({
        defaultValues: user || {}
    })
    const navigate = useNavigate()

    const submitHandler = (updateUser) => {
        if(updateUser.email != user.email || updateUser.password != user.password){
            dispatch(asyncupdateuserep(id,updateUser))
            navigate('/signin')
        }
        dispatch(asyncupdateuser(id, updateUser))
    }

    const deleteHandler = (id) => {
        dispatch(asyncdeleteuser(id))
        navigate('/signin')
    }

    return (
        <form onSubmit={handleSubmit(submitHandler)} className="w-full h-full flex flex-col text-white gap-[2rem] items-center mt-[8rem]">
            <input {...register("username")} className="border-b outline-none text-2xl" type="text" placeholder="johndoe" />
            <input {...register("email")} className="border-b outline-none text-2xl" type="email" placeholder="johndoe@gmail.com" />
            <input {...register('password')} className="border-b outline-none text-2xl" type="password" placeholder="********" />
            <div className="flex gap-[2rem]">
                <button className="bg-blue-400 border rounded px-4 py-2 active:scale-95">Update User</button>
                <button onClick={() => { deleteHandler(user.id) }} className="bg-red-400 border rounded px-4 py-2">Delete User</button>
            </div>
        </form>
    )
}

export default UserProfile