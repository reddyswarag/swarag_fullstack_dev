export default function IngredientsList(props){
    
    return (
        <>
            <form action={(formData)=> props.addIngredient(formData)} className="add-ingredient-form">
                <input
                    type="text"
                    placeholder="e.g. oregano"
                    aria-label="Add ingredient"
                    name="ingredient"
                />
                <button>Add ingredient</button>
            </form>
            <section>
                {props.ingredients.length > 0 && <h2>Ingredients on hand:</h2>}
                <ul className="ingredients-list" aria-live="polite">{props.ingredientListItems}</ul>
                {
                    props.ingredients.length>4 &&
                    <div className="get-recipe-container" >
                        <div ref = {props.ref}>
                            <h3>Ready for a recipe?</h3>
                            <p>Generate a recipe from your list of ingredients.</p>
                        </div>
                        <button onClick = {()=>props.printResult(props.ingredients)}>Get a recipe</button>
                    </div>}
            </section>
        </>
    )
}