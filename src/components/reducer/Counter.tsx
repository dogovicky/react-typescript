import React, { useReducer } from 'react'

// type ReducerType = {
//     state: {count: number};
//     action: {type: 'increment' | 'decrement' | 'reset'; payload?: number};
// }

type CounterType = {
    count: number;
}

type ResetAction = {
    type: 'reset';
}

type UpdateAction = {
    type: 'increment' | 'decrement';
    payload: number;
}

const initialState = {count: 0};

function reducer(state: CounterType, action: UpdateAction | ResetAction) {
    switch(action.type) {
        case 'increment':
            return {count: state.count + action.payload};
        case 'decrement':
            return {count: state.count - action.payload};
        case 'reset':
            return initialState;
        default:
            throw new Error('Unexpected action');
    }
}

const Counter = () => {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <div>
        <h2>Count: {state.count}</h2>
        <button onClick={() => dispatch({type: 'increment', payload: 10})}>
            Increment 10
        </button>

        <button onClick={() => dispatch({type: 'decrement', payload: 10})}>
            Decrement 10
        </button>

        <button onClick={() => dispatch({type: 'reset'})}>
            Reset
        </button>
    </div>
  )
}

export default Counter