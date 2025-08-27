
import { useState } from 'react'
import './App.css'
import {useDispatch, useSelector } from 'react-redux'
import { decrement, increment, reset ,incrementbyamt} from './feature/Counterslice';

function App() {
// fetching count value 
const count=useSelector((state)=>state.counter.value);
const dispatch=useDispatch();

// function to imcrement by amount 
const [amt,setamt]=useState(0);

function handleincrement(){
  // action dispatch
  dispatch(increment());
}
function handledecrement(){
  // action dispatch
  dispatch(decrement());
}
function handlereset(){
  // action dispatch 
  dispatch(reset());
}

function handleamt(){
  dispatch(incrementbyamt(amt));
}

  return (
    <div>
      <button onClick={handleincrement}>increment</button>
      {count}
      <button onClick={handledecrement}>decrement</button>
      <p></p>
      <button onClick={handlereset}>reset</button><br />
      {/* increment by amount  */}
      <label htmlFor="">Enter the amount :</label>
      <input type="number"  onChange={(e)=>setamt(e.target.value)}/>
      <br />
      <button onClick={handleamt}>Increment by Amt</button>
    </div>
  )
}

export default App
