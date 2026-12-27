import React from "react"

export default function App() {
    /**
     * Challenge: 
     * Create state to track our count value (initial value is 0)
     * Don't forget to replace the hard-coded "0" with your new state
     */
    
    const [currState, setCurrState] = React.useState(false)

    function flipState(){
        if(currState){
            setCurrState(false)
        }else{
            setCurrState(true)
        }
    }

    
    
    return (
        <main className="container">
            <h1>Do I feel like going out?</h1>
            <div className="counter">
                <button  aria-label="Decrease count"onClick={flipState}>–</button>
                <h2 className="count"  >{currState? 'yes':'no'}</h2>
            </div>
        </main>
    )
}
