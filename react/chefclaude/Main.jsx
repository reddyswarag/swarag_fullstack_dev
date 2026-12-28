import IngredientsList from "./IngredientsList"
import ClaudeRecipe from './ClaudeRecipe'
import React from "react"

export default function Main() {

    const [ingredients, setIngredients] = React.useState([])
    const [shownState, setShownState] = React.useState(false)

    function addIngredient(formData) {
        const newIngredient = formData.get("ingredient")
        setIngredients(prevIngredients => [...prevIngredients, newIngredient])
    }
    
    const ingredientsListItems = ingredients.map(ingredient => (
        <li key={ingredient}>{ingredient}</li>
    ))
    
    
    function flipShown(){
        setShownState((prevShownState)=>{
            return !prevShownState
        })
    }

    return (
        <main>
            <IngredientsList
                addIngredient = {addIngredient}
                ingredientList = {ingredientsListItems}
                flipShown = {flipShown}
            />
            {shownState? <ClaudeRecipe/>:null}
        </main>
    )
}
