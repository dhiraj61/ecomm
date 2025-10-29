import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { asyncdeleteproduct, asyncupdateproduct } from '../store/actions/productAction'

const UpdateProduct = () => {
    const product = useSelector((state) => state.productReducer.product)
    const { id } = useParams()
    const updateProduct = product.find((p) => p.id == id)
    const navigate = useNavigate()

    const dispatch = useDispatch()
    const { register, handleSubmit, reset, formState: { errors } } = useForm({
        defaultValues: updateProduct || {}
    })

    const submitHandler = (product) => {
        dispatch(asyncupdateproduct(updateProduct.id,product))
    }

    const deleteHandler = (id) => {
        dispatch(asyncdeleteproduct(id))
        navigate('/productlist')
    }

    return (
        <div className='w-full p-[2rem] flex justify-between'>
            <div className="flex flex-col  w-1/2 text-gray-800 bg-white rounded-2xl p-[1rem] gap-[0.5rem]">
                <img className="w-[15rem] h-[15rem] self-center" src={updateProduct?.image} alt="pimage" />
                <h6 className="font-bold text-2xl">{updateProduct?.title}</h6>
                <h6 className="font-medium text-2xl">₹ {updateProduct?.price}</h6>
                <h6 className="font-mono text-2xl">{updateProduct?.category}</h6>
                <p className="font-light">{updateProduct?.desc}</p>
            </div>
            <div className="w-1/2 flex flex-col">
                <form onSubmit={handleSubmit(submitHandler)} className="w-full flex flex-col text-white gap-[2rem] items-center mt-[8rem] p-[2rem]">
                    <input {...register("image")} className="border-b outline-none text-2xl w-full" type="url" placeholder="image" />
                    <input {...register("title")} className="border-b outline-none text-2xl w-full" type="text" placeholder="title" />
                    <input {...register("price")} className="border-b outline-none text-2xl w-full" type="number" placeholder="₹ inr" />
                    <textarea {...register('desc')} className="border-b outline-none text-2xl w-full" placeholder="description for product"></textarea>
                    <input {...register('category')} className="border-b outline-none text-2xl w-full" type="text" placeholder="category" />
                    <button className="bg-blue-400 border rounded px-4 py-2">Update Product</button>
                </form>
                <div className='flex gap-[5rem] self-center'>
                        <button onClick={()=>{deleteHandler(updateProduct.id)}} className="bg-red-400 border rounded px-4 py-2">Delete Product</button>
                        <button onClick={()=>{navigate('/productlist')}} className="bg-transparent border rounded px-4 py-2">Produc List</button>
                    </div>
            </div>
        </div>
    )
}

export default UpdateProduct