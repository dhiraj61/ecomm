import { nanoid } from "nanoid"
import { useForm } from "react-hook-form"
import { useDispatch } from 'react-redux'
import { asynccreateproduct } from "../store/actions/productAction"

const CreateProduct = () => {
    const dispatch = useDispatch()
    const { register, handleSubmit, reset, formState: { errors } ,watch} = useForm()
    const imageUrl = watch("image")

    const submitHandler = (product) => {
        product.id = nanoid();
        dispatch(asynccreateproduct(product))
        reset()
    }

    return (
        <div className="w-full flex justify-center">
            <div className="w-1/2 flex justify-center items-center h-full">
                {imageUrl && (<img className="w-[20rem] h-[20rem] mt-[8rem]" src={imageUrl} alt="preview" />)}
            </div>
            <div className="w-1/2">
            <form onSubmit={handleSubmit(submitHandler)} className="w-full flex flex-col text-white gap-[2rem] items-center mt-[8rem]">
                <input {...register("image")} className="border-b outline-none text-2xl w-1/2" type="url" placeholder="image"/>
                <input {...register("title")} className="border-b outline-none text-2xl w-1/2" type="text" placeholder="title" />
                <input {...register("price")} className="border-b outline-none text-2xl w-1/2" type="number" placeholder="₹ inr" />
                <textarea {...register('desc')} className="border-b outline-none text-2xl w-1/2" placeholder="description for product"></textarea>
                <input {...register('category')} className="border-b outline-none text-2xl w-1/2" type="text" placeholder="category" />
                <button className="bg-transparent border rounded px-4 py-2">Create Product</button>
            </form>
            </div>
        </div>
    )
}

export default CreateProduct