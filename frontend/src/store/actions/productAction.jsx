    import axios from "../../api/config"
    import { toast } from "react-toastify"
    import { loadProduct } from "../reducers/productSlice"

    export const asynccreateproduct = (product) => async (dispatch,getState) => {
        try {
            await axios.post('/product',product)
            dispatch(asyncproductlist())
            toast.success('Product Created',{autoClose:1000})
        } catch (error) {
            toast.error(error,{autoClose:1000})
        }
    }

    export const asyncproductlist =  () => async (dispatch,getState) => {
        try {
            const {data} = await axios.get(`/product`)
            dispatch(loadProduct(data))
        } catch (error) {
            toast.error(error)
        }
    }

    export const asyncupdateproduct =  (id,product) => async (dispatch,getState) => {
        try {
            await axios.patch(`/product/${id}`,product)
            dispatch(asyncproductlist())
            toast.success('Product Updated!')
        } catch (error) {
            toast.error(error)
        }
    }

    export const asyncdeleteproduct = (id) => async (dispatch,getstate) => {
        try {
            await axios.delete(`/product/${id}`)
            dispatch(asyncproductlist())
            toast.success('Product Deleted',{autoClose:1000})
        } catch (error) {
            toast.error(error)
        }
    }