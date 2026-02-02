 import { Link } from "react-router-dom"
 export const Header= () => {
     return (
      <header className="site-header"> 
         <div className="header-inner">
            <h2 className="logo" > Foodly</h2>
          <nav  className="nav">
           <ul>
              <li><Link to={"/"}>Home</Link></li>
              <li> <Link to={"/about"}>About</Link></li>
              <li><Link to={"/contact"}>Contact</Link></li>
              <li>feedback</li>
           </ul>
           </nav>
           </div>
           </header>

        
     )
 }

