import { loginuser, logoutuser } from "../reducers/userSlice";
import axios from '../../api/config'
import { toast } from "react-toastify";
import { autoBatchEnhancer } from "@reduxjs/toolkit";

export const asyncsignupuser = (user) => async (dispatch, getState) => {
    try {
        await axios.post('/user', user)
        toast.success('User Registered', { autoClose: 1000 })
    } catch (error) {
        toast.error(error, { autoClose: 1000 })
    }
}

export const asyncsigninuser = (user) => async (dispatch, getState) => {
    try {
        const { data } = await axios.get(`/user?email=${user.email}&password=${user.password}`)
        if (data[0]) {
            // console.log(data[0])
            toast.success('User logged in!', { autoClose: 1000 })
            localStorage.setItem('user', JSON.stringify(data[0]))
            dispatch(loginuser(data[0]))
            return data[0]
        } else {
            toast.error('Wrong Credentials!', { autoClose: 1000 })
        }
    } catch (error) {
        toast.error(error, { autoClose: 1000 })
    }
}

export const asyncgetcurrentuser = (user) => async (dispatch, getState) => {
    try {
        const user = JSON.parse(localStorage.getItem('user'))
        if (user) {
            dispatch(loginuser(user))
        } else {
            toast.error('You Need to Login')
        }
    } catch (error) {
        toast.error(error, { autoClose: 1000 })
    }
}

export const asynclogoutuser = (user) => async (dispatch, getState) => {
    try {
        localStorage.removeItem('user')
        dispatch(logoutuser())
        toast.success('User Logged Out!', { autoClose: 1000 })
    } catch (error) {
        toast.error(error, { autoClose: 1000 })
    }
}

export const asyncupdateuserep = (id, user) => async (dispatch, getState) => {
    try {
        await axios.patch(`/user/${id}`, user);
        localStorage.removeItem('user')
        dispatch(logoutuser());
        toast.success("User Updated!",{autoClose:1000});
    } catch (error) {
        console.log(error);
    }
}

export const asyncupdateuser = (id, user) => async (dispatch, getState) => {
    try {
        const { data } = await axios.patch(`/user/${id}`, user);
        localStorage.setItem("user", JSON.stringify(data));
        dispatch(asyncgetcurrentuser());
        toast.success("User Updated!",{autoClose:1000});
    } catch (error) {
        console.log(error);
    }
}


export const asyncdeleteuser = (id) => async (dispatch, getState) => {
    try {
        await axios.delete(`/user/${id}`)
        localStorage.removeItem('user')
        dispatch(logoutuser())
        toast.success('User Deleted', { autoClose: 1000 })
    } catch (error) {
        toast.error(error)
    }
}