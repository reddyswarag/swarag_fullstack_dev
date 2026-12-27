export default function Entry(props){
    const arr = [<h1>hello </h1>, <h1>swarag</h1>, <h1> how are you </h1>, <h1> doing!</h1>]
    return (<>
        <div className = 'parent-card'>
            <img className='parent-card-img parent-card-el' src = {props.img.src} alt = {props.img.alt}></img>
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