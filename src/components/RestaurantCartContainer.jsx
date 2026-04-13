import { useEffect, useState } from "react"
import RestaurantCard from "./RestaurantCard"

const RestaurantCartContainer = () => {

  const [listOfRestaurants, setListOfRestaurants] = useState([])

  useEffect(()=>{
    fetchData()
  },[])

  const fetchData = async  () =>{
    const data = await fetch(
      "https://namastedev.com/api/v1/listRestaurants"
    );
    const json = await data.json();
   setListOfRestaurants(json?.data?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants)
  }
  

  return (
    <div className="flex flex-wrap gap-6">
     {listOfRestaurants?.map((restaurent) => (
          <RestaurantCard key={restaurent.info.id} resList={restaurent} />
        ))}
     
    </div>
  )
}

export default RestaurantCartContainer
