import starFilled from "./images/star-filled.png"
import starEmpty from "./images/star-empty.png"

export default function Star(props){
    let starIcon = (props.isFilled) ? starFilled : starEmpty
    
    return (<button
        onClick = {props.onClick}
        aria-pressed={props.isFavorite}
        aria-label={props.isFavorite ? "Remove from favorites" : "Add to favorites"}
        className="favorite-button"
    >
        <img
            src={starIcon}
            alt={props.isFavorite ? "filled star icon" : "empty star icon"}
            className="favorite"
        />
    </button>)
}