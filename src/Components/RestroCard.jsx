import { CDN_URL } from "../Utilities/images";
function RestroCard(props) {
    const {data} = props;
    const {info} = data;
    const {name,costForTwo,cuisines,avgRating,cloudinaryImageId} = info;
   
   const image = CDN_URL+cloudinaryImageId
   console.log(image,"These Are Images");
   

    return(
      
    <div>
      {/* <button>
        Change Theme
       </button> */}
        
        <article className="restro-card">
      <img className="restro-image" src={image} alt={name} />
      <h3>{name}</h3>
      <div className="meta">
        <div className="rating">{avgRating}</div>
        <div className="cost">{costForTwo}</div>
      </div>
      <p className="cuisines">{Array.isArray(cuisines) ? cuisines.join(", ") : cuisines}</p>
    </article>
    </div>
   )
    
}
export default RestroCard;