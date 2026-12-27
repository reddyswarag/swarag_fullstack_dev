import Header from './components/Header'

import Entry from './components/Entry'

export default function App(){
    const name = 'swarag'
    return(
        <>
            <body>
                <div className = 'header-div'>
                    <Header/>
                </div>
                <div class = "blocks">
                    <Entry/>
                </div>
                <div className = 'copyrights'>
                    <footer>@copyrights reserved by {name} and on {new Date().getFullYear()}</footer>
                </div>
            </body>
        </>
    )
}