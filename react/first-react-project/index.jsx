import {createRoot} from 'react-dom/client'
import {Fragment} from 'react' // or not needed to import this and can use <> and </>
import Header from './Header'
import Footer from './Footer'
import MainComponent from './MainComponent'

const root = createRoot(document.getElementById('root'))

function Page(){
  return(
    <>
      <Header/>
      <MainComponent/>
      <Footer/>
    </>
  )
}

root.render(
  <>
    <Page />
  </>
)