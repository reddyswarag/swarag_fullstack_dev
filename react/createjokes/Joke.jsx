export default function Joke(props){
    if(props.setup){
        return(
            <>
                <div className ='joke'>
                    <p class = 'setup'>{props.setup}</p>       
                    <p class = 'puchline'>{props.punchline}</p>
                    <hr/>
                </div>  
            </>
        )   
    }else {
        return(
        <>
            <div className ='joke'>
                <p class = 'puchline'>{props.punchline}</p>
                <hr/>
            </div>  
        </>
    )
    }
    
}