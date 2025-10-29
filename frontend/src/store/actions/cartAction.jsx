import { toast } from "react-toastify"
import axios from "../../api/config"
import { addtocart } from "../reducers/cartSlice"

export const asyncaddtocart = (cart) => async (dispatch, getState) => {
    try {
        const { data } = await axios.get(`/cart`)
        const usercart = data.find((c) => c.userId === cart.userId)
        if (usercart) {
            const existingProduct = usercart.productId.find(
                (p) => p.id === cart.productId
            )

            if (existingProduct) {
                const updateProduct = usercart.productId.map((p) =>
                    p.id === cart.productId
                        ? { ...p, quantity: p.quantity + 1 }
                        : p
                )

                await axios.patch(`/cart/${usercart.id}`, { productId: updateProduct })
            } else {
                const updateproduct = [
                    ...usercart.productId,
                    { id: cart.productId, quantity: 1 },
                ];

                await axios.patch(`/cart/${usercart.id}`, { productId: updateproduct })
            }
        } else {
            await axios.post(`/cart`, {
                userId: cart.userId,
                productId: [{ id: cart.productId, quantity: 1 }],
            });
        }

        dispatch(asyncgetcart(cart.userId))
        toast.success('Added To Cart', { autoClose: 1000 })
    } catch (error) {
        toast.error(error, { autoClose: 1000 })
    }
}

export const asyncgetcart = (userid) => async (dispatch) => {
  try {
    const { data } = await axios.get(`/cart/?userId=${userid}`);
    if (data.length > 0) {
      dispatch(addtocart(data[0]));
    } else {
      dispatch(addtocart([]));
    }
  } catch (error) {
    toast.error(error.message, { autoClose: 1000 });
  }
};

export const asyncupdatecart = (cartid, updatedCart) => async (dispatch, getState) => {
  try {
    const { data } = await axios.patch(`/cart/${cartid}`, { productId: updatedCart });
    dispatch(addtocart(data));
  } catch (error) {
    toast.error(error.message, { autoClose: 1000 });
  }
};