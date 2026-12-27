export default function App(){

    function handleFormSubmit(result){
        console.log(result.get('email'))
        console.log(result.get('password'))
        

    }

    return(
        <section>
            <h1>Signup Form</h1>
            <form action = {handleFormSubmit}>
                <label htmlFor = 'email'>Email:</label>
                <input type='email' name = 'email' id = 'email' placeholder = 'xyz@gmail.com'></input>
                <br></br>
                <label htmlFor='password'></label>
                <input type='password' name = 'password' id = 'password'></input>
                <button name = 'submit'>submit</button>
            </form>

        </section>
    )
}