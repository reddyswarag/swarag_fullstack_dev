import IngredientsList from "./IngredientsList"
import ClaudeRecipe from './ClaudeRecipe'
import React from "react"
import callAiModel from './callAiModel'


export default function Main() {

    const [ingredients, setIngredients] = React.useState([])
    const [aiResult, setAiResult] = React.useState("")

    function addIngredient(formData) {
        const newIngredient = formData.get("ingredient")
        setIngredients(prevIngredients => [...prevIngredients, newIngredient])
    }
    
    const ingredientsListItems = ingredients.map(ingredient => (
        <li key={ingredient}>{ingredient}</li>
    ))
    
    React.useEffect(()=>{
        (domEl.current && domEl!=null)?domEl.current.scrollIntoView({behavior:"smooth"}):null
    },[aiResult.length])
    async function printResult(aiIngredients){
        const result = await callAiModel(aiIngredients)
        console.log(result)
        setAiResult(result)
    }
    const domEl = React.useRef(null)
    console.log(domEl)
    return (
        <main>
            <IngredientsList
                ref = {domEl}
                addIngredient = {addIngredient}
                ingredientListItems = {ingredientsListItems}
                printResult = {printResult}
                ingredients = {ingredients}

            />
            {aiResult && <ClaudeRecipe recipe = {aiResult}/>}
        </main>
    )
}
