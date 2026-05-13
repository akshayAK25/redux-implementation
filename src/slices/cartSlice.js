import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cart: [],
  totalItems:0,
  subtotal:0,
};


const cartSlice = createSlice({

    name: "cart",
    initialState:initialState,
    reducers: {
        addToCart:(state,action)=>{
            const product = action.payload;
            const {cart}=state;

            const productInCart = cart.find((item) => item.id === product.id);
            if (productInCart) {
                state.cart = cart.map((item) =>{
                    if( item.id === product.id)
                        { 
                            item.quantity+=1 
                            
                        }
                        return item;
                        
                    }
                );
            } else {
                state.cart=[...cart, { ...product, quantity: 1 }];
            }

            state.totalItems = state.cart.reduce((sum, item) => sum + item.quantity, 0);
            state.subtotal = state.cart.reduce((sum, item) => sum + item.price * item.quantity,0);

        },

        decreaseQuantity:(state,action)=>{
            
            const updatedCart = state.cart
            .map((item) =>
                item.id === action.payload? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0);
        
        // setCart(updatedCart);
        state.cart=updatedCart
        
        state.totalItems = state.cart.reduce((sum, item) => sum + item.quantity, 0);
        state.subtotal = state.cart.reduce((sum, item) => sum + item.price * item.quantity,0);
        }
    }

});

export const {addToCart,decreaseQuantity}=cartSlice.actions;
export default cartSlice.reducer;





