import { useEffect } from "react";
import { useParams } from "react-router";
import axios from 'axios';
import { useState } from "react";

const RestaurentDetails = () => {
  let { id } = useParams()
  const [singleRes, setSingleRes] = useState({})
  const [resMenu,setResMenu] = useState([])

//   console.log(id)
console.log(resMenu)
  useEffect(() => {
    if (id) {
      (async () => {
        try {
          let res = await axios.get(
            `https://namastedev.com/api/v1/listRestaurantMenu/${id}`
          );
          let Data = res.data.data.cards[4].groupedCard.cardGroupMap.REGULAR.cards
         setResMenu(Data);
        } catch (error) {
          console.log("Error in api", error);
        }
      })();
    }
  }, [id]);

  return (
    <div>
      <h1>this is res details</h1>
    </div>
  );
};

export default RestaurentDetails;
