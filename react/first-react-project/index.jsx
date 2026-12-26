import {createRoot} from 'react-dom/client'

const root = createRoot(document.getElementById('root'))

root.render(
  <Page />
)

function Page(){
  return(
    <body>
      <header>
        <img src = 'react-logo.png' width = '190px'></img>
      </header>
      <main>
      <h1>Why I will get an internship in summer 2027</h1>
        <ol>
          <li>I will learn and understand skills from first principles thinking</li>
          <li>I will put in the hours to become fluent in coding by myself</li>
          <li>I will practice more than people tell ai to code</li>
          <li>I will use every single second available to me to improve and learn and practice</li>
          <li>I will give my 100% in order to master the skills </li>
          <li>Then by January 11th I will have knowledge of frontend, backend, and required tools, System Design, DBMS, Cloud computing, ML concepts, DL concepts, Agentic AI architecture, From jan 11th to jan 30th I will be building projects using AI and I will start Applying from feb 1st with those projects being live and hosted</li>
        </ol>
      </main>
      <footer>@2026 BATTU development. All Rights Reserved</footer>
    </body>
  )
}