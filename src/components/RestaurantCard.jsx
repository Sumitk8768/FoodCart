import { useNavigate } from "react-router";

const RestaurantCard = ({ resList }) => {

    const navigate = useNavigate();

  const {
    name,
    avgRating,
    sla,
    areaName,
    locality,
    cuisines,
    cloudinaryImageId,
  } = resList.info;

  const imgUrl =
    "https://media-assets.swiggy.com/swiggy/image/upload/" + cloudinaryImageId;

  return (
    <div className="border rounded-2xl p-3 cursor-pointer w-65 hover:scale-95 ease-in"
    onClick={()=>{
        navigate(`/resDetail/${resList.info.id}`)
    }}
    >
      <div className="mb-2">
        <img
          className="rounded-2xl w-full h-40 object-cover"
          src={imgUrl}
          alt=""
        />
      </div>
      <h2 className="font-bold">{name}</h2>
      <div className="flex gap-2 font-semibold  items-center">
        <div className="flex text-green-600 items-center w-4 h-4 rounded-[100%] p-1">
          <i class="ri-star-fill"></i>
        </div>
        <h3>{avgRating}</h3>
        <h3>{sla.deliveryTime} mins</h3>
      </div>
      <p className="opacity-80">{cuisines.join(", ")}</p>
      <p className="opacity-80">
        {locality} {areaName}
      </p>
    </div>
  );
};

export default RestaurantCard;
