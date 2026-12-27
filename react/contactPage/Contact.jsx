export default function Contact({img, name, email, phone}=props){
    console.log(typeof(props))
    return(
        <>

            <article className="contact-card">
                <img 
                    src={img}
                    alt="Photo of Felix"
                />
                <h3>{name}</h3>
                <div className="info-group">
                    <img 
                        src="./images/phone-icon.png" 
                        alt="phone icon" 
                    />
                    <p>{phone}</p>
                </div>
                <div className="info-group">
                    <img 
                        src="./images/mail-icon.png" 
                        alt="mail icon"
                    />
                    <p>{email}</p>
                </div>
            </article>
        </>
    )
}