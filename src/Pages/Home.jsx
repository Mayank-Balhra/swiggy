import {Header} from '../components/Header'
import { Outlet } from 'react-router-dom'
// import { ThemeContext } from '../App'
import { useContext } from 'react'
import { ThemeContext } from '../Components/Theme'
import { Provider, useDispatch, useSelector } from 'react-redux';
import { store } from '../redux/store';
import { toggleTheme } from '../redux/slices/themeSlice';
const Home =()=> {

      const dispatch = useDispatch()

      const toggleValue  = useSelector((state)=>state.theme.darkMode )
      console.log(toggleValue);
      
     
     const handleclick =()=> {
         dispatch(toggleTheme)
     }
 

    return(
        <>
       <button onClick={handleclick}>
        Change Theme
       </button>
       <Provider store={store}>
        <Header/>
        <Outlet/>
       </Provider>


        </>
    );
};
export default Home