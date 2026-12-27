import Header from './components/Header'

import Entry from './components/Entry'

export default function App(){
    const name = 'swarag'
    return(
        <>
            <body>
                <Header/>
                <Entry/>
                <footer>@copyrights reserved by {name} and on {new Date().getFullYear()}</footer>
            </body>
        </>
    )
}