import { createSlice } from '@reduxjs/toolkit'

export const Counterslice= createSlice(
    
    {
        // name oof the slice / featur for which it is maintaining the state 
        name:'counter',
        // initial state 
        initialState:{
            value:0
        },
        // reducers for every action 
        reducers: {
            increment: state => {
                state.value +=1;
            },
            decrement: state => {
                state.value -=1;
            },
            reset:state=>{
                state.value=0;
            },
            incrementbyamt: (state,action)=>{
                state.value += Number(action.payload);
            }
        }
    }
)

// jo bhi action inne kre he wo export bhi to krne he 
export const {increment,decrement,reset,incrementbyamt}=Counterslice.actions
// export the reducer 
export default Counterslice.reducer
