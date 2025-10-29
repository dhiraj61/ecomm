import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    cart:[]
}

const cartSlice = createSlice({
    name:"cart",
    initialState,
    reducers:{
        addtocart:(state,action)=>{
            state.cart = action.payload
        },
        removecart:(state,action)=>{
            state.cart=[]
        }
    }
})

export default cartSlice.reducer;
export const {addtocart,removecart} = cartSlice.actions