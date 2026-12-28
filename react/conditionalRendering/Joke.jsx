import React from 'react'
export default function Joke(props) {
    /**
     * Challenge:
     * - Create state `isShown` (boolean, default to `false`)
     * - Add a button that toggles the value back and forth
     */


    const [currState, setCurrState] = React.useState(false)

    // function handleClick(){
    //     setCurrState((prevState)=>{
    //         return !prevState
    //     })
    // }
    // console.log(currState)

    // return (
    //     <div>
    //         {props.setup && <h3>{props.setup}</h3>}
    //         {currState && <p>{props.punchline}</p>}
    //         <hr />
    //         {currState? <button onClick = {handleClick}>hide punch line</button>:<button onClick = {handleClick}>click me for joke</button>}
    //     </div>
    // )

    //some more conditional rendering practice
    // const [currNotification, setNotification] = React.useState([])
    

    // return(
    //     <>
    //         {currNotification.length>0? <p>you have new messages !</p>:<p>you have no unread messages</p>}
    //     </>
    // )

    // some more practice XP
    const [currMessages, setNotification] = React.useState([])

    return(
        <>
            {currMessages.length >1?<p>you have {currMessages.length} messages</p>: currMessages.length ===1?<p>you have 1 unread messgae</p>:<p>youre all caught up!</p>}
        </>
    )

}
