// // /* ternary operators */
// // /* (condition) ? expression : expression */

// const exercise_time = 60
// // let message = ""
// // if(exercise_time < 30){
// //     message = "try harder"
// // }else{
// //     message = "good job"
// // }

// const message = (exercise_time<30)? "try harder"
// : exercise_time<60? "good job"
// : "excellent"


// console.log(message)

// // switch statements

// function switch_func(item){
//     let price = 0
//     switch(item){
//         case "whiskey":
//             price = 100
//             break
//         case "vodka":
//             price = 40
//             break
//         case "rum":
//             price = 30
//             break
//         default:
//             return "sorry we dont have that bich"
//     }
//     return `you selected ${item}, the price is ${price}`
// }

// console.log(switch_func())


// object destructuring 

// const fav_film = {
//     name: "topgun maverick",
//     actor: "tom cruise",
//     genre: "action",
//     what_i_liked: "the character of hero"
// }

// let {name, actor, genre, what_i_liked} = fav_film

// console.log(`my favourite film is ${name} where 
//     the hero was ${actor} 
//     and it was ${genre[0] === 'a'||'e'||'i'||'o'||'u' ? 'an': 'a'} ${genre} movie 
//     and what i liked the most about the movie was ${what_i_liked}` )

// setTimeOut

// function displayTrafficLight(light){
//     console.log(light)
// }

// displayTrafficLight("red")

// setTimeout(displayTrafficLight, 3000, "green")

// import clg_func from "./data.mjs"
// console.log(clg_func())


// understanding constructors - inbuilt and custom 

const dateSnapshot = new Date()
console.log(dateSnapshot.getFullYear().toString())
