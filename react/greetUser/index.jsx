import {createRoot} from 'react-dom/client'

const root = createRoot(document.getElementById('root'))


function greet(){
    const time = new Date().getHours()
    let greet
    if(time <12 ){
        greet = 'morning'
    }else if(time > 12 && time <17){
        greet = 'afternoon'
    }else if(time>=17 && time < 20){
        greet = 'evening'
    }else{
        greet = 'night'
    }
    return greet
}
const name = 'swarag'
root.render(
    <>
        <p>hello {name} ! good {greet()}</p>
    </>
)