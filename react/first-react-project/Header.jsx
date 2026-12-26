export default function Header(){
  return(
    <>
      <header className='nav-head'>
        <img src = "react-logo.png" className = 'logo'></img>
        <nav>
          <ul className = 'nav-list'>
            <li className = 'list-item'>Pricing</li>
            <li className = 'list-item'>about</li>
            <li className = 'list-item'>Contact</li>
          </ul>
        </nav>
      </header>
    </>
  )
}

