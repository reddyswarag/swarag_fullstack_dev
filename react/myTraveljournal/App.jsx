import Header from './components/Header'

import Entry from './components/Entry'
import travelData from './data.js'

export default function App(){
    const name = 'swarag'

    const travelElements = travelData.map((curr)=>{
        return <Entry 
                    location = {curr.country}
                    mapsLink = {curr.googleMapsLink}
                    dates = {curr.dates}
                    title = {curr.title}
                    text = {curr.text}
                    img = {curr.img}
            />
    })

    return(
        <>
            <body>
                <div className = 'header-div'>
                    <Header/>
                </div>
                <div class = "blocks">
                    {travelElements}
                </div>
                <div className = 'copyrights'>
                    <footer>@copyrights reserved by {name} and on {new Date().getFullYear()}</footer>
                </div>
            </body>
        </>
    )
}