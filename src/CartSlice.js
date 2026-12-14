import { createSlice } from "@reduxjs/toolkit";

let cartSlice = createSlice({
    name: "cart",
    initialState: [], 
    reducers: {
        addToCart: (state, action) => {
           let existingItem = state.find( item => item.name === action.payload.name)
            if(existingItem)
            {   existingItem.quantity += 1; 
            }
            else{
                let finalObject = {...action.payload,quantity:1};
                state.push(finalObject);
            }
        },

        removeFromCart: (state, action) => {
            let itemindex = state.findIndex(
                (item) => item.name === action.payload.name
            );
            if (itemindex != -1) {
                state.splice(itemindex, 1);
            }
        },

        incrementQuantity : (state, action) => {
             let existingItem = state.find( item => item.name === action.payload.name)
            if(existingItem)
            {   
                existingItem.quantity += 1; 
            }
        },
        decrementQuantity : (state, action) => {
            //  let existingItem = state.find( item => item.name === action.payload.name)
            // if(existingItem)
            // {   
            //     existingItem.quantity -= 1; 
            // }

            let itemindex = state.findIndex(
                (item) => item.name === action.payload.name
            );
            if (itemindex != -1) {
                if(state[itemindex].quantity > 1) {
                    state[itemindex].quantity -= 1
                }else{
                    state.splice(itemindex, 1);
                }
            }


        },


        //When The {} are used We need To Write the Return Statement
        // clear : (state) => {
            
        //     return []
        // }

        clear : (state) => (
            state = []
        )
    }
});


export const {addToCart,removeFromCart,incrementQuantity,decrementQuantity,clear} = cartSlice.actions; 

//Export the slice then imported by store 
export default cartSlice.reducer;