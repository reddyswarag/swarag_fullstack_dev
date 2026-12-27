import React from 'react'
export default function Main(){
    

    const defaultIngredients = []
    
    const [currIngredients, setCurrentIngredients] = React.useState([])

    function handleSubmit(event){
        event.preventDefault()
        const formData = new FormData(event.currentTarget)
        const newIngredient = formData.get("ingredient")
        setCurrentIngredients((currIngredients)=>{
            return [...currIngredients,<li key = {currIngredients.length+1}>{newIngredient}</li>]
        })
        
    }
    return(
        <main className = "main">
            <form className = 'input-div' onSubmit={handleSubmit} >
                <input className='input-text input-el' type="text" name = "ingredient" placeholder = 'e.g. oregano'></input>
                <button className='input-button input-el'>+ Add ingredient</button>
            </form>
            <ul>
                {currIngredients}
            </ul>
        </main>
    )
}