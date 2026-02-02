import { useState , useEffect } from "react";
import RestroCard from "./RestroCard";
 import { Link } from "react-router-dom"
//  import RestroCard from "./RestroCard";




function Body() {
    const [data,setData] = useState([]);
    const[search,setSearch] = useState("")
    const [filteredData,setFilteredData] = useState([])


    useEffect(() =>{
       FetchSwiggy();
    },[])
    
    const FetchSwiggy = async () =>{
        try {
            const restro = await fetch("http://localhost:4375/0")
            const jsonData = await restro.json()
            console.log(jsonData.data.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
            const extractData = jsonData?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants;
            setData(extractData); 
            setFilteredData(extractData)

        } catch (error) {
            console.log(error);
            
        }
    }
    const time = 20;

    return(
        <main className="main-wrap">
        <div className="controls">
          <button className="btn"
        
        onClick={()=>{
            const topRated = data.filter( res => res.info?.avgRating>4.5)
            setFilteredData(topRated)
            // console.log(topRated);
            
        }}
        >
            Top Rated Restros
        </button>
        
        <button 
        className="btn"
        onClick={()=>{
            const fastest = data.filter(res => res.info?.sla.deliveryTime<time.toString())
            setFilteredData(fastest)
        }}
        > Fastest Delivery </button>


        <input type="text" value={search} onInput={(e)=> setSearch(e.target.value)} />
        <button 
        className="btn"
        onClick={()=>{
            const filtered = data.filter((restr)=>restr.info.name.toLowerCase().includes(search.toLocaleLowerCase()))
            setFilteredData(filtered)
        }}
        >
            Search
        </button>

        </div>
       <section className="restro-grid">

       
        {
            filteredData.map(restro => <Link to={`/menu/${restro.info?.id}`}> <RestroCard  data ={restro}/>  </Link> )
        }
        </section>
        </main>


        
    )
    
}
export default Body