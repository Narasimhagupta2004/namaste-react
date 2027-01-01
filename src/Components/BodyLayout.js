import RestaurantCard from "./RestaurantCard";
import resList from "../utils/mockData";
import { useState, useEffect } from "react";
import { SWIGGY_API } from "../utils/constants";
import useOnlineStatus from "../utils/useOnlineStatus";

const BodyLayout = () => {
  const [resApiList, setResApiList] = useState([]);
  const [item, setItem] = useState("");
  const [searchList, setSearchList] = useState([]);

  const ratingFunction = () => {
    const topRating = resApiList.filter((res) => res.info.avgRating > 4);
    setResApiList(topRating);
  };

  const searchFun = () => {
    const searchResult = resApiList.filter((res) =>
      res.info.name.toLowerCase().includes(item.toLowerCase())
    );
    console.log(searchResult);
    setSearchList(searchResult);
  };
  
  const fetchApiData = async () => {
    try {
      const apiData = await fetch(SWIGGY_API);
      const resJson = await apiData.json();
      console.log(resJson);
      const restaurants =
        resJson.data.cards[2].card.card.gridElements.infoWithStyle.restaurants;

      setResApiList(restaurants);
      setSearchList(restaurants);
      console.log(
        resJson.data.cards[2].card.card.gridElements.infoWithStyle.restaurants,
      );
    } catch (err) {
      console.log(`some error has been occured ${err}`);
    }
  };

  useEffect(() => {
    fetchApiData();
  }, []);

  const onlineStatus = useOnlineStatus();

  if (onlineStatus === false) {
    return (
      <div>
        <h1>Something has fishhy please check your connection</h1>
      </div>
    )
  }
  return (
    <div className="body">
      <div className="filters">
        <button onClick={() => ratingFunction()}>Sort By Rating</button>
        <div id="search">
          <input
            type="text"
            placeholder="Search here"
            value={item}
            onChange={(e) => setItem(e.target.value)}
          />
          <button onClick={() => searchFun()}>search</button>
        </div>
      </div>
      <div className="res-container">
        {searchList.map((restaurant) => (
          <RestaurantCard key={restaurant.info.id} resData={restaurant} />
        ))}
      </div>
    </div>
  );
};

export default BodyLayout;
