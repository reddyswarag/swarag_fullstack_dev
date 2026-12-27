export default function Entry(props){
    
    return (<>
        <div className = 'parent-card'>
            <img class='parent-card-img parent-card-el' src = {props.img.src} alt = {props.img.alt}></img>
            <div className = 'card parent-card-el'>
                <div className ='location card-el'>
                    <img src = '../images/marker.png' class = "marker location-el"></img>
                    <p className = 'location-el'>{props.location}</p>
                    <a className = 'maps location-el'href = {props.mapsLink}>View on Google Maps</a>
                </div>
                <p className = 'card-title card-el'>{props.title}</p>
                <p className = 'card-dates card-el'>{props.dates}</p>
                <p className = 'card-description card-el'>{props.text}</p>
                
                
            </div>
        </div>
    </>)
} 