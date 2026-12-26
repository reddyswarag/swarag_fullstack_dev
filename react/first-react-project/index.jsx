import {createRoot} from 'react-dom/client'

const root = createRoot(document.getElementById('root'))

root.render(
  temp() 
)

function temp(){
  return (
    <div>
      <img src = 'react-logo.png'height = '190px' ></img>
      <h1>Fun Facts about React</h1>
      <ul>
        <li>fact 1i font kknow anythinf aboyt react</li>
        <li>fact 2 I will be the best software engineer and AI engineer and Forward deployed engineer on the world</li>
        <li>just watch me</li>
      </ul>
    </div>
  )
}