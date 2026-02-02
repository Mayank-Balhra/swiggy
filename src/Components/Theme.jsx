
import { createContext } from "react";
import { useState } from "react";
export const ThemeContext = createContext(); 

const ThemeChanger = ({Children})=>{
const [theme , setTheme] = useState('light')

return(
<>
 <ThemeContext.Provider value = {{theme ,setTheme}}>
      <div className="bg-black" style={{backgroundColor : theme === 'light'?"black":"blue" }}>
    {Children}
      </div>
  </ThemeContext.Provider>
  </>
)
}
export default ThemeChanger;