import React, { useReducer } from 'react'

const initialState = {
        isPlaying:false,
        isLoading:false,
        error:null,
        volume:50
    }

     const playerReducer = (state,action)=>{
        console.log("Manager received action:",action.type);
        switch(action.type){
            case "FETCH_START":
            return{...state , isLoading:true , error:null}
            case 'PLAY_VIDEO':
                return{...state , isLoading:false , isPlaying:true}
            case 'PAUSE_VIDEO':
                return{...state, isPlaying:false}   
            case 'SET_ERROR':
                return{...state, isPlaying:false}
            default:
                return state          
        }
    }

const HorrorPlayer = () => {
    const [state,dispatch] = useReducer(playerReducer,initialState)
    const handlePlayClick=()=>{
        dispatch({type:'FETCH_START'})
        setTimeout(()=>{
            if(Math.random()>0.1){
                dispatch({type:'PLAY_VIDEO'});
            }else{
                dispatch({type:'SET_ERROR',payload:"Something went wrong"})
            }
        },2000)
    }
    
   
  return (
    <div>
        <h2>Cursed Tape</h2>
        {state.isLoading && <p>Summoning Ghost...(buffering)</p>}
        {state.error && <p>{state.error}</p>}
        {!state.isLoading && !state.error &&(
            <div>{state.isPlaying?"Ghost is on screen":"paused"}</div>
        )}
        <div>
            <button onClick={handlePlayClick} disabled={state.isPlaying||state.isLoading}>Play</button>
            <button onClick={() => dispatch({ type: "PAUSE_VIDEO" })}disabled={!state.isPlaying}>Pause</button>
        </div>
    </div>
  )
}

export default HorrorPlayer