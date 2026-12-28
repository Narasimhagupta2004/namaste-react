import RestaurantCard from "./RestaurantCard";
import resList from "../utils/mockData";
import { useState, useEffect } from "react";
import { SWIGGY_API } from "../utils/constants";

const BodyLayout = () => {

  const [resApiList, setResApiList] = useState([]);

  const ratingFunction = () => {
    const topRating = resApiList.filter((res) => res.info.avgRating > 4);
    setResApiList(topRating);
  };

  const fetchApiData = async () => {
    try {
      const apiData = await fetch(SWIGGY_API);
      const resJson = await apiData.json();
      console.log(resJson);
      setResApiList(resJson.data.cards[2].card.card.gridElements.infoWithStyle.restaurants);
      console.log(
        resJson.data.cards[2].card.card.gridElements.infoWithStyle.restaurants,
      );
    } catch (err) {
      console.log(`some error has been occured ${err}`)
    }
  }

  useEffect(() => {
    fetchApiData();
  },[])
  return (
    <div className="body">
      <div className="rating">
        <button onClick={()=>ratingFunction()}>Sort By Rating</button>
      </div>
      <div className="res-container">
        {resApiList.map((restaurant) => (
          <RestaurantCard key={restaurant.info.id} resData={restaurant} />
        ))}
      </div>
    </div>
  );
};


export default BodyLayout;