import React from 'react'
export default function Main(){
    

    const defaultIngredients = []
    
    const [currIngredients, setCurrentIngredients] = React.useState([])

    function handleSubmit(formData){
        if(formData.get('unemployed')){
            console.log('unemployed')
        }else{
            console.log('employed')
        }
        setCurrentIngredients((currIngredients)=>{
            return [...currIngredients, formData.get('ingredient')?<li>{formData.get('ingredient')}</li>:null]
        })
    }
    return(
        <main className = "main">
            <form className = 'input-div' action={handleSubmit} >
                <input className='input-text input-el' type="text" name = "ingredient" placeholder = 'e.g. oregano'></input>
                <button className='input-button input-el'>+ Add ingredient</button>
                <fieldset name = 'status' className = 'employmentStatus'>
                    <label id = 'employmentStatusUn'>unemployed</label>
                    <input id = 'employmentStatusUn'type='radio' name = 'unemployed'></input>
                    <label id = 'employmentStatusEm'>emplyed</label>
                    <input id = 'employmentStatusEm'type='radio' name = 'employed'></input>
                </fieldset>
            </form>
            
            <ul>
                {currIngredients}
            </ul>
        </main>
    )
}