import {propertyForSaleArr as propertyArrOg} from "./properties/propertyForSaleArr.js"
import {placeholderPropertyObj as placeholderArrOg} from "./properties/placeholderPropertyObj.js"

function getPropertyHtml(placeholderArr, propertyArr) {
/*
SUPER CHALLENGE 💪

Render out a card for each of the properties in the propertyForSaleArr array (in the 'properties' folder). Each card should have an image, a property location, a price, a comment and the TOTAL property size in square metres (each object has an array with the size in square metres of the individual rooms).

If no array of properties is passed to getPropertyHtml, the placeholder property stored in placeholderPropertyObj (in the 'properties' folder) should be rendered instead.

This is the JS I want you to use to complete this challenge 👇
- import/export
- .map()
- .join()
- Object destructuring
- .reduce()
- Default parameters

The HTML and CSS have been done for you. 
This is the HTML template 👇. Replace everything in UPPERCASE with property data.

<section class="card">
    <img src="/images/IMAGE">
    <div class="card-right">
        <h2>PROPERTY LOCATION</h2>
        <h3>PRICE GBP</h3>
        <p>COMMENT</p>
        <h3>TOTAL SIZE IN SQUARE METRES m&sup2;</h3>
    </div>
</section> 
*/
if(!propertyArr){
    return `<section class="card">
        <img src="./images/${placeholderArr.image}">
        <div class="card-right">
            <h2>${placeholderArr.propertyLocation}</h2>
            <h3>${placeholderArr.priceGBP}</h3>
            <p>${placeholderArr.comment}</p>
            <h3>${placeholderArr.roomsM2.reduce((sum, curr)=> {return sum+curr},0)} m<sup>2</sup></h3>
        </div>
    </section> `
}
let htmlStr =propertyArr.map(currEl=>
    `<section class="card">
        <img src="./images/${currEl.image}">
        <div class="card-right">
            <h2>PROPERTY ${currEl.propertyLocation}</h2>
            <h3>${currEl.priceGBP}</h3>
            <p>${currEl.comment}</p>
            <h3>${currEl.roomsM2.reduce((sum,curr)=>sum + curr,0)} m<sup>2</sup></h3>
        </div>
    </section> `

).join('') 
return htmlStr


}

/***** Modify 👇 by adding an argument to the function call ONLY. *****/
document.getElementById('container').innerHTML = getPropertyHtml(placeholderArrOg, propertyArrOg)