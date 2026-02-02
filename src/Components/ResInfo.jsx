import { useParams } from "react-router-dom";
import { useEffect,useState } from "react";

const ResInfo =()=>{
    const [data,setData]= useState({})
    const [menu,setMenu]= useState({})
    // const []
    const {name,avgRating} = data;
    const params = useParams()
    const {id} = params;
    
    useEffect(()=>{
        fetchData();
    } , [])



const fetchData = async()=> {
    try {
        const ApiData = await fetch("http://localhost:4375/0");
        const res = await ApiData.json();
        const finalData = res?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants;
         console.log(finalData ,"It is ResInfo");
        const finalDataId = finalData.filter((res) => res.info.id === id)
         setData(finalDataId[0].info);

         const menu = await fetch(`http://localhost:7321/${id}`)
         const menujson = await menu.json();
         const finalMenu = menujson?.menu
         setMenu(finalMenu)



    } catch (error) {
        console.log(error);
        
    }
}
return(
    <div>
   <div>
    <h1>{avgRating}</h1>
    <h2>{name}</h2>
   </div>
   </div>
)
}
export default ResInfo