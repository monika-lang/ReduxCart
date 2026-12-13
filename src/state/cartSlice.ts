import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type CartItem = {
    name: string,
    price: number
}

export interface CartState {
    items: CartItem[],
    wholePrice: number
}

const initialState:CartState = {
    items: [],
    wholePrice: 0
}

export const cartSlice = createSlice({
    name:"cart",
    initialState,
    reducers: {
        addItem:(state, action:PayloadAction<CartItem>) => {
            state.items.push(action.payload)
            state.wholePrice += action.payload.price
        },
        removeItem:(state, action:PayloadAction<number>) => {
            let cartItem = state.items[action.payload]
            if (!cartItem) {
                return;
            }
            state.items.splice(action.payload, 1)
            state.wholePrice -= cartItem.price
        },
        clear:() => initialState
    }
});

const cartReducer = cartSlice.reducer;

export const {addItem, removeItem, clear} = cartSlice.actions;
export default cartReducer;