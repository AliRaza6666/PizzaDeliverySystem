import { createSlice, current } from "@reduxjs/toolkit";

const initialState = {
  items: [],
  currentPizza: {}
}
const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {

    addPizza: (state,action) => {
      state.currentPizza.pizza = action.payload
      console.log(current(state.currentPizza))

    },
    addCheeze: (state, action) => {
      state.currentPizza.cheeze = action.payload
      console.log(current(state.currentPizza))

    },
    addSauce: (state, action) => {
      state.currentPizza.sauce = action.payload
      console.log(current(state.currentPizza))

    },
    addVeggies: (state, action) => {
      state.currentPizza.veggies = action.payload
      console.log(current(state.currentPizza))
    },
    addToCart: (state, action) => {

      state.items.push({ ...state.currentPizza })
      console.log(current(state.currentPizza))
      state.currentPizza = {}  //resting curent piza after pushing for next order
      //console.log(current(state.items))
    },
    clearCart:(state,action)=>{
      state.items=[]
    }
  }
})

export const { addToCart, addPizza, addCheeze, addVeggies, addSauce,clearCart } = cartSlice.actions
export default cartSlice.reducer