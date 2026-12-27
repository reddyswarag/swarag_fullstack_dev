import React from "react"

export default function App() {
    /**
     * Challenge: 
     * Create state to track our count value (initial value is 0)
     * Don't forget to replace the hard-coded "0" with your new state
     */
    
    const [currState, setcurrState] = React.useState(0)

    function handlePlusClick(){
        setcurrState(currState+1)
    }
    function handleMinusClick(){
        setcurrState((curr)=>curr-1)
    }
    return (
        <main className="container">
            <h1>How many times will Bob say "state" in this section?</h1>
            <div className="counter">
                <button className="minus"onClick = {handleMinusClick} aria-label="Decrease count">–</button>
                <h2 className="count" >{currState}</h2>
                <button className="plus" onClick = {handlePlusClick} aria-label="Increase count">+</button>
            </div>
        </main>
    )
}
