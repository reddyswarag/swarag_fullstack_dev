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
                    <Entry
                        location = 'Japan'
                        mapsLink = 'https://www.google.com/maps/place/Mount+Fuji/@35.3606421,138.7170637,15z/data=!3m1!4b1!4m6!3m5!1s0x6019629a42fdc899:0xa6a1fcc916f3a4df!8m2!3d35.3606255!4d138.7273634!16zL20vMGNrczA?entry=ttu'
                        dates = '12 Jan, 2021 - 24 Jan, 2021'
                        title = 'Mount Fuji'
                        text = 'Mount Fuji is the tallest mountain in Japan, standing at 3,776 meters (12,380 feet). Mount Fuji is the single most popular tourist site in Japan, for both Japanese and foreign tourists.'
                        img = {
                            {
                                src: 'https://images.squarespace-cdn.com/content/v1/5ecd0f858666115ae94ac78e/1600175226906-G823QCLV70F4KOFSPBDX/Chureito+Pagoda-2.jpg',
                                alt: 'this is an image of mount fuji'
                            }
                        }
                    />
                </div>
                <div className = 'copyrights'>
                    <footer>@copyrights reserved by {name} and on {new Date().getFullYear()}</footer>
                </div>
            </body>
        </>
    )
}