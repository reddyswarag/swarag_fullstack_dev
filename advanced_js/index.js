// /* ternary operators */
// /* (condition) ? expression : expression */

const exercise_time = 60
// let message = ""
// if(exercise_time < 30){
//     message = "try harder"
// }else{
//     message = "good job"
// }

const message = (exercise_time<30)? "try harder"
: exercise_time<60? "good job"
: "excellent"


console.log(message)

// switch statements

function switch_func(item){
    let price = 0
    switch(item){
        case "whiskey":
            price = 100
            break
        case "vodka":
            price = 40
            break
        case "rum":
            price = 30
            break
        default:
            return "sorry we dont have that bich"
    }
    return `you selected ${item}, the price is ${price}`
}

console.log(switch_func())