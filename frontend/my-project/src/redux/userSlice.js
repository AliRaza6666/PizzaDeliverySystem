import { createSlice } from "@reduxjs/toolkit";

const initialState={
    name:""

}

const userSlice=createSlice({
    name:"user",

    initialState,
    reducers:{
        user:(state,action)=>{
           state.name=action.payload
           console.log(action.payload)
        }
    }
})
export const {user} =userSlice.actions
export default userSlice.reducer