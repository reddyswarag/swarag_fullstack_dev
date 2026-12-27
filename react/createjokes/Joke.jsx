export default function Joke(props){
    if(props.setup){
        return(
            <>
                <div className ='joke'>
                    <p className = 'setup'>{props.setup}</p>       
                    <p className = 'puchline'>{props.punchline}</p>
                    <hr/>
                </div>  
            </>
        )   
    }else {
        return(
        <>
            <div className ='joke'>
                <p className = 'puchline'>{props.punchline}</p>
                <hr/>
            </div>  
        </>
    )
    }
    
}