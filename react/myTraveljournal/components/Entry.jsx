export default function Entry(){
    
    return (<>
        <div className = 'parent-card'>
            <img class='parent-card-img parent-card-el' src = 'https://images.squarespace-cdn.com/content/v1/5ecd0f858666115ae94ac78e/1600175226906-G823QCLV70F4KOFSPBDX/Chureito+Pagoda-2.jpg'></img>
            <div className = 'card parent-card-el'>
                <div className ='location card-el'>
                    <img src = '../images/marker.png' class = "marker location-el"></img>
                    <p className = 'location-el'>JAPAN</p>
                    <a className = 'maps location-el'href = 'https://www.google.com/maps/place/Mount+Fuji/@35.3606421,138.7170637,15z/data=!3m1!4b1!4m6!3m5!1s0x6019629a42fdc899:0xa6a1fcc916f3a4df!8m2!3d35.3606255!4d138.7273634!16zL20vMGNrczA?entry=ttu'>View on Google Maps</a>
                </div>
                <p className = 'card-title card-el'>Mount Fuji</p>
                <p className = 'card-dates card-el'>12 Jan, 2021 - 24 Jan, 2021</p>
                <p className = 'card-description card-el'>Mount Fuji is the tallest mountain in Japan, standing at 3,776 meters (12,380 feet). Mount Fuji is the single most popular tourist site in Japan, for both Japanese and foreign tourists.</p>
                <label for="cars">Choose a car:</label>
                
            </div>
        </div>
    </>)
} 